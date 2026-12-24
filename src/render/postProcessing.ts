import * as THREE from 'three';
import type { WorldState } from '../../contracts';
import { getHaltonJitter, type GraphicsPipelineSettings } from './renderContracts';

export interface PostProcessingHandle {
  render: (world: WorldState, settings: GraphicsPipelineSettings, dt: number) => void;
  resize: (width: number, height: number, dpr: number) => void;
  resetHistory: () => void;
  dispose: () => void;
}

// Module-level scratch objects (zero per-frame heap allocations inside render)
const SUN_DIR = new THREE.Vector3(160, 240, 120).normalize();
const scratchSize = new THREE.Vector2(1280, 720);
const scratchJitter = { x: 0, y: 0 };
const scratchCurrViewProj = new THREE.Matrix4();
const scratchInvViewProj = new THREE.Matrix4();
const scratchPrevViewProj = new THREE.Matrix4();
const scratchSunView = new THREE.Vector3();
const scratchSunScreenDir = new THREE.Vector2(0.5, 0.8);
const scratchPrevCamPos = new THREE.Vector3();
const scratchFogVice = new THREE.Color('#1f3448');
const scratchFogStorm = new THREE.Color('#122638');
const scratchFogLightning = new THREE.Color('#99e6ff');
const scratchFogBlend = new THREE.Color();

