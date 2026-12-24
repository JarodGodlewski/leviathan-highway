import * as THREE from 'three';
import type { ProceduralTexturePack } from './renderContracts';

export type { ProceduralTexturePack };

const TWO_PI = Math.PI * 2;

function hash2Periodic(ix: number, iy: number, periodX: number, periodY: number, seed: number): number {
  const x = ((ix % periodX) + periodX) % periodX;
  const y = ((iy % periodY) + periodY) % periodY;
  let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function valueNoisePeriodic(
  u: number,
  v: number,
  freqX: number,
  freqY: number,
  seed: number
): number {
  const fx = ((u * freqX) % freqX + freqX) % freqX;
  const fy = ((v * freqY) % freqY + freqY) % freqY;
  const ix0 = Math.floor(fx);
  const iy0 = Math.floor(fy);
  const tx = fx - ix0;
  const ty = fy - iy0;
  const sx = tx * tx * (3 - 2 * tx);
  const sy = ty * ty * (3 - 2 * ty);
  const ix1 = (ix0 + 1) % freqX;
  const iy1 = (iy0 + 1) % freqY;

  const n00 = hash2Periodic(ix0, iy0, freqX, freqY, seed);
  const n10 = hash2Periodic(ix1, iy0, freqX, freqY, seed);
  const n01 = hash2Periodic(ix0, iy1, freqX, freqY, seed);
  const n11 = hash2Periodic(ix1, iy1, freqX, freqY, seed);

  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function clampByte(v: number): number {
  if (v <= 0) return 0;
  if (v >= 255) return 255;
  return v | 0;
}

function clamp01(v: number): number {
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  return v;
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function makeCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  wrapS: THREE.Wrapping,
  wrapT: THREE.Wrapping,
  anisotropy: number
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = wrapS;
  tex.wrapT = wrapT;
  tex.anisotropy = anisotropy;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function gaussianBand(x: number, center: number, sigma: number): number {
  const d = (x - center) / sigma;
  return Math.exp(-0.5 * d * d);
}

function writeGrayscaleRoughness(
  roughness: Float32Array,
  w: number,
  h: number,
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const total = w * h;
    for (let i = 0; i < total; i++) {
      const rv = clampByte(roughness[i] * 255);
      const idx = i * 4;
      d[idx] = rv;
      d[idx + 1] = rv;
      d[idx + 2] = rv;
      d[idx + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  return finalizeTexture(canvas, false, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy);
}

export function heightToNormalTexture(
  heights: Float32Array,
  w: number,
  h: number,
  strength: number,
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;

    for (let y = 0; y < h; y++) {
      const ym = y === 0 ? h - 1 : y - 1;
      const yp = y === h - 1 ? 0 : y + 1;
      const rowM = ym * w;
      const row0 = y * w;
      const rowP = yp * w;

      for (let x = 0; x < w; x++) {
        const xm = x === 0 ? w - 1 : x - 1;
        const xp = x === w - 1 ? 0 : x + 1;

        const tl = heights[rowM + xm];
        const tm = heights[rowM + x];
        const tr = heights[rowM + xp];
        const ml = heights[row0 + xm];
        const mr = heights[row0 + xp];
        const bl = heights[rowP + xm];
        const bm = heights[rowP + x];
        const br = heights[rowP + xp];

        const gx = tr + 2 * mr + br - (tl + 2 * ml + bl);
        const gy = bl + 2 * bm + br - (tl + 2 * tm + tr);

        // CanvasTexture has flipY=true: +x aligns with +u, +y aligns with -v
        const nx = -gx * strength;
        const ny = gy * strength;
        const nz = 1.0;
        const invLen = 1.0 / Math.hypot(nx, ny, nz);

        const idx = (row0 + x) * 4;
        d[idx] = clampByte((nx * invLen * 0.5 + 0.5) * 255);
        d[idx + 1] = clampByte((ny * invLen * 0.5 + 0.5) * 255);
        d[idx + 2] = clampByte((nz * invLen * 0.5 + 0.5) * 255);
        d[idx + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
  }

  return finalizeTexture(canvas, false, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy);
}

interface SurfaceMaps {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function buildAsphaltSet(anisotropy: number): SurfaceMaps {
  const w = 512;
  const h = 512;
  const colCanvas = makeCanvas(w, h);
  const colCtx = colCanvas.getContext('2d');
  const heights = new Float32Array(w * h);
  const roughs = new Float32Array(w * h);

  if (colCtx) {
    const colImg = colCtx.createImageData(w, h);
    const cd = colImg.data;

    for (let y = 0; y < h; y++) {
      const v = y / h;
      const va = v * TWO_PI;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const ua = u * TWO_PI;

        // Multi-scale periodic aggregate grain
        const nFine = hash2Periodic(x, y, w, h, 17);
        const nMed = hash2Periodic(x >> 1, y >> 1, w >> 1, h >> 1, 53);
        const nPuddleA = valueNoisePeriodic(u, v, 6, 6, 131);
        const nPuddleB = valueNoisePeriodic(u, v, 12, 12, 197);
        const nCoarse =
          0.5 +
          0.25 * Math.sin(ua * 3 + Math.cos(va * 2) * 1.1) +
          0.25 * Math.cos(va * 4 - Math.sin(ua * 2) * 0.9);
        const aggregate = nFine * 0.55 + nMed * 0.3 + nCoarse * 0.15;

        // Twin tire wear tracks across 4 highway lanes
        const wear =
          gaussianBand(u, 0.16, 0.028) +
          gaussianBand(u, 0.22, 0.028) +
          gaussianBand(u, 0.34, 0.028) +
          gaussianBand(u, 0.4, 0.028) +
          gaussianBand(u, 0.6, 0.028) +
          gaussianBand(u, 0.66, 0.028) +
          gaussianBand(u, 0.78, 0.028) +
          gaussianBand(u, 0.84, 0.028);
        const clampedWear = Math.min(1, wear);

        // Wet glossy puddles pooling in tire troughs and low micro-basins
        const puddleField = nPuddleA * 0.65 + nPuddleB * 0.35 + clampedWear * 0.22;
        const puddleMask = smoothstep(0.62, 0.74, puddleField) * smoothstep(0.06, 0.12, u) * smoothstep(0.94, 0.88, u);

        // Edge grit buildup near concrete shoulders
        const edgeDirt = smoothstep(0.08, 0.0, u) + smoothstep(0.92, 1.0, u);

        // Slight periodic transverse expansion joint
        const jointWave = Math.abs(Math.sin(va));
        const joint = jointWave < 0.014 ? 1 - jointWave / 0.014 : 0;

        let r = 24 + aggregate * 22 - clampedWear * 8 + edgeDirt * 16 - joint * 10;
        let g = 28 + aggregate * 24 - clampedWear * 9 + edgeDirt * 13 - joint * 10;
        let b = 36 + aggregate * 28 - clampedWear * 10 + edgeDirt * 8 - joint * 11;

        if (nFine > 0.965 && puddleMask < 0.3) {
          r += 24;
          g += 26;
          b += 30;
        }

        // Wet puddle darkening
        r = lerpNum(r, r * 0.62, puddleMask);
        g = lerpNum(g, g * 0.66, puddleMask);
        b = lerpNum(b, b * 0.74, puddleMask);

        // Roughness: dry stone 0.78..0.88, tire tracks & wet puddles 0.14..0.28
        const dryRough = 0.83 + (aggregate - 0.5) * 0.1 + edgeDirt * 0.05 + joint * 0.06;
        const trackRough = lerpNum(dryRough, 0.23 + (nFine - 0.5) * 0.06, clampedWear);
        let rough = lerpNum(trackRough, 0.14 + (nCoarse - 0.5) * 0.03, puddleMask);

        // Micro-height for normal map (aggregate smoothed inside puddles and worn tracks)
        const grainHeight = (nFine * 0.6 + nMed * 0.4) * (1 - clampedWear * 0.42) * (1 - puddleMask * 0.88);
        let height = 0.45 + grainHeight * 0.38 - joint * 0.35 - clampedWear * 0.06;

        // Paint markings: outer amber solid shoulder stripes
        const inLeftShoulder = u >= 0.032 && u <= 0.056;
        const inRightShoulder = u >= 0.944 && u <= 0.968;
        if (inLeftShoulder || inRightShoulder) {
          const wearMask = 0.85 + 0.15 * nMed;
          r = lerpNum(r, 245, 0.92 * wearMask);
          g = lerpNum(g, 162, 0.92 * wearMask);
          b = lerpNum(b, 20, 0.92 * wearMask);
          rough = lerpNum(rough, 0.46, 0.85);
          height += 0.06 * wearMask;
        }

        // Rumble strips outside shoulders
        const inRumble = (u >= 0.006 && u <= 0.022) || (u >= 0.978 && u <= 0.994);
        if (inRumble) {
          const rumbleProfile = Math.max(0, Math.sin(va * 16));
          height -= rumbleProfile * 0.22;
          if (((y >> 4) & 1) === 0) {
            r = lerpNum(r, 215, 0.72);
            g = lerpNum(g, 130, 0.72);
            b = lerpNum(b, 24, 0.72);
            rough = lerpNum(rough, 0.72, 0.7);
          }
        }

        // Inner lane dashed slate-white dividers
        const dashInner = v % 0.5 < 0.24;
        if (dashInner && ((u >= 0.273 && u <= 0.283) || (u >= 0.717 && u <= 0.727))) {
          r = lerpNum(r, 198, 0.78);
          g = lerpNum(g, 214, 0.78);
          b = lerpNum(b, 224, 0.78);
          rough = lerpNum(rough, 0.48, 0.8);
          height += 0.05;
        }

        // Crisp double dashed white-cyan center divider
        const dashCenter = v % 0.25 < 0.145;
        const inCenterCore = u >= 0.493 && u <= 0.507;
        const inCenterRail = (u >= 0.482 && u <= 0.488) || (u >= 0.512 && u <= 0.518);
        if (dashCenter && inCenterCore) {
          r = lerpNum(r, 232, 0.96);
          g = lerpNum(g, 250, 0.96);
          b = lerpNum(b, 255, 0.96);
          rough = lerpNum(rough, 0.4, 0.9);
          height += 0.06;
        } else if (dashCenter && inCenterRail) {
          r = lerpNum(r, 34, 0.92);
          g = lerpNum(g, 211, 0.92);
          b = lerpNum(b, 238, 0.92);
          rough = lerpNum(rough, 0.42, 0.88);
          height += 0.05;
        }

        const pIdx = y * w + x;
        heights[pIdx] = clamp01(height);
        roughs[pIdx] = clamp01(rough);

        const idx = pIdx * 4;
        cd[idx] = clampByte(r);
        cd[idx + 1] = clampByte(g);
        cd[idx + 2] = clampByte(b);
        cd[idx + 3] = 255;
      }
    }
    colCtx.putImageData(colImg, 0, 0);
  }

  return {
    map: finalizeTexture(colCanvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy),
    normalMap: heightToNormalTexture(heights, w, h, 2.2, anisotropy),
    roughnessMap: writeGrayscaleRoughness(roughs, w, h, anisotropy)
  };
}

function buildSaltRoadSet(anisotropy: number): SurfaceMaps {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const heights = new Float32Array(w * h);
  const roughs = new Float32Array(w * h);

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const va = v * TWO_PI;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const ua = u * TWO_PI;

        const nFine = hash2Periodic(x, y, w, h, 101);
        const nMed = valueNoisePeriodic(u, v, 16, 16, 211);
        const nCrackA = valueNoisePeriodic(u + 0.03 * Math.sin(va * 4), v + 0.03 * Math.cos(ua * 4), 10, 10, 227);
        const nCrackB = valueNoisePeriodic(u, v, 20, 20, 241);

        const crustWave =
          0.5 +
          0.26 * Math.sin(ua * 2 + Math.sin(va * 3) * 0.9) +
          0.24 * Math.cos(va * 2 - Math.cos(ua * 3) * 0.8);
        const patch = smoothstep(0.32, 0.78, crustWave * 0.7 + nMed * 0.3);

        // Ridge crack lines in bleached concrete slabs
        const crackVal = Math.abs(nCrackA - 0.5) * 0.7 + Math.abs(nCrackB - 0.5) * 0.3;
        const crackMask = 1 - smoothstep(0.012, 0.048, crackVal);

        // Base bleached salt-crusted concrete viaduct
        let r = lerpNum(94, 152, patch) + (nFine - 0.5) * 26;
        let g = lerpNum(92, 145, patch) + (nFine - 0.5) * 24;
        let b = lerpNum(84, 128, patch) + (nFine - 0.5) * 22;

        // Sandy coral ruts along traffic lanes
        const rut = Math.min(
          1,
          gaussianBand(u, 0.19, 0.05) +
            gaussianBand(u, 0.37, 0.048) +
            gaussianBand(u, 0.63, 0.048) +
            gaussianBand(u, 0.81, 0.05)
        );
        const rutMask = rut * (0.68 + 0.32 * Math.sin(va * 2 + u * 12));
        r = lerpNum(r, 154, rutMask * 0.62);
        g = lerpNum(g, 118, rutMask * 0.62);
        b = lerpNum(b, 86, rutMask * 0.62);

        // Turquoise brine weathering & salt crust creeping in from viaduct edges
        const edgeBand = Math.max(smoothstep(0.18, 0.0, u), smoothstep(0.82, 1.0, u));
        const brineMask = edgeBand * smoothstep(0.25, 0.85, crustWave * 0.6 + nMed * 0.4);
        r = lerpNum(r, 34, brineMask * 0.72);
        g = lerpNum(g, 134, brineMask * 0.72);
        b = lerpNum(b, 142, brineMask * 0.72);

        // Concrete expansion slab joints (periodic in Y)
        const slabSin = Math.abs(Math.sin(va * 2));
        const slab = slabSin < 0.018 ? 1 - slabSin / 0.018 : 0;
        if (slab > 0) {
          r *= lerpNum(1, 0.66, slab);
          g *= lerpNum(1, 0.66, slab);
          b *= lerpNum(1, 0.64, slab);
        }

        // Crack darkening
        r = lerpNum(r, 48, crackMask * 0.65);
        g = lerpNum(g, 52, crackMask * 0.65);
        b = lerpNum(b, 50, crackMask * 0.65);

        // Weathered cyan storm-lane shoulder markings
        const shoulderStrip = (u >= 0.036 && u <= 0.058) || (u >= 0.942 && u <= 0.964);
        const stripWear = smoothstep(0.28, 0.65, nMed * 0.65 + nFine * 0.35);
        if (shoulderStrip) {
          r = lerpNum(r, 42, 0.8 * stripWear);
          g = lerpNum(g, 212, 0.8 * stripWear);
          b = lerpNum(b, 234, 0.8 * stripWear);
        }

        // Weathered dashed center strip
        const centerDash = v % 0.25 < 0.135;
        if (centerDash && u >= 0.486 && u <= 0.514) {
          r = lerpNum(r, 178, 0.75 * stripWear);
          g = lerpNum(g, 238, 0.75 * stripWear);
          b = lerpNum(b, 246, 0.75 * stripWear);
        }

        const height =
          0.55 +
          patch * 0.14 +
          (nFine - 0.5) * 0.18 +
          brineMask * 0.12 -
          rutMask * 0.16 -
          crackMask * 0.32 -
          slab * 0.38;

        let rough = lerpNum(0.7, 0.88, patch) + (nFine - 0.5) * 0.08;
        rough = lerpNum(rough, 0.42, rutMask * 0.75);
        rough = lerpNum(rough, 0.3, brineMask * 0.65);
        rough = lerpNum(rough, 0.94, Math.max(crackMask, slab) * 0.8);

        const pIdx = y * w + x;
        heights[pIdx] = clamp01(height);
        roughs[pIdx] = clamp01(rough);

        const idx = pIdx * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return {
    map: finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy),
    normalMap: heightToNormalTexture(heights, w, h, 2.5, anisotropy),
    roughnessMap: writeGrayscaleRoughness(roughs, w, h, anisotropy)
  };
}

function buildSeabedSet(anisotropy: number): SurfaceMaps {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const heights = new Float32Array(w * h);
  const roughs = new Float32Array(w * h);

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const va = v * TWO_PI;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const ua = u * TWO_PI;

        const warp = Math.sin(va * 2 + Math.cos(ua * 2) * 1.1) * 0.75 + Math.cos(ua * 3 - va) * 0.45;
        const ripple = 0.5 + 0.5 * Math.sin(ua * 8 + va * 4 + warp * 2.4);
        const cross = 0.5 + 0.5 * Math.cos(va * 6 - ua * 2 + warp * 1.4);
        const crest = Math.pow(ripple * 0.72 + cross * 0.28, 1.35);
        const nFine = hash2Periodic(x, y, w, h, 307);
        const nMineral = valueNoisePeriodic(u, v, 24, 24, 313);

        let r = lerpNum(18, 72, crest) + (nFine - 0.5) * 14;
        let g = lerpNum(38, 86, crest) + (nFine - 0.5) * 14;
        let b = lerpNum(46, 80, crest) + (nFine - 0.5) * 12;

        // Mineral flecks and bleached coral salt veins along high ridges
        if (crest > 0.84) {
          const k = (crest - 0.84) / 0.16;
          r = lerpNum(r, 126, k * 0.5);
          g = lerpNum(g, 134, k * 0.5);
          b = lerpNum(b, 122, k * 0.5);
        }
        if (nFine > 0.975) {
          r += 22;
          g += 32;
          b += 28;
        }

        const height = crest * 0.74 + nMineral * 0.14 + nFine * 0.12;
        const rough = lerpNum(0.38, 0.82, crest) + (nFine - 0.5) * 0.08;

        const pIdx = y * w + x;
        heights[pIdx] = clamp01(height);
        roughs[pIdx] = clamp01(rough);

        const idx = pIdx * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return {
    map: finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy),
    normalMap: heightToNormalTexture(heights, w, h, 3.0, anisotropy),
    roughnessMap: writeGrayscaleRoughness(roughs, w, h, anisotropy)
  };
}

function buildOceanSet(anisotropy: number): SurfaceMaps {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const heights = new Float32Array(w * h);
  const roughs = new Float32Array(w * h);

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    for (let y = 0; y < h; y++) {
      const va = (y / h) * TWO_PI;
      for (let x = 0; x < w; x++) {
        const ua = (x / w) * TWO_PI;

        // Dual-frequency swell + high-frequency capillary ripples
        const w1 = Math.sin(ua * 3 + va * 2 + Math.cos(va * 3) * 0.8);
        const w2 = Math.cos(ua * 5 - va * 4 + Math.sin(ua * 2 + va) * 0.9);
        const w3 = Math.sin(ua * 8 + va * 7 - Math.cos(ua * 4) * 0.6);
        const w4 = Math.cos(ua * 14 - va * 11 + Math.sin(va * 6) * 0.45);
        const swell = 0.5 + 0.28 * w1 + 0.15 * w2 + 0.07 * w3;
        const capHeight = clamp01(0.5 + 0.24 * w1 + 0.14 * w2 + 0.08 * w3 + 0.04 * w4);

        // Sharp ridge highlights for cellular caustic/seafoam veins
        const ridgeA = 1 - Math.abs(Math.sin(ua * 4 + va * 3 + w1 * 1.1));
        const ridgeB = 1 - Math.abs(Math.cos(ua * 3 - va * 5 + w2 * 0.9));
        const foam = Math.pow(Math.max(0, ridgeA * ridgeB), 5.0);
        const bioLine = Math.pow(Math.max(0, 1 - Math.abs(w1 * 0.6 + w2 * 0.4)), 7.0);

        let r = lerpNum(6, 14, swell);
        let g = lerpNum(30, 74, swell);
        let b = lerpNum(50, 108, swell);

        const glow = Math.min(1, foam * 1.15 + bioLine * 0.65);
        r = lerpNum(r, 98, glow * 0.85);
        g = lerpNum(g, 232, glow * 0.96);
        b = lerpNum(b, 250, glow);

        // Roughness strictly in 0.08..0.22 (slick water 0.08..0.12, foam streaks up to 0.22)
        const rough = lerpNum(0.08 + swell * 0.04, 0.22, glow);

        const pIdx = y * w + x;
        heights[pIdx] = capHeight;
        roughs[pIdx] = clamp01(rough);

        const idx = pIdx * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return {
    map: finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy),
    normalMap: heightToNormalTexture(heights, w, h, 2.4, anisotropy),
    roughnessMap: writeGrayscaleRoughness(roughs, w, h, anisotropy)
  };
}

function buildConcreteSet(anisotropy: number): SurfaceMaps {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const heights = new Float32Array(w * h);
  const roughs = new Float32Array(w * h);

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const panelsX = 4;
    const panelsY = 4;

    for (let y = 0; y < h; y++) {
      const v = y / h;
      const py = (v * panelsY) % 1;
      const panelRow = Math.floor(v * panelsY);
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const px = (u * panelsX) % 1;
        const panelCol = Math.floor(u * panelsX);

        const nFine = hash2Periodic(x, y, w, h, 503);
        const nPore = valueNoisePeriodic(u, v, 32, 32, 509);
        const nStain = valueNoisePeriodic(u, v, 8, 2, 521);
        const panelTone = (hash2Periodic(panelCol, panelRow, panelsX, panelsY, 541) - 0.5) * 14;

        // Formwork chamfered panel seams
        const seamDist = Math.min(px, 1 - px, py, 1 - py);
        const seam = 1 - smoothstep(0.008, 0.026, seamDist);

        // Architectural tie-rod holes (2 holes horizontally per panel) + downward drip stain
        const holeDxA = Math.abs(px - 0.25);
        const holeDxB = Math.abs(px - 0.75);
        const holeDy = Math.abs(py - 0.5);
        const holeDist = Math.min(Math.hypot(holeDxA, holeDy), Math.hypot(holeDxB, holeDy));
        const tieHole = 1 - smoothstep(0.022, 0.042, holeDist);

        const dripX = Math.min(holeDxA, holeDxB);
        const underHole = py > 0.5 ? smoothstep(0.5, 0.56, py) * (1 - smoothstep(0.56, 0.98, py)) : 0;
        const tieDrip = underHole * (1 - smoothstep(0.015, 0.065, dripX)) * (0.65 + 0.35 * nStain);

        // Weathered vertical water staining below horizontal seams
        const seamDrip = (1 - smoothstep(0.02, 0.36, py)) * smoothstep(0.38, 0.85, nStain);

        // Porous concrete micro-pitting
        const pit = nFine < 0.06 ? (0.06 - nFine) * 8.0 : 0;

        let base = 112 + panelTone + (nPore - 0.5) * 22 + (nFine - 0.5) * 14 - pit * 18;
        let r = base + 3;
        let g = base + 2;
        let b = base - 2;

        // Water stain darkening & slight moss/mineral tint
        const stain = Math.min(1, seamDrip * 0.75 + tieDrip * 0.85);
        r = lerpNum(r, r * 0.62, stain);
        g = lerpNum(g, g * 0.65, stain);
        b = lerpNum(b, b * 0.6, stain);

        // Seam and tie-rod cavity AO
        const cavity = Math.max(seam, tieHole);
        r = lerpNum(r, 42, cavity * 0.82);
        g = lerpNum(g, 44, cavity * 0.82);
        b = lerpNum(b, 46, cavity * 0.82);

        const height = 0.72 + (nPore - 0.5) * 0.14 + (nFine - 0.5) * 0.08 - pit * 0.32 - seam * 0.45 - tieHole * 0.58;
        let rough = 0.82 + (nPore - 0.5) * 0.12 + pit * 0.08;
        rough = lerpNum(rough, 0.52, stain * 0.7);
        rough = lerpNum(rough, 0.92, cavity * 0.85);

        const pIdx = y * w + x;
        heights[pIdx] = clamp01(height);
        roughs[pIdx] = clamp01(rough);

        const idx = pIdx * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return {
    map: finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy),
    normalMap: heightToNormalTexture(heights, w, h, 2.8, anisotropy),
    roughnessMap: writeGrayscaleRoughness(roughs, w, h, anisotropy)
  };
}

function buildBuildingSet(anisotropy: number): SurfaceMaps {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const heights = new Float32Array(w * h);
  const roughs = new Float32Array(w * h);

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const cols = 16;
    const rows = 32;
    const cellW = w / cols; // 32
    const cellH = h / rows; // 16

    for (let y = 0; y < h; y++) {
      const rIdx = Math.floor(y / cellH);
      const localY = y - rIdx * cellH;
      const rowHash = hash2Periodic(rIdx, 7, rows, 64, 409);
      const isCrown = rIdx === 0 || rIdx === 1;
      const isMechanicalBand = rIdx === 15 || rIdx === 16;
      const warmBand = rowHash < 0.48;
      const rowLitChance = 0.35 + rowHash * 0.45;

      for (let x = 0; x < w; x++) {
        const cIdx = Math.floor(x / cellW);
        const localX = x - cIdx * cellW;
        const pIdx = y * w + x;
        const idx = pIdx * 4;

        const isPier = localX < 3 || localX >= cellW - 1;
        const isSpandrel = localY < 4 || localY >= cellH - 1;
        const nMicro = hash2Periodic(x, y, w, h, 709);

        if (isMechanicalBand) {
          // Louvered mechanical equipment floor
          const isWarningTick = cIdx % 4 === 0 && localX >= 8 && localX < 21 && localY >= 7 && localY < 9;
          if (isWarningTick) {
            d[idx] = 34;
            d[idx + 1] = 211;
            d[idx + 2] = 238;
            d[idx + 3] = 255;
            heights[pIdx] = 0.72;
            roughs[pIdx] = 0.25;
          } else {
            const louver = (y & 3) < 2 ? 1 : 0;
            d[idx] = louver ? 16 : 9;
            d[idx + 1] = louver ? 26 : 16;
            d[idx + 2] = louver ? 38 : 26;
            d[idx + 3] = 255;
            heights[pIdx] = isPier || isSpandrel ? 0.96 : louver ? 0.62 : 0.34;
            roughs[pIdx] = 0.78;
          }
          continue;
        }

        if (isCrown && localY >= 4 && !isPier) {
          // Luminous architectural crown ribbon
          if (rIdx === 0) {
            d[idx] = 34;
            d[idx + 1] = 211;
            d[idx + 2] = 238;
          } else {
            d[idx] = 245;
            d[idx + 1] = 158;
            d[idx + 2] = 11;
          }
          d[idx + 3] = 255;
          heights[pIdx] = 0.45;
          roughs[pIdx] = 0.14;
          continue;
        }

        if (isPier || isSpandrel) {
          // Matte concrete structural piers and spandrel mullions (roughness 0.84)
          const grain = (nMicro - 0.5) * 10;
          d[idx] = clampByte((isPier ? 14 : 16) + grain);
          d[idx + 1] = clampByte((isPier ? 24 : 27) + grain);
          d[idx + 2] = clampByte((isPier ? 38 : 42) + grain);
          d[idx + 3] = 255;
          heights[pIdx] = isPier && isSpandrel ? 1.0 : 0.92;
          roughs[pIdx] = 0.84;
          continue;
        }

        // Recessed mirror-glass window pane (roughness 0.06 reflecting HDRI)
        const cellHash = hash2Periodic(cIdx, rIdx, cols, rows, 733);
        const toneHash = hash2Periodic(cIdx, rIdx, cols, rows, 977);
        const bevel =
          localX === 3 || localX === cellW - 2 || localY === 4 || localY === cellH - 2;
        const innerMullion = Math.abs(localY - (4 + (cellH - 6) * 0.68)) < 1.0;

        // Subtle glass pane pillow/bow normal variation per pane
        const paneU = (localX - 3) / (cellW - 4) - 0.5;
        const paneV = (localY - 4) / (cellH - 5) - 0.5;
        const glassBow = (1 - 4 * (paneU * paneU + paneV * paneV)) * 0.04;
        heights[pIdx] = bevel ? 0.56 : innerMullion ? 0.32 : 0.2 + glassBow;
        roughs[pIdx] = innerMullion ? 0.62 : 0.06;

        let cr = 9;
        let cg = 19;
        let cb = 31;

        if (cellHash <= rowLitChance) {
          if (warmBand) {
            if (toneHash > 0.72) {
              cr = 253;
              cg = 230;
              cb = 138;
            } else if (toneHash > 0.32) {
              cr = 245;
              cg = 158;
              cb = 11;
            } else {
              cr = 251;
              cg = 146;
              cb = 60;
            }
          } else {
            if (toneHash > 0.72) {
              cr = 207;
              cg = 250;
              cb = 254;
            } else if (toneHash > 0.3) {
              cr = 34;
              cg = 211;
              cb = 238;
            } else {
              cr = 14;
              cg = 165;
              cb = 233;
            }
          }
          if (innerMullion) {
            cr *= 0.65;
            cg *= 0.65;
            cb *= 0.65;
          }
        } else if (cellHash > 0.88) {
          cr = 16;
          cg = 34;
          cb = 53;
        }

        d[idx] = clampByte(cr);
        d[idx + 1] = clampByte(cg);
        d[idx + 2] = clampByte(cb);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return {
    map: finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy),
    normalMap: heightToNormalTexture(heights, w, h, 3.2, anisotropy),
    roughnessMap: writeGrayscaleRoughness(roughs, w, h, anisotropy)
  };
}

function buildMetalSet(anisotropy: number): SurfaceMaps {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const heights = new Float32Array(w * h);
  const roughs = new Float32Array(w * h);

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const platesX = 2;
    const platesY = 4;

    for (let y = 0; y < h; y++) {
      const v = y / h;
      const py = (v * platesY) % 1;
      const plateRow = Math.floor(v * platesY);
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const px = (u * platesX) % 1;
        const plateCol = Math.floor(u * platesX);

        // Anisotropic brushed gunmetal grain (stretched horizontally)
        const brushA = valueNoisePeriodic(u, v, 8, 256, 809);
        const brushB = valueNoisePeriodic(u, v, 16, 512, 821);
        const brush = brushA * 0.65 + brushB * 0.35;
        const plateTint = (hash2Periodic(plateCol, plateRow, platesX, platesY, 827) - 0.5) * 14;

        // Recessed panel seam lines
        const edgeDistX = Math.min(px, 1 - px);
        const edgeDistY = Math.min(py, 1 - py);
        const edgeDist = Math.min(edgeDistX, edgeDistY * 0.5);
        const seam = 1 - smoothstep(0.005, 0.016, edgeDist);

        // Edge wear streaks right beside panel borders
        const wearNoise = valueNoisePeriodic(u, v, 14, 14, 839);
        const edgeWear =
          (1 - smoothstep(0.014, 0.055, edgeDist)) *
          smoothstep(0.008, 0.018, edgeDist) *
          smoothstep(0.35, 0.8, wearNoise);

        // Rivet rows along perimeter of each plate (6 rivets along X, 4 along Y)
        const rxPhase = (px * 6) % 1;
        const ryPhase = (py * 4) % 1;
        const nearHorizBorder = Math.abs(py - 0.08) < 0.045 || Math.abs(py - 0.92) < 0.045;
        const nearVertBorder = Math.abs(px - 0.045) < 0.03 || Math.abs(px - 0.955) < 0.03;

        let rivetMask = 0;
        let rivetHalo = 0;
        if (nearHorizBorder) {
          const targetPy = py < 0.5 ? 0.08 : 0.92;
          const distR = Math.hypot((rxPhase - 0.5) / 6, (py - targetPy) / 2);
          if (distR < 0.014) {
            rivetMask = Math.sqrt(Math.max(0, 1 - (distR / 0.014) * (distR / 0.014)));
          } else if (distR < 0.022) {
            rivetHalo = 1 - (distR - 0.014) / 0.008;
          }
        }
        if (nearVertBorder) {
          const targetPx = px < 0.5 ? 0.045 : 0.955;
          const distR = Math.hypot(px - targetPx, (ryPhase - 0.5) / 4);
          if (distR < 0.014) {
            rivetMask = Math.max(rivetMask, Math.sqrt(Math.max(0, 1 - (distR / 0.014) * (distR / 0.014))));
          } else if (distR < 0.022) {
            rivetHalo = Math.max(rivetHalo, 1 - (distR - 0.014) / 0.008);
          }
        }

        let r = 68 + plateTint + (brush - 0.5) * 26;
        let g = 78 + plateTint + (brush - 0.5) * 26;
        let b = 90 + plateTint + (brush - 0.5) * 28;

        // Scuffed bright steel on panel edges & rivet crowns
        r = lerpNum(r, 146, edgeWear * 0.72 + rivetMask * 0.45);
        g = lerpNum(g, 160, edgeWear * 0.72 + rivetMask * 0.45);
        b = lerpNum(b, 174, edgeWear * 0.72 + rivetMask * 0.45);

        // Dark AO in seams and around rivet bases
        const ao = Math.max(seam, rivetHalo * 0.5);
        r = lerpNum(r, 24, ao * 0.8);
        g = lerpNum(g, 28, ao * 0.8);
        b = lerpNum(b, 34, ao * 0.8);

        const height = 0.55 + (brush - 0.5) * 0.14 - seam * 0.48 + rivetMask * 0.38 - rivetHalo * 0.08;
        let rough = 0.34 + (1 - brush) * 0.12;
        rough = lerpNum(rough, 0.18, edgeWear * 0.88);
        rough = lerpNum(rough, 0.22, rivetMask * 0.7);
        rough = lerpNum(rough, 0.46, seam * 0.75);

        const pIdx = y * w + x;
        heights[pIdx] = clamp01(height);
        roughs[pIdx] = clamp01(rough);

        const idx = pIdx * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return {
    map: finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy),
    normalMap: heightToNormalTexture(heights, w, h, 2.6, anisotropy),
    roughnessMap: writeGrayscaleRoughness(roughs, w, h, anisotropy)
  };
}

function buildOrganicSet(anisotropy: number): SurfaceMaps {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const heights = new Float32Array(w * h);
  const roughs = new Float32Array(w * h);

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const cols = 8;
    const rows = 8;

    for (let y = 0; y < h; y++) {
      const v = y / h;
      for (let x = 0; x < w; x++) {
        const u = x / w;

        // Evaluate overlapping imbricated chitin scales across staggered lattice
        const gx = u * cols;
        const gy = v * rows;
        const baseIy = Math.floor(gy);
        const baseIx = Math.floor(gx);

        let bestHeight = 0;
        let bestEdge = 1;
        let bestKeel = 0;
        let bestTone = 0.5;

        for (let oy = -1; oy <= 1; oy++) {
          const cy = baseIy + oy;
          const rowShift = (cy & 1) !== 0 ? 0.5 : 0;
          for (let ox = -1; ox <= 1; ox++) {
            const cx = baseIx + ox;
            const centerX = cx + 0.5 + rowShift;
            const centerY = cy + 0.5;

            let dx = gx - centerX;
            if (dx > cols * 0.5) dx -= cols;
            if (dx < -cols * 0.5) dx += cols;
            let dy = gy - centerY;
            if (dy > rows * 0.5) dy -= rows;
            if (dy < -rows * 0.5) dy += rows;

            // Pointed diamond/hex scale silhouette
            const dist = Math.hypot(dx * 1.15, dy * 0.92);
            if (dist < 0.72) {
              const t = 1 - dist / 0.72;
              const overlapBias = (1 - dy * 0.28) * 0.14;
              const keel = Math.exp(-dx * dx * 28) * smoothstep(0, 0.55, t);
              const dome = Math.pow(t, 0.65) * 0.7 + keel * 0.24 + overlapBias;
              if (dome > bestHeight) {
                bestHeight = dome;
                bestEdge = smoothstep(0.0, 0.26, t);
                bestKeel = keel;
                bestTone = hash2Periodic(cx, cy, cols, rows, 907);
              }
            }
          }
        }

        const nMicro = valueNoisePeriodic(u, v, 32, 32, 919);
        const nFine = hash2Periodic(x, y, w, h, 929);

        // Wet abyssal chitin coloration with subtle cyan-teal ridge sheen
        let r = lerpNum(12, 30, bestEdge) + bestKeel * 18 + (bestTone - 0.5) * 10 + (nFine - 0.5) * 8;
        let g = lerpNum(24, 62, bestEdge) + bestKeel * 36 + (bestTone - 0.5) * 12 + (nFine - 0.5) * 10;
        let b = lerpNum(32, 74, bestEdge) + bestKeel * 44 + (bestTone - 0.5) * 14 + (nFine - 0.5) * 10;

        // Subtle organic amber-ochre pore mottling on scale flanks
        if (nMicro > 0.72 && bestEdge > 0.4) {
          const k = (nMicro - 0.72) / 0.28;
          r = lerpNum(r, 76, k * 0.35);
          g = lerpNum(g, 84, k * 0.35);
          b = lerpNum(b, 58, k * 0.35);
        }

        const height = bestHeight * 0.86 + nMicro * 0.1 + nFine * 0.04;
        // Wet glossy slime/chitin on ridges (0.16..0.34), duller crevices (0.56)
        const rough = lerpNum(0.58, 0.22 - bestKeel * 0.06, bestEdge) + (nMicro - 0.5) * 0.08;

        const pIdx = y * w + x;
        heights[pIdx] = clamp01(height);
        roughs[pIdx] = clamp01(rough);

        const idx = pIdx * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return {
    map: finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, anisotropy),
    normalMap: heightToNormalTexture(heights, w, h, 3.0, anisotropy),
    roughnessMap: writeGrayscaleRoughness(roughs, w, h, anisotropy)
  };
}

function buildContactShadowTexture(): THREE.CanvasTexture {
  const s = 256;
  const canvas = makeCanvas(s, s);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, s, s);
    const half = s * 0.5;
    const grad = ctx.createRadialGradient(half, half, 4, half, half, half * 0.94);
    grad.addColorStop(0.0, 'rgba(3, 8, 16, 0.78)');
    grad.addColorStop(0.35, 'rgba(4, 10, 20, 0.52)');
    grad.addColorStop(0.68, 'rgba(5, 12, 22, 0.16)');
    grad.addColorStop(1.0, 'rgba(5, 12, 22, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }

  return finalizeTexture(canvas, true, THREE.ClampToEdgeWrapping, THREE.ClampToEdgeWrapping, 1);
}

function buildGlowSpriteTexture(): THREE.CanvasTexture {
  const s = 256;
  const canvas = makeCanvas(s, s);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, s, s);
    const half = s * 0.5;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half * 0.96);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.14, 'rgba(235, 250, 255, 0.88)');
    grad.addColorStop(0.34, 'rgba(120, 232, 255, 0.42)');
    grad.addColorStop(0.68, 'rgba(34, 211, 238, 0.09)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    ctx.save();
    ctx.translate(half, half);
    const streakH = ctx.createLinearGradient(-half * 0.85, 0, half * 0.85, 0);
    streakH.addColorStop(0, 'rgba(255,255,255,0)');
    streakH.addColorStop(0.5, 'rgba(255,255,255,0.42)');
    streakH.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = streakH;
    ctx.fillRect(-half * 0.85, -3, half * 1.7, 6);

    const streakV = ctx.createLinearGradient(0, -half * 0.65, 0, half * 0.65);
    streakV.addColorStop(0, 'rgba(255,255,255,0)');
    streakV.addColorStop(0.5, 'rgba(255,255,255,0.34)');
    streakV.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = streakV;
    ctx.fillRect(-3, -half * 0.65, 6, half * 1.3);
    ctx.restore();
  }

  return finalizeTexture(canvas, true, THREE.ClampToEdgeWrapping, THREE.ClampToEdgeWrapping, 1);
}

function buildSkyViceTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0.0, '#070f24');
    skyGrad.addColorStop(0.18, '#0d1f3e');
    skyGrad.addColorStop(0.32, '#133b56');
    skyGrad.addColorStop(0.42, '#1f6473');
    skyGrad.addColorStop(0.48, '#e36f52');
    skyGrad.addColorStop(0.515, '#ffb15c');
    skyGrad.addColorStop(0.55, '#c95c48');
    skyGrad.addColorStop(0.62, '#1a384c');
    skyGrad.addColorStop(0.76, '#0c2233');
    skyGrad.addColorStop(1.0, '#05101b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 160; i++) {
      const sx = hash2Periodic(i, 3, 256, 32, 601) * w;
      const sy = hash2Periodic(i, 9, 256, 32, 607) * h * 0.34;
      const bright = 0.25 + hash2Periodic(i, 17, 256, 32, 613) * 0.65;
      const radius = hash2Periodic(i, 23, 256, 32, 619) > 0.85 ? 1.5 : 0.9;
      ctx.fillStyle = `rgba(220, 244, 255, ${bright.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, TWO_PI);
      ctx.fill();
    }

    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    const sunAngle = 0.85;
    for (let y = Math.floor(h * 0.22); y < Math.floor(h * 0.56); y++) {
      const v = y / h;
      const horizonBand = gaussianBand(v, 0.495, 0.048);
      const cloudBand = gaussianBand(v, 0.415, 0.078);
      for (let x = 0; x < w; x++) {
        const theta = (x / w) * TWO_PI;
        const dx = Math.cos(theta);
        const dz = Math.sin(theta);

        const sunAlign = Math.max(0, Math.cos(theta - sunAngle));
        const sunGlow = Math.pow(sunAlign, 8.0) * horizonBand;
        const sunCore = Math.pow(sunAlign, 84.0) * gaussianBand(v, 0.495, 0.018);

        const c1 = Math.sin(dx * 3.2 + dz * 2.1 + v * 26);
        const c2 = Math.cos(dx * 5.4 - dz * 4.7 + v * 48 + c1 * 0.9);
        const cloudMask = smoothstep(0.18, 0.9, c1 * 0.55 + c2 * 0.45) * cloudBand;

        const idx = (y * w + x) * 4;
        let r = d[idx] + sunGlow * 95 + sunCore * 130;
        let g = d[idx + 1] + sunGlow * 54 + sunCore * 110;
        let b = d[idx + 2] + sunGlow * 18 + sunCore * 60;

        if (cloudMask > 0.01) {
          const lit = 0.35 + 0.65 * Math.pow(sunAlign, 2.0);
          const cr = lerpNum(180, 255, lit);
          const cg = lerpNum(88, 178, lit);
          const cb = lerpNum(108, 128, lit);
          r = lerpNum(r, cr, cloudMask * 0.48);
          g = lerpNum(g, cg, cloudMask * 0.48);
          b = lerpNum(b, cb, cloudMask * 0.48);
        }

        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.ClampToEdgeWrapping, 2);
}

function buildSkyStormTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const stormGrad = ctx.createLinearGradient(0, 0, 0, h);
    stormGrad.addColorStop(0.0, '#050911');
    stormGrad.addColorStop(0.2, '#0c1623');
    stormGrad.addColorStop(0.36, '#143040');
    stormGrad.addColorStop(0.46, '#235669');
    stormGrad.addColorStop(0.51, '#4ca3b4');
    stormGrad.addColorStop(0.56, '#1b4757');
    stormGrad.addColorStop(0.68, '#0c202d');
    stormGrad.addColorStop(1.0, '#040a11');
    ctx.fillStyle = stormGrad;
    ctx.fillRect(0, 0, w, h);

    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    for (let y = 0; y < Math.floor(h * 0.6); y++) {
      const v = y / h;
      const bankEnv = smoothstep(0.04, 0.28, v) * smoothstep(0.58, 0.46, v);
      const mistEnv = gaussianBand(v, 0.508, 0.036);
      for (let x = 0; x < w; x++) {
        const theta = (x / w) * TWO_PI;
        const cx = Math.cos(theta);
        const cz = Math.sin(theta);

        const s1 = Math.sin(cx * 3.8 + cz * 2.9 + v * 20);
        const s2 = Math.cos(cx * 6.5 - cz * 5.2 + v * 34 + s1 * 1.2);
        const s3 = Math.sin(cx * 11.0 + cz * 9.0 - v * 16 + s2 * 0.7);
        const billow = smoothstep(-0.35, 0.85, s1 * 0.5 + s2 * 0.35 + s3 * 0.15) * bankEnv;

        const pocket = Math.pow(Math.max(0, s2 * s3), 3.0) * smoothstep(0.18, 0.42, v) * smoothstep(0.52, 0.38, v);
        const seaMist = (0.65 + 0.35 * Math.sin(cx * 4 - cz * 3)) * mistEnv;

        const idx = (y * w + x) * 4;
        const r = lerpNum(d[idx], 10, billow * 0.62) + pocket * 36 + seaMist * 24;
        const g = lerpNum(d[idx + 1], 18, billow * 0.62) + pocket * 112 + seaMist * 66;
        const b = lerpNum(d[idx + 2], 30, billow * 0.62) + pocket * 138 + seaMist * 78;

        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.ClampToEdgeWrapping, 2);
}

export function createProceduralTextures(anisotropy = 4): ProceduralTexturePack {
  const safeAniso = Math.max(1, anisotropy);
  const asphalt = buildAsphaltSet(safeAniso);
  const saltRoad = buildSaltRoadSet(safeAniso);
  const seabed = buildSeabedSet(safeAniso);
  const ocean = buildOceanSet(safeAniso);
  const concrete = buildConcreteSet(safeAniso);
  const building = buildBuildingSet(safeAniso);
  const metal = buildMetalSet(safeAniso);
  const organic = buildOrganicSet(safeAniso);

  const contactShadowMap = buildContactShadowTexture();
  const glowSpriteMap = buildGlowSpriteTexture();
  const skyViceMap = buildSkyViceTexture();
  const skyStormMap = buildSkyStormTexture();

  // Set pleasant initial UV repeats on environment floor planes across all maps
  seabed.map.repeat.set(92, 92);
  seabed.normalMap.repeat.set(92, 92);
  seabed.roughnessMap.repeat.set(92, 92);

  ocean.map.repeat.set(64, 64);
  ocean.normalMap.repeat.set(64, 64);
  ocean.roughnessMap.repeat.set(64, 64);

  const pack: ProceduralTexturePack = {
    asphaltMap: asphalt.map,
    asphaltNormalMap: asphalt.normalMap,
    asphaltRoughnessMap: asphalt.roughnessMap,

    saltRoadMap: saltRoad.map,
    saltRoadNormalMap: saltRoad.normalMap,
    saltRoadRoughnessMap: saltRoad.roughnessMap,

    seabedCoralMap: seabed.map,
    seabedNormalMap: seabed.normalMap,
    seabedRoughnessMap: seabed.roughnessMap,

    oceanWaterMap: ocean.map,
    oceanNormalMap: ocean.normalMap,
    oceanRoughnessMap: ocean.roughnessMap,

    concreteMap: concrete.map,
    concreteNormalMap: concrete.normalMap,
    concreteRoughnessMap: concrete.roughnessMap,

    buildingWindowMap: building.map,
    buildingNormalMap: building.normalMap,
    buildingRoughnessMap: building.roughnessMap,

    metalMap: metal.map,
    metalNormalMap: metal.normalMap,
    metalRoughnessMap: metal.roughnessMap,

    organicMap: organic.map,
    organicNormalMap: organic.normalMap,
    organicRoughnessMap: organic.roughnessMap,

    contactShadowMap,
    glowSpriteMap,
    skyViceMap,
    skyStormMap,

    dispose: () => {
      asphalt.map.dispose();
      asphalt.normalMap.dispose();
      asphalt.roughnessMap.dispose();

      saltRoad.map.dispose();
      saltRoad.normalMap.dispose();
      saltRoad.roughnessMap.dispose();

      seabed.map.dispose();
      seabed.normalMap.dispose();
      seabed.roughnessMap.dispose();

      ocean.map.dispose();
      ocean.normalMap.dispose();
      ocean.roughnessMap.dispose();

      concrete.map.dispose();
      concrete.normalMap.dispose();
      concrete.roughnessMap.dispose();

      building.map.dispose();
      building.normalMap.dispose();
      building.roughnessMap.dispose();

      metal.map.dispose();
      metal.normalMap.dispose();
      metal.roughnessMap.dispose();

      organic.map.dispose();
      organic.normalMap.dispose();
      organic.roughnessMap.dispose();

      contactShadowMap.dispose();
      glowSpriteMap.dispose();
      skyViceMap.dispose();
      skyStormMap.dispose();
    }
  };

  return pack;
}
