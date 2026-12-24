import * as THREE from 'three';
import type { WorldState } from '../../contracts';
import type { GraphicsPipelineSettings } from './renderContracts';

export interface HdriEnvironmentHandle {
  update: (scene: THREE.Scene, world: WorldState, settings: GraphicsPipelineSettings) => void;
  dispose: () => void;
}

const EQUIRECT_W = 256;
const EQUIRECT_H = 128;
const TWO_PI = Math.PI * 2;
const HALF_PI = Math.PI * 0.5;

const SUN_RAW_X = 160;
const SUN_RAW_Y = 240;
const SUN_RAW_Z = 120;
const SUN_LEN = Math.hypot(SUN_RAW_X, SUN_RAW_Y, SUN_RAW_Z);
const SUN_DIR_X = SUN_RAW_X / SUN_LEN;
const SUN_DIR_Y = SUN_RAW_Y / SUN_LEN;
const SUN_DIR_Z = SUN_RAW_Z / SUN_LEN;

type HdrPixelMode = 'FLOAT' | 'HALF_FLOAT' | 'UBYTE';

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  return v;
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function detectHdrPixelMode(renderer: THREE.WebGLRenderer): HdrPixelMode {
  const isWebGL2 = Boolean(renderer.capabilities && renderer.capabilities.isWebGL2);
  if (isWebGL2 && renderer.extensions && renderer.extensions.has('OES_texture_float_linear')) {
    return 'FLOAT';
  }
  if (isWebGL2) {
    return 'HALF_FLOAT';
  }
  return 'UBYTE';
}

function writeHdrPixel(
  mode: HdrPixelMode,
  bufFloat: Float32Array | null,
  bufHalf: Uint16Array | null,
  bufByte: Uint8Array | null,
  offset: number,
  r: number,
  g: number,
  b: number
): void {
  const sr = Math.max(0, r);
  const sg = Math.max(0, g);
  const sb = Math.max(0, b);

  if (mode === 'FLOAT' && bufFloat) {
    bufFloat[offset] = sr;
    bufFloat[offset + 1] = sg;
    bufFloat[offset + 2] = sb;
    bufFloat[offset + 3] = 1.0;
    return;
  }

  if (mode === 'HALF_FLOAT' && bufHalf) {
    bufHalf[offset] = THREE.DataUtils.toHalfFloat(Math.min(65504, sr));
    bufHalf[offset + 1] = THREE.DataUtils.toHalfFloat(Math.min(65504, sg));
    bufHalf[offset + 2] = THREE.DataUtils.toHalfFloat(Math.min(65504, sb));
    bufHalf[offset + 3] = THREE.DataUtils.toHalfFloat(1.0);
    return;
  }

  if (bufByte) {
    // Cleanly roll off HDR values above 1.0 for 8-bit WebGL1 fallback
    bufByte[offset] = Math.min(255, Math.round((sr / (1 + sr * 0.22)) * 255));
    bufByte[offset + 1] = Math.min(255, Math.round((sg / (1 + sg * 0.22)) * 255));
    bufByte[offset + 2] = Math.min(255, Math.round((sb / (1 + sb * 0.22)) * 255));
    bufByte[offset + 3] = 255;
  }
}