const FULLSCREEN_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const COMPOSITE_FRAGMENT_SHADER = `
varying vec2 vUv;

uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProj;
uniform vec3 uCameraPos;
uniform vec3 uSunDir;
uniform vec2 uSunScreenDir;
uniform float uStormIntensity;
uniform float uLightningFlash;
uniform float uSpeedMph;
uniform float uMotionBlurStrength;
uniform float uContactShadowStrength;
uniform float uAtmosphereStrength;
uniform vec2 uResolution;
uniform vec3 uFogColor;
uniform float uNear;
uniform float uFar;

float linearizeDepth(float d) {
  float z = d * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / max(0.0001, uFar + uNear - z * (uFar - uNear));
}

vec3 reconstructWorldPos(vec2 uv, float d) {
  vec4 ndc = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec4 worldH = uInvViewProj * ndc;
  return worldH.xyz / max(0.0001, worldH.w);
}

void main() {
  float d = texture2D(tDepth, vUv).r;
  vec3 baseCol = texture2D(tColor, vUv).rgb;
  vec3 worldPos = reconstructWorldPos(vUv, d);
  bool isSky = d >= 0.9997;

  // Depth-aware per-pixel velocity motion blur
  vec3 col = baseCol;
  if (uMotionBlurStrength > 0.01) {
    vec4 prevClip = uPrevViewProj * vec4(worldPos, 1.0);
    vec2 prevUV = (prevClip.xy / max(0.0001, prevClip.w)) * 0.5 + 0.5;
    vec2 vel = (vUv - prevUV) * 0.55 * uMotionBlurStrength;

    vec2 fromCenter = vUv - vec2(0.5, 0.5);
    float distFromCenter = length(fromCenter) * 1.41421356;
    float speedFactor = clamp((uSpeedMph - 65.0) / 85.0, 0.0, 1.0);
    float radialMask = smoothstep(0.28, 0.9, distFromCenter) * speedFactor * uMotionBlurStrength;
    vel += fromCenter * radialMask * 0.032;

    float velLen = length(vel);
    if (velLen > 0.032) {
      vel = vel * (0.032 / velLen);
    }

    if (velLen > 0.0005) {
      float centerLinD = linearizeDepth(d);
      vec3 accum = vec3(0.0, 0.0, 0.0);
      float weightSum = 0.0;
      for (int i = 0; i < 8; i++) {
        float t = (float(i) / 7.0) - 0.5;
        vec2 tapUv = clamp(vUv + vel * t, vec2(0.001, 0.001), vec2(0.999, 0.999));
        vec3 tapCol = texture2D(tColor, tapUv).rgb;
        float tapD = texture2D(tDepth, tapUv).r;
        float w = 1.0;
        if (isSky) {
          w = tapD >= 0.9997 ? 1.0 : 0.05;
        } else if (tapD >= 0.9997) {
          w = 0.15;
        } else {
          float tapLinD = linearizeDepth(tapD);
          float depthDiff = abs(tapLinD - centerLinD) / max(1.0, centerLinD);
          w = 1.0 - smoothstep(0.08, 0.35, depthDiff) * 0.85;
        }
        accum += tapCol * w;
        weightSum += w;
      }
      col = accum / max(0.0001, weightSum);
    }
  }

  // Guard sky dome so crisp HDR sky values stay untouched by fog and contact shadows
  if (isSky) {
    gl_FragColor = vec4(col, 1.0);
    return;
  }

  // Screen-space contact shadows and micro-crevice AO
  if (uContactShadowStrength > 0.01 && d < 0.9995) {
    float centerLinD = linearizeDepth(d);
    vec2 texel = 1.0 / max(uResolution, vec2(1.0, 1.0));
    float distFade = 1.0 - smoothstep(75.0, 240.0, centerLinD);

    if (distFade > 0.001) {
      float ao = 0.0;
      float aoScale = mix(3.5, 1.5, clamp(centerLinD / 80.0, 0.0, 1.0));
      float aoMaxDelta = clamp(centerLinD * 0.035, 0.18, 2.2);

      vec2 sp0 = clamp(vUv + vec2( 0.7071,  0.7071) * texel * (aoScale * 1.2), vec2(0.001, 0.001), vec2(0.999, 0.999));
      vec2 sp1 = clamp(vUv + vec2(-0.9239,  0.3827) * texel * (aoScale * 1.9), vec2(0.001, 0.001), vec2(0.999, 0.999));
      vec2 sp2 = clamp(vUv + vec2(-0.3827, -0.9239) * texel * (aoScale * 2.6), vec2(0.001, 0.001), vec2(0.999, 0.999));
      vec2 sp3 = clamp(vUv + vec2( 0.9239, -0.3827) * texel * (aoScale * 3.3), vec2(0.001, 0.001), vec2(0.999, 0.999));

      float diff0 = centerLinD - linearizeDepth(texture2D(tDepth, sp0).r);
      float diff1 = centerLinD - linearizeDepth(texture2D(tDepth, sp1).r);
      float diff2 = centerLinD - linearizeDepth(texture2D(tDepth, sp2).r);
      float diff3 = centerLinD - linearizeDepth(texture2D(tDepth, sp3).r);

      ao += smoothstep(0.02, 0.14, diff0) * (1.0 - smoothstep(aoMaxDelta * 0.5, aoMaxDelta, diff0));
      ao += smoothstep(0.02, 0.14, diff1) * (1.0 - smoothstep(aoMaxDelta * 0.5, aoMaxDelta, diff1));
      ao += smoothstep(0.02, 0.14, diff2) * (1.0 - smoothstep(aoMaxDelta * 0.5, aoMaxDelta, diff2));
      ao += smoothstep(0.02, 0.14, diff3) * (1.0 - smoothstep(aoMaxDelta * 0.5, aoMaxDelta, diff3));
      ao *= 0.25;

      float contactShadow = 0.0;
      vec2 sunStep = uSunScreenDir * (0.0032 * mix(1.2, 0.55, clamp(centerLinD / 90.0, 0.0, 1.0)));
      float thickness = clamp(centerLinD * 0.028 + 0.18, 0.18, 1.85);
      float bias = clamp(centerLinD * 0.003, 0.015, 0.14);

      for (int s = 1; s <= 6; s++) {
        vec2 rayUv = vUv + sunStep * float(s);
        if (rayUv.x > 0.001 && rayUv.x < 0.999 && rayUv.y > 0.001 && rayUv.y < 0.999) {
          float rayD = texture2D(tDepth, rayUv).r;
          if (rayD < 0.9995) {
            float rayLinD = linearizeDepth(rayD);
            float rayDelta = centerLinD - rayLinD;
            if (rayDelta > bias && rayDelta < thickness) {
              float hitWeight = (1.0 - float(s) / 7.0) * (1.0 - smoothstep(thickness * 0.6, thickness, rayDelta));
              contactShadow = max(contactShadow, hitWeight);
            }
          }
        }
      }

      float occ = 1.0 - clamp(ao * 0.42 + contactShadow * 0.52, 0.0, 0.72) * uContactShadowStrength * distFade;
      col *= occ;
    }
  }

  // Atmospheric aerial perspective + Henyey-Greenstein Mie forward scatter
  if (uAtmosphereStrength > 0.001) {
    vec3 toFrag = worldPos - uCameraPos;
    float dist = length(toFrag);
    vec3 viewDir = toFrag / max(0.0001, dist);

    float heightDensity = exp(-max(0.0, worldPos.y) * 0.045);
    float baseExt = (0.00052 + uStormIntensity * 0.00115) * uAtmosphereStrength;
    float fogFactor = 1.0 - exp(-dist * baseExt * (0.42 + 0.88 * heightDensity));
    fogFactor = clamp(fogFactor, 0.0, 0.92);

    float cosTheta = dot(viewDir, normalize(uSunDir));
    float g = 0.76;
    float g2 = g * g;
    float hg = (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.001, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
    vec3 sunScatter = vec3(1.0, 0.78, 0.48) * hg * 0.42 * (1.0 - uStormIntensity * 0.65);
    vec3 stormScatter = vec3(0.16, 0.68, 0.92) * (0.18 * uStormIntensity + 0.45 * uLightningFlash);
    vec3 scatterCol = uFogColor + sunScatter + stormScatter;

    col = mix(col, scatterCol, fogFactor);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

const TAA_FRAGMENT_SHADER = `
varying vec2 vUv;