function createEquirectDataTexture(
  mode: HdrPixelMode,
  kind: 'VICE' | 'STORM'
): THREE.DataTexture {
  const total = EQUIRECT_W * EQUIRECT_H * 4;
  const bufFloat = mode === 'FLOAT' ? new Float32Array(total) : null;
  const bufHalf = mode === 'HALF_FLOAT' ? new Uint16Array(total) : null;
  const bufByte = mode === 'UBYTE' ? new Uint8Array(total) : null;

  for (let y = 0; y < EQUIRECT_H; y++) {
    const v = (y + 0.5) / EQUIRECT_H;
    // DataTexture flipY=false: v=0 is nadir (-PI/2), v=1 is zenith (+PI/2)
    const elev = (v - 0.5) * Math.PI;
    const sinElev = Math.sin(elev);
    const cosElev = Math.cos(elev);

    for (let x = 0; x < EQUIRECT_W; x++) {
      const u = (x + 0.5) / EQUIRECT_W;
      const phi = (u - 0.5) * TWO_PI;
      const dx = cosElev * Math.cos(phi);
      const dy = sinElev;
      const dz = cosElev * Math.sin(phi);

      let r = 0;
      let g = 0;
      let b = 0;

      if (kind === 'VICE') {
        // Rayleigh sky vertical profile: deep indigo zenith -> coastal teal -> warm coral-amber horizon
        const skyT = clamp01(elev / HALF_PI);
        const horizGlow = Math.exp(-Math.pow(elev / 0.19, 2));

        // Base upper hemisphere
        let skyR = lerpNum(0.085, 0.032, Math.pow(skyT, 0.65));
        let skyG = lerpNum(0.28, 0.068, Math.pow(skyT, 0.6));
        let skyB = lerpNum(0.38, 0.21, Math.pow(skyT, 0.75));

        // Coral-amber sunset scatter band around horizon
        skyR = lerpNum(skyR, 1.48, horizGlow * 0.82);
        skyG = lerpNum(skyG, 0.58, horizGlow * 0.76);
        skyB = lerpNum(skyB, 0.34, horizGlow * 0.55);

        // Deep ocean bounce below horizon with sun-azimuth specular trail
        const waterT = clamp01(-elev / HALF_PI);
        const waterR = lerpNum(0.045, 0.014, Math.pow(waterT, 0.55));
        const waterG = lerpNum(0.145, 0.042, Math.pow(waterT, 0.55));
        const waterB = lerpNum(0.21, 0.085, Math.pow(waterT, 0.55));

        const aboveHorizon = smoothstep(-0.04, 0.04, elev);
        r = lerpNum(waterR, skyR, aboveHorizon);
        g = lerpNum(waterG, skyG, aboveHorizon);
        b = lerpNum(waterB, skyB, aboveHorizon);

        // Cyan/amber coastal neon reflection belt near horizon (elevation -0.05..0.14)
        const neonBand =
          smoothstep(-0.06, -0.01, elev) * (1 - smoothstep(0.09, 0.16, elev));
        if (neonBand > 0.001) {
          const neonWave = 0.5 + 0.5 * Math.sin(phi * 5.0 + Math.cos(phi * 2.0) * 0.9);
          const neonPulse = Math.pow(0.5 + 0.5 * Math.cos(phi * 9.0 - 0.6), 2.5);
          const cyanWeight = smoothstep(0.25, 0.75, neonWave);
          const nr = lerpNum(1.85, 0.16, cyanWeight);
          const ng = lerpNum(0.88, 1.55, cyanWeight);
          const nb = lerpNum(0.22, 1.95, cyanWeight);
          const strength = neonBand * (0.35 + 0.65 * neonPulse);
          r += nr * strength;
          g += ng * strength;
          b += nb * strength;
        }

        // Directional solar disc aligned toward (160, 240, 120) normalized (peak 20.0 linear HDR)
        const cosSun = dx * SUN_DIR_X + dy * SUN_DIR_Y + dz * SUN_DIR_Z;
        if (cosSun > 0.0) {
          const mieBroad = Math.pow(cosSun, 12.0);
          const mieTight = Math.pow(cosSun, 96.0);
          const solarDisc = smoothstep(0.9955, 0.9988, cosSun);

          r += mieBroad * 1.45 + mieTight * 3.8 + solarDisc * 20.0;
          g += mieBroad * 0.86 + mieTight * 2.65 + solarDisc * 17.2;
          b += mieBroad * 0.42 + mieTight * 1.45 + solarDisc * 12.4;
        }

        // Ocean glitter reflection aligned beneath sun azimuth
        if (elev < 0.02) {
          const horizSun = Math.max(0, (dx * SUN_DIR_X + dz * SUN_DIR_Z) / Math.hypot(SUN_DIR_X, SUN_DIR_Z));
          const glitter = Math.pow(horizSun, 18.0) * Math.exp(-Math.pow((elev + 0.12) / 0.16, 2));
          r += glitter * 0.55;
          g += glitter * 0.34;
          b += glitter * 0.22;
        }
      } else {
        // Salt Trench Rift-Hurricane HDRI
        const skyT = clamp01(elev / HALF_PI);
        const stormBillow =
          0.5 +
          0.28 * Math.sin(dx * 3.4 + dz * 2.7 + dy * 4.2) +
          0.22 * Math.cos(dx * 6.1 - dz * 5.4 + dy * 7.5);

        // Dense charged slate-cyan storm ceiling -> electric turquoise horizon wall
        const cloudLum = 0.65 + 0.35 * stormBillow;
        let skyR = lerpNum(0.11, 0.036, Math.pow(skyT, 0.6)) * cloudLum;
        let skyG = lerpNum(0.32, 0.09, Math.pow(skyT, 0.58)) * cloudLum;
        let skyB = lerpNum(0.42, 0.155, Math.pow(skyT, 0.62)) * cloudLum;

        // Electric turquoise horizon wall
        const horizonWall =
          smoothstep(-0.06, 0.0, elev) * (1 - smoothstep(0.12, 0.24, elev));
        const wallMod = 0.72 + 0.28 * Math.sin(phi * 4.0 + stormBillow * 2.2);
        skyR = lerpNum(skyR, 0.24 * wallMod, horizonWall * 0.85);
        skyG = lerpNum(skyG, 0.96 * wallMod, horizonWall * 0.85);
        skyB = lerpNum(skyB, 1.18 * wallMod, horizonWall * 0.85);

        // Dark stormy ocean bounce below horizon
        const waterT = clamp01(-elev / HALF_PI);
        const waterR = lerpNum(0.035, 0.012, Math.pow(waterT, 0.6));
        const waterG = lerpNum(0.125, 0.048, Math.pow(waterT, 0.6));
        const waterB = lerpNum(0.165, 0.075, Math.pow(waterT, 0.6));

        const aboveHorizon = smoothstep(-0.04, 0.04, elev);
        r = lerpNum(waterR, skyR, aboveHorizon);
        g = lerpNum(waterG, skyG, aboveHorizon);
        b = lerpNum(waterB, skyB, aboveHorizon);

        // Upper lightning sheet band (peak 8.0 HDR nits)
        const sheetElev = smoothstep(0.22, 0.36, elev) * (1 - smoothstep(0.62, 0.82, elev));
        if (sheetElev > 0.001) {
          const arcA = Math.pow(Math.max(0, Math.sin(phi * 2.0 + 0.75)), 10.0);
          const arcB = Math.pow(Math.max(0, Math.cos(phi * 3.0 - 1.15)), 14.0);
          const cellPocket = smoothstep(0.38, 0.88, stormBillow);
          const sheet = sheetElev * Math.min(1, (arcA * 0.85 + arcB * 0.95) * (0.45 + 0.55 * cellPocket));
          r += sheet * 5.2;
          g += sheet * 7.4;
          b += sheet * 8.0;
        }
      }

      const offset = (y * EQUIRECT_W + x) * 4;
      writeHdrPixel(mode, bufFloat, bufHalf, bufByte, offset, r, g, b);
    }
  }

  let tex: THREE.DataTexture;
  if (mode === 'FLOAT' && bufFloat) {
    tex = new THREE.DataTexture(bufFloat, EQUIRECT_W, EQUIRECT_H, THREE.RGBAFormat, THREE.FloatType);
  } else if (mode === 'HALF_FLOAT' && bufHalf) {
    tex = new THREE.DataTexture(bufHalf, EQUIRECT_W, EQUIRECT_H, THREE.RGBAFormat, THREE.HalfFloatType);
  } else {
    tex = new THREE.DataTexture(
      bufByte ?? new Uint8Array(total),
      EQUIRECT_W,
      EQUIRECT_H,
      THREE.RGBAFormat,
      THREE.UnsignedByteType
    );
  }

  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.LinearSRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export function createHdriEnvironment(renderer: THREE.WebGLRenderer): HdriEnvironmentHandle {
  const mode = detectHdrPixelMode(renderer);
  const viceTex = createEquirectDataTexture(mode, 'VICE');
  const stormTex = createEquirectDataTexture(mode, 'STORM');

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const viceRT = pmremGenerator.fromEquirectangular(viceTex);
  const stormRT = pmremGenerator.fromEquirectangular(stormTex);

  // Free raw equirectangular buffers and PMREM shader pipeline immediately
  viceTex.dispose();
  stormTex.dispose();
  pmremGenerator.dispose();

  return {
    update: (scene: THREE.Scene, world: WorldState, settings: GraphicsPipelineSettings): void => {
      const storm = clamp01(world.weather.stormIntensity);
      const lightningFlash = clamp01(world.weather.lightningFlash);
      const targetEnv = storm >= 0.5 ? stormRT.texture : viceRT.texture;
      if (scene.environment !== targetEnv) {
        scene.environment = targetEnv;
      }
      scene.environmentIntensity = Math.max(
        0,
        settings.envIntensity * (1.0 - storm * 0.22 + lightningFlash * 1.15)
      );
    },
    dispose: (): void => {
      viceRT.dispose();
      stormRT.dispose();
    }
  };
}