uniform sampler2D tCurrent;
uniform sampler2D tHistory;
uniform sampler2D tDepth;
uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProj;
uniform vec2 uResolution;
uniform float uTaaActive;
uniform float uSpeedDelta;

void main() {
  vec3 curr = texture2D(tCurrent, vUv).rgb;
  if (uTaaActive < 0.5) {
    gl_FragColor = vec4(curr, 1.0);
    return;
  }

  float d = texture2D(tDepth, vUv).r;
  vec4 ndc = vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec4 worldH = uInvViewProj * ndc;
  vec3 worldPos = worldH.xyz / max(0.0001, worldH.w);
  vec4 prevClip = uPrevViewProj * vec4(worldPos, 1.0);
  vec2 prevUV = (prevClip.xy / max(0.0001, prevClip.w)) * 0.5 + 0.5;

  vec2 texel = 1.0 / max(uResolution, vec2(1.0, 1.0));
  vec3 n0 = texture2D(tCurrent, clamp(vUv + vec2(-texel.x, -texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n1 = texture2D(tCurrent, clamp(vUv + vec2(     0.0, -texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n2 = texture2D(tCurrent, clamp(vUv + vec2( texel.x, -texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n3 = texture2D(tCurrent, clamp(vUv + vec2(-texel.x,      0.0), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n4 = texture2D(tCurrent, clamp(vUv + vec2( texel.x,      0.0), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n5 = texture2D(tCurrent, clamp(vUv + vec2(-texel.x,  texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n6 = texture2D(tCurrent, clamp(vUv + vec2(     0.0,  texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 n7 = texture2D(tCurrent, clamp(vUv + vec2( texel.x,  texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;

  vec3 cMin = min(curr, min(min(min(n0, n1), min(n2, n3)), min(min(n4, n5), min(n6, n7))));
  vec3 cMax = max(curr, max(max(max(n0, n1), max(n2, n3)), max(max(n4, n5), max(n6, n7))));

  bool outOfBounds = prevUV.x < 0.0 || prevUV.x > 1.0 || prevUV.y < 0.0 || prevUV.y > 1.0;
  vec3 hist = texture2D(tHistory, clamp(prevUV, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  hist = clamp(hist, cMin, cMax);

  float alpha = (outOfBounds || uSpeedDelta > 0.5) ? 0.45 : 0.16;
  vec3 resolved = mix(hist, curr, alpha);
  gl_FragColor = vec4(resolved, 1.0);
}
`;

const BLOOM_EXTRACT_FRAGMENT_SHADER = `
varying vec2 vUv;

uniform sampler2D tColor;
uniform float uThreshold;
uniform vec2 uTexelSize;

vec3 sampleCapped(vec2 uv) {
  return min(
    texture2D(tColor, clamp(uv, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb,
    vec3(12.0, 12.0, 12.0)
  );
}

void main() {
  vec2 off = uTexelSize * 0.5;
  vec3 hdr = (
    sampleCapped(vUv + vec2(-off.x, -off.y)) +
    sampleCapped(vUv + vec2( off.x, -off.y)) +
    sampleCapped(vUv + vec2(-off.x,  off.y)) +
    sampleCapped(vUv + vec2( off.x,  off.y))
  ) * 0.25;

  float luma = dot(hdr, vec3(0.2126, 0.7152, 0.0722));
  float knee = max(0.05, uThreshold * 0.5);
  float soft = luma - uThreshold + knee;
  soft = clamp(soft, 0.0, 2.0 * knee);
  soft = (soft * soft) / max(0.0001, 4.0 * knee);
  float contrib = max(soft, luma - uThreshold);
  contrib = contrib / max(luma, 0.0001);
  vec3 bloom = hdr * max(contrib, 0.0);
  gl_FragColor = vec4(bloom, 1.0);
}
`;

const BLOOM_BLUR_FRAGMENT_SHADER = `
varying vec2 vUv;

uniform sampler2D tColor;
uniform vec2 uDirection;

void main() {
  vec3 sum = texture2D(tColor, vUv).rgb * 0.22702703;
  vec2 d1 = uDirection * 1.35;
  vec2 d2 = uDirection * 2.70;
  vec2 d3 = uDirection * 4.05;
  vec2 d4 = uDirection * 5.40;

  sum += texture2D(tColor, clamp(vUv + d1, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.19459459;
  sum += texture2D(tColor, clamp(vUv - d1, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.19459459;
  sum += texture2D(tColor, clamp(vUv + d2, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.12162162;
  sum += texture2D(tColor, clamp(vUv - d2, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.12162162;
  sum += texture2D(tColor, clamp(vUv + d3, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.05405405;
  sum += texture2D(tColor, clamp(vUv - d3, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.05405405;
  sum += texture2D(tColor, clamp(vUv + d4, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.01621622;
  sum += texture2D(tColor, clamp(vUv - d4, vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb * 0.01621622;

  gl_FragColor = vec4(sum, 1.0);
}
`;

const OUTPUT_FRAGMENT_SHADER = `
varying vec2 vUv;

uniform sampler2D tColor;
uniform sampler2D tBloom;
uniform vec2 uResolution;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uUseAgX;
uniform float uChromaticAberration;

vec3 agxDefaultContrastApprox(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2
       - 40.14 * x4 * x
       + 31.96 * x4
       - 6.868 * x2 * x
       + 0.4298 * x2
       + 0.1191 * x
       - 0.00232;
}

vec3 toneMapAgX(vec3 color) {
  mat3 linearSrgbToRec2020 = mat3(
    vec3(0.6274, 0.0691, 0.0164),
    vec3(0.3293, 0.9195, 0.0880),
    vec3(0.0433, 0.0113, 0.8956)
  );
  mat3 agxInsetMatrix = mat3(
    vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
    vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
    vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859)
  );
  mat3 agxOutsetMatrix = mat3(
    vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
    vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
    vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405)
  );
  mat3 rec2020ToLinearSrgb = mat3(
    vec3(1.6605, -0.1246, -0.0182),
    vec3(-0.5876, 1.1329, -0.1006),
    vec3(-0.0728, -0.0083, 1.1187)
  );

  float minEv = -12.47393;
  float maxEv = 4.026069;

  vec3 val = linearSrgbToRec2020 * max(color, vec3(0.0, 0.0, 0.0));
  val = agxInsetMatrix * val;
  val = max(val, vec3(0.000001, 0.000001, 0.000001));
  val = log2(val);
  val = clamp((val - minEv) / (maxEv - minEv), 0.0, 1.0);
  val = agxDefaultContrastApprox(val);

  // Punchy AgX look for crisp saturation and contrast without hue clipping
  float agxLuma = dot(val, vec3(0.2126, 0.7152, 0.0722));
  val = pow(max(val, vec3(0.0, 0.0, 0.0)), vec3(1.12, 1.12, 1.12));
  val = mix(vec3(agxLuma, agxLuma, agxLuma), val, 1.16);

  val = agxOutsetMatrix * val;
  val = pow(max(val, vec3(0.0, 0.0, 0.0)), vec3(2.2, 2.2, 2.2));
  val = rec2020ToLinearSrgb * val;
  return clamp(val, 0.0, 1.0);
}

vec3 toneMapACES(vec3 color) {
  mat3 acesInput = mat3(
    vec3(0.59719, 0.07600, 0.02840),
    vec3(0.35458, 0.90834, 0.13383),
    vec3(0.04823, 0.01566, 0.83777)
  );
  mat3 acesOutput = mat3(
    vec3(1.60475, -0.10208, -0.00327),
    vec3(-0.53108, 1.10813, -0.07276),
    vec3(-0.07367, -0.00605, 1.07602)
  );

  vec3 v = acesInput * max(color / 0.6, vec3(0.0, 0.0, 0.0));
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return clamp(acesOutput * (a / max(b, vec3(0.0001, 0.0001, 0.0001))), 0.0, 1.0);
}

vec3 linearToSrgb(vec3 c) {
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(max(c, vec3(0.0, 0.0, 0.0)), vec3(1.0 / 2.4)) - 0.055;
  vec3 cutoff = step(vec3(0.0031308, 0.0031308, 0.0031308), c);
  return mix(lo, hi, cutoff);
}

void main() {
  vec2 texel = 1.0 / max(uResolution, vec2(1.0, 1.0));
  vec3 c = texture2D(tColor, vUv).rgb;
  vec3 n = texture2D(tColor, clamp(vUv + vec2(0.0, texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 s = texture2D(tColor, clamp(vUv - vec2(0.0, texel.y), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 e = texture2D(tColor, clamp(vUv + vec2(texel.x, 0.0), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;
  vec3 w = texture2D(tColor, clamp(vUv - vec2(texel.x, 0.0), vec2(0.001, 0.001), vec2(0.999, 0.999))).rgb;

  // Contrast-Adaptive Sharpening (CAS mild strength 0.18)
  vec3 minRGB = min(c, min(min(n, s), min(e, w)));
  vec3 maxRGB = max(c, max(max(n, s), max(e, w)));
  vec3 mMin = minRGB / (1.0 + max(minRGB, vec3(0.0, 0.0, 0.0)));
  vec3 mMax = maxRGB / (1.0 + max(maxRGB, vec3(0.0, 0.0, 0.0)));
  vec3 amp = sqrt(clamp(min(mMin, 1.0 - mMax) / max(mMax, vec3(0.0001, 0.0001, 0.0001)), 0.0, 1.0));
  vec3 weight = amp * (-0.18 * 0.25);
  vec3 col = max((c + (n + s + e + w) * weight) / max(1.0 + 4.0 * weight, vec3(0.0001, 0.0001, 0.0001)), vec3(0.0, 0.0, 0.0));

  // Speed and HUD-warp radial chromatic aberration
  if (uChromaticAberration > 0.001) {
    vec2 centered = vUv - vec2(0.5, 0.5);
    vec2 caDir = centered * length(centered) * uChromaticAberration * 0.008;
    float rShift = texture2D(tColor, clamp(vUv + caDir, vec2(0.001, 0.001), vec2(0.999, 0.999))).r;
    float bShift = texture2D(tColor, clamp(vUv - caDir, vec2(0.001, 0.001), vec2(0.999, 0.999))).b;
    col.r = mix(col.r, rShift, 0.85);
    col.b = mix(col.b, bShift, 0.85);
  }

  // Bloom + exposure
  vec3 bloom = texture2D(tBloom, vUv).rgb;
  col = (col + bloom * uBloomStrength) * uExposure;

  // Single-pass tone mapping
  if (uUseAgX > 0.5) {
    col = toneMapAgX(col);
  } else {
    col = toneMapACES(col);
  }

  // Subtle optical lens vignette
  vec2 vDist = (vUv - vec2(0.5, 0.5)) * vec2(1.15, 1.0);
  float vig = smoothstep(0.95, 0.28, dot(vDist, vDist));
  col *= mix(0.78, 1.0, vig);

  // Exact linear-to-sRGB transfer + deterministic high-frequency anti-banding film dither
  col = linearToSrgb(col);
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  col += (ign - 0.5) / 255.0;
  col = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function createPostProcessingPipeline(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
): PostProcessingHandle {
  const isWebGL2 = renderer.capabilities.isWebGL2;
  const hdrType = isWebGL2 ? THREE.HalfFloatType : THREE.UnsignedByteType;

  renderer.getSize(scratchSize);
  const initDpr = renderer.getPixelRatio();
  let rtW = Math.max(1, Math.round(scratchSize.x * initDpr));
  let rtH = Math.max(1, Math.round(scratchSize.y * initDpr));
  let bloomW = Math.max(1, Math.floor(rtW * 0.5));
  let bloomH = Math.max(1, Math.floor(rtH * 0.5));

  const depthTexture = new THREE.DepthTexture(rtW, rtH, THREE.UnsignedIntType);
  depthTexture.format = THREE.DepthFormat;
  depthTexture.minFilter = THREE.NearestFilter;
  depthTexture.magFilter = THREE.NearestFilter;
  depthTexture.generateMipmaps = false;

  const rtScene = new THREE.WebGLRenderTarget(rtW, rtH, {
    type: hdrType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    generateMipmaps: false,
    depthBuffer: true,
    stencilBuffer: false,
    depthTexture,
    colorSpace: THREE.LinearSRGBColorSpace
  });
  rtScene.stencilBuffer = false;

  const createColorTarget = (w: number, h: number): THREE.WebGLRenderTarget =>
    new THREE.WebGLRenderTarget(w, h, {
      type: hdrType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      generateMipmaps: false,
      depthBuffer: false,
      stencilBuffer: false,
      colorSpace: THREE.LinearSRGBColorSpace
    });

  const rtComposite = createColorTarget(rtW, rtH);
  const rtHistoryA = createColorTarget(rtW, rtH);
  const rtHistoryB = createColorTarget(rtW, rtH);
  const rtBloomExtract = createColorTarget(bloomW, bloomH);
  const rtBloomTemp = createColorTarget(bloomW, bloomH);
  const rtBloomFinal = createColorTarget(bloomW, bloomH);

  const fsScene = new THREE.Scene();
  const fsCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const fsGeom = new THREE.PlaneGeometry(2, 2);

  const uResolutionVec = new THREE.Vector2(rtW, rtH);
  const uBloomTexelVec = new THREE.Vector2(1 / rtW, 1 / rtH);
  const uBloomDirVec = new THREE.Vector2(1 / bloomW, 0);

  const compositeMaterial = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERTEX_SHADER,
    fragmentShader: COMPOSITE_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      tColor: { value: rtScene.texture },
      tDepth: { value: depthTexture },
      uInvViewProj: { value: scratchInvViewProj },
      uPrevViewProj: { value: scratchPrevViewProj },
      uCameraPos: { value: camera.position },
      uSunDir: { value: SUN_DIR },
      uSunScreenDir: { value: scratchSunScreenDir },
      uStormIntensity: { value: 0 },
      uLightningFlash: { value: 0 },
      uSpeedMph: { value: 0 },
      uMotionBlurStrength: { value: 0.65 },
      uContactShadowStrength: { value: 0.75 },
      uAtmosphereStrength: { value: 1.0 },
      uResolution: { value: uResolutionVec },
      uFogColor: { value: scratchFogBlend },
      uNear: { value: camera.near },
      uFar: { value: camera.far }
    }
  });

  const taaMaterial = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERTEX_SHADER,
    fragmentShader: TAA_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      tCurrent: { value: rtComposite.texture },
      tHistory: { value: rtHistoryA.texture },
      tDepth: { value: depthTexture },
      uInvViewProj: { value: scratchInvViewProj },
      uPrevViewProj: { value: scratchPrevViewProj },
      uResolution: { value: uResolutionVec },
      uTaaActive: { value: 0 },
      uSpeedDelta: { value: 0 }
    }
  });

  const bloomExtractMaterial = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERTEX_SHADER,
    fragmentShader: BLOOM_EXTRACT_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      tColor: { value: rtHistoryB.texture },
      uThreshold: { value: 1.08 },
      uTexelSize: { value: uBloomTexelVec }
    }
  });

  const bloomBlurMaterial = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERTEX_SHADER,
    fragmentShader: BLOOM_BLUR_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      tColor: { value: rtBloomExtract.texture },
      uDirection: { value: uBloomDirVec }
    }
  });

  const outputMaterial = new THREE.ShaderMaterial({
    vertexShader: FULLSCREEN_VERTEX_SHADER,
    fragmentShader: OUTPUT_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      tColor: { value: rtHistoryB.texture },
      tBloom: { value: rtBloomFinal.texture },
      uResolution: { value: uResolutionVec },
      uExposure: { value: 1.12 },
      uBloomStrength: { value: 0.32 },
      uUseAgX: { value: 1.0 },
      uChromaticAberration: { value: 0.0 }
    }
  });

  const fsMesh = new THREE.Mesh(fsGeom, compositeMaterial);
  fsMesh.frustumCulled = false;
  fsScene.add(fsMesh);

  let frameIndex = 0;
  let historyValid = false;
  let histReadIsA = true;
  let prevSpeedMph = 0;
  let disposed = false;

  function renderQuadPass(
    target: THREE.WebGLRenderTarget | null,
    material: THREE.ShaderMaterial
  ): void {
    fsMesh.material = material;
    renderer.setRenderTarget(target);
    renderer.render(fsScene, fsCamera);
  }

  function resize(width: number, height: number, dpr: number): void {
    if (disposed) return;
    const nextW = Math.max(1, Math.round(width * dpr));
    const nextH = Math.max(1, Math.round(height * dpr));
    rtW = nextW;
    rtH = nextH;
    bloomW = Math.max(1, Math.floor(rtW * 0.5));
    bloomH = Math.max(1, Math.floor(rtH * 0.5));

    rtScene.setSize(rtW, rtH);
    depthTexture.image.width = rtW;
    depthTexture.image.height = rtH;
    depthTexture.needsUpdate = true;

    rtComposite.setSize(rtW, rtH);
    rtHistoryA.setSize(rtW, rtH);
    rtHistoryB.setSize(rtW, rtH);
    rtBloomExtract.setSize(bloomW, bloomH);
    rtBloomTemp.setSize(bloomW, bloomH);
    rtBloomFinal.setSize(bloomW, bloomH);

    uResolutionVec.set(rtW, rtH);
    uBloomTexelVec.set(1 / rtW, 1 / rtH);
    historyValid = false;
  }

  function resetHistory(): void {
    historyValid = false;
    frameIndex = 0;
  }

  function render(world: WorldState, settings: GraphicsPipelineSettings, _dt: number): void {
    if (disposed) return;

    const prevToneMapping = renderer.toneMapping;
    renderer.toneMapping = THREE.NoToneMapping;

    camera.updateMatrixWorld();
    scratchCurrViewProj.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    scratchInvViewProj.copy(scratchCurrViewProj).invert();

    if (!historyValid) {
      scratchPrevViewProj.copy(scratchCurrViewProj);
      scratchPrevCamPos.copy(camera.position);
      prevSpeedMph = world.rig.speedMph;
    }

    // Compute projected screen-space sun vector for contact shadow raymarch
    scratchSunView.copy(SUN_DIR).transformDirection(camera.matrixWorldInverse);
    const sx = scratchSunView.x * camera.projectionMatrix.elements[0];
    const sy = scratchSunView.y * camera.projectionMatrix.elements[5];
    const sunLenSq = sx * sx + sy * sy;
    if (sunLenSq > 0.000001) {
      const invLen = 1 / Math.sqrt(sunLenSq);
      scratchSunScreenDir.set(sx * invLen, sy * invLen);
    } else {
      scratchSunScreenDir.set(0.5, 0.866);
    }

    // Sync fog color from active scene fog or weather state
    if (scene.fog !== null) {
      scratchFogBlend.copy(scene.fog.color);
    } else {
      scratchFogBlend.copy(scratchFogVice).lerp(scratchFogStorm, world.weather.stormIntensity);
      if (world.weather.lightningFlash > 0.05) {
        scratchFogBlend.lerp(scratchFogLightning, world.weather.lightningFlash * 0.45);
      }
    }

    // 1. Linear HDR Scene Pass with optional 8-sample Halton TAA jitter
    const useTaa = settings.taaEnabled && settings.activeTier !== 'MEDIUM';
    const origProj8 = camera.projectionMatrix.elements[8];
    const origProj9 = camera.projectionMatrix.elements[9];

    if (useTaa) {
      getHaltonJitter(frameIndex, scratchJitter);
      camera.projectionMatrix.elements[8] = origProj8 + (scratchJitter.x * 2) / rtW;
      camera.projectionMatrix.elements[9] = origProj9 + (scratchJitter.y * 2) / rtH;
    }

    renderer.setRenderTarget(rtScene);
    renderer.render(scene, camera);

    camera.projectionMatrix.elements[8] = origProj8;
    camera.projectionMatrix.elements[9] = origProj9;

    // 2. Pass 1: Contact Shadows / Micro-AO + Aerial Perspective + Velocity Motion Blur -> rtComposite
    compositeMaterial.uniforms.uCameraPos.value = camera.position;
    compositeMaterial.uniforms.uStormIntensity.value = world.weather.stormIntensity;
    compositeMaterial.uniforms.uLightningFlash.value = world.weather.lightningFlash;
    compositeMaterial.uniforms.uSpeedMph.value = world.rig.speedMph;
    compositeMaterial.uniforms.uMotionBlurStrength.value = settings.motionBlurStrength;
    compositeMaterial.uniforms.uContactShadowStrength.value = settings.contactShadowStrength;
    compositeMaterial.uniforms.uAtmosphereStrength.value = settings.atmosphereStrength;
    compositeMaterial.uniforms.uNear.value = camera.near;
    compositeMaterial.uniforms.uFar.value = camera.far;
    renderQuadPass(rtComposite, compositeMaterial);

    // 3. Pass 2: Motion-Reprojected TAA Ping-Pong -> rtHistWrite
    const rtHistRead = histReadIsA ? rtHistoryA : rtHistoryB;
    const rtHistWrite = histReadIsA ? rtHistoryB : rtHistoryA;
    const camJumpDistSq = scratchPrevCamPos.distanceToSquared(camera.position);
    const speedDelta = Math.abs(world.rig.speedMph - prevSpeedMph) > 12 || camJumpDistSq > 64 ? 1.0 : 0.0;

    taaMaterial.uniforms.tHistory.value = rtHistRead.texture;
    taaMaterial.uniforms.uTaaActive.value = useTaa && historyValid ? 1.0 : 0.0;
    taaMaterial.uniforms.uSpeedDelta.value = speedDelta;
    renderQuadPass(rtHistWrite, taaMaterial);

    // 4. Pass 3: Half-Res Thresholded Linear HDR Bloom -> rtBloomFinal
    const bloomActive = settings.bloomStrength > 0.001;
    if (bloomActive) {
      bloomExtractMaterial.uniforms.tColor.value = rtHistWrite.texture;
      bloomExtractMaterial.uniforms.uThreshold.value = settings.bloomThreshold;
      renderQuadPass(rtBloomExtract, bloomExtractMaterial);

      uBloomDirVec.set(1 / bloomW, 0);
      bloomBlurMaterial.uniforms.tColor.value = rtBloomExtract.texture;
      renderQuadPass(rtBloomTemp, bloomBlurMaterial);

      uBloomDirVec.set(0, 1 / bloomH);
      bloomBlurMaterial.uniforms.tColor.value = rtBloomTemp.texture;
      renderQuadPass(rtBloomFinal, bloomBlurMaterial);
    }

    // 5. Pass 4: Cinematic Output Pass (CAS + CA + Bloom + AgX/ACES + Vignette + sRGB + Dither) -> Screen
    const speedCa = Math.max(0, (world.rig.speedMph - 90) / 80);
    const warpCa = Math.max(0, world.stalker.hudWarpIntensity);
    const caStrength = Math.min(1.0, speedCa * 0.55 + warpCa * 0.75);

    outputMaterial.uniforms.tColor.value = rtHistWrite.texture;
    outputMaterial.uniforms.tBloom.value = rtBloomFinal.texture;
    outputMaterial.uniforms.uExposure.value = settings.exposure;
    outputMaterial.uniforms.uBloomStrength.value = bloomActive ? settings.bloomStrength : 0.0;
    outputMaterial.uniforms.uUseAgX.value = settings.toneMapping === 'AGX' ? 1.0 : 0.0;
    outputMaterial.uniforms.uChromaticAberration.value = caStrength;
    renderQuadPass(null, outputMaterial);

    // Commit frame history and restore renderer state
    renderer.toneMapping = prevToneMapping;
    scratchPrevViewProj.copy(scratchCurrViewProj);
    scratchPrevCamPos.copy(camera.position);
    prevSpeedMph = world.rig.speedMph;
    histReadIsA = !histReadIsA;
    historyValid = true;
    frameIndex = (frameIndex + 1) | 0;
  }

  function dispose(): void {
    if (disposed) return;
    disposed = true;
    rtScene.dispose();
    depthTexture.dispose();
    rtComposite.dispose();
    rtHistoryA.dispose();
    rtHistoryB.dispose();
    rtBloomExtract.dispose();
    rtBloomTemp.dispose();
    rtBloomFinal.dispose();
    fsGeom.dispose();
    compositeMaterial.dispose();
    taaMaterial.dispose();
    bloomExtractMaterial.dispose();
    bloomBlurMaterial.dispose();
    outputMaterial.dispose();
  }

  return {
    render,
    resize,
    resetHistory,
    dispose
  };
}
