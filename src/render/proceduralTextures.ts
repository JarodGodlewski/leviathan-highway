import * as THREE from 'three';

export interface ProceduralTexturePack {
  asphaltMap: THREE.CanvasTexture;
  asphaltRoughnessMap: THREE.CanvasTexture;
  saltRoadMap: THREE.CanvasTexture;
  seabedCoralMap: THREE.CanvasTexture;
  oceanWaterMap: THREE.CanvasTexture;
  buildingWindowMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  glowSpriteMap: THREE.CanvasTexture;
  skyViceMap: THREE.CanvasTexture;
  skyStormMap: THREE.CanvasTexture;
  dispose: () => void;
}

const TWO_PI = Math.PI * 2;

function hash2Periodic(ix: number, iy: number, periodX: number, periodY: number, seed: number): number {
  const x = ((ix % periodX) + periodX) % periodX;
  const y = ((iy % periodY) + periodY) % periodY;
  let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function clampByte(v: number): number {
  if (v <= 0) return 0;
  if (v >= 255) return 255;
  return v | 0;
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

function buildAsphaltPair(): { color: THREE.CanvasTexture; roughness: THREE.CanvasTexture } {
  const w = 512;
  const h = 512;
  const colCanvas = makeCanvas(w, h);
  const rghCanvas = makeCanvas(w, h);
  const colCtx = colCanvas.getContext('2d');
  const rghCtx = rghCanvas.getContext('2d');

  if (colCtx && rghCtx) {
    const colImg = colCtx.createImageData(w, h);
    const rghImg = rghCtx.createImageData(w, h);
    const cd = colImg.data;
    const rd = rghImg.data;

    for (let y = 0; y < h; y++) {
      const v = y / h;
      const va = v * TWO_PI;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const ua = u * TWO_PI;

        // Multi-scale aggregate noise (strictly periodic in X and Y)
        const nFine = hash2Periodic(x, y, w, h, 17);
        const nMed = hash2Periodic(x >> 1, y >> 1, w >> 1, h >> 1, 53);
        const nCoarse =
          0.5 +
          0.25 * Math.sin(ua * 3 + Math.cos(va * 2) * 1.1) +
          0.25 * Math.cos(va * 4 - Math.sin(ua * 2) * 0.9);
        const aggregate = nFine * 0.55 + nMed * 0.3 + nCoarse * 0.15;

        // Subtle twin tire wear tracks in 4 highway lanes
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

        // Edge grit buildup near concrete shoulders
        const edgeDirt =
          smoothstep(0.08, 0.0, u) + smoothstep(0.92, 1.0, u);

        // Slight periodic transverse expansion joint
        const joint = Math.abs(Math.sin(va * 1)) < 0.014 ? 1 : 0;

        let r = 24 + aggregate * 22 - clampedWear * 8 + edgeDirt * 16 - joint * 9;
        let g = 28 + aggregate * 24 - clampedWear * 9 + edgeDirt * 13 - joint * 9;
        let b = 36 + aggregate * 28 - clampedWear * 10 + edgeDirt * 8 - joint * 10;

        // Subtle cool specular grit flecks
        if (nFine > 0.965) {
          r += 24;
          g += 26;
          b += 30;
        }

        // Roughness: tire tracks are noticeably smoother for coastal sunset/neon glint
        let rough = 212 + (aggregate - 0.5) * 38 - clampedWear * 72 + edgeDirt * 24 + joint * 14;

        // Paint markings: outer yellow/amber solid shoulder stripes
        const inLeftShoulder = u >= 0.032 && u <= 0.056;
        const inRightShoulder = u >= 0.944 && u <= 0.968;
        if (inLeftShoulder || inRightShoulder) {
          const wearMask = 0.85 + 0.15 * nMed;
          r = lerpNum(r, 245, 0.92 * wearMask);
          g = lerpNum(g, 162, 0.92 * wearMask);
          b = lerpNum(b, 20, 0.92 * wearMask);
          rough = lerpNum(rough, 148, 0.85);
        }

        // Rumble strips outside shoulders
        const inRumble = (u >= 0.006 && u <= 0.022) || (u >= 0.978 && u <= 0.994);
        if (inRumble && ((y >> 4) & 1) === 0) {
          r = lerpNum(r, 215, 0.72);
          g = lerpNum(g, 130, 0.72);
          b = lerpNum(b, 24, 0.72);
          rough = lerpNum(rough, 196, 0.7);
        }

        // Inner lane dashed slate-white dividers
        const dashInner = v % 0.5 < 0.24;
        if (dashInner && ((u >= 0.273 && u <= 0.283) || (u >= 0.717 && u <= 0.727))) {
          r = lerpNum(r, 198, 0.78);
          g = lerpNum(g, 214, 0.78);
          b = lerpNum(b, 224, 0.78);
          rough = lerpNum(rough, 152, 0.8);
        }

        // Crisp double dashed white-cyan center divider
        const dashCenter = v % 0.25 < 0.145;
        const inCenterCore = u >= 0.493 && u <= 0.507;
        const inCenterRail = (u >= 0.482 && u <= 0.488) || (u >= 0.512 && u <= 0.518);
        if (dashCenter && inCenterCore) {
          r = lerpNum(r, 232, 0.96);
          g = lerpNum(g, 250, 0.96);
          b = lerpNum(b, 255, 0.96);
          rough = lerpNum(rough, 126, 0.9);
        } else if (dashCenter && inCenterRail) {
          r = lerpNum(r, 34, 0.92);
          g = lerpNum(g, 211, 0.92);
          b = lerpNum(b, 238, 0.92);
          rough = lerpNum(rough, 132, 0.88);
        }

        const idx = (y * w + x) * 4;
        cd[idx] = clampByte(r);
        cd[idx + 1] = clampByte(g);
        cd[idx + 2] = clampByte(b);
        cd[idx + 3] = 255;

        const rv = clampByte(rough);
        rd[idx] = rv;
        rd[idx + 1] = rv;
        rd[idx + 2] = rv;
        rd[idx + 3] = 255;
      }
    }
    colCtx.putImageData(colImg, 0, 0);
    rghCtx.putImageData(rghImg, 0, 0);
  }

  return {
    color: finalizeTexture(colCanvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, 4),
    roughness: finalizeTexture(rghCanvas, false, THREE.RepeatWrapping, THREE.RepeatWrapping, 4)
  };
}

function buildSaltRoadTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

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
        const nMed = hash2Periodic(x >> 2, y >> 2, w >> 2, h >> 2, 211);
        const crustWave =
          0.5 +
          0.26 * Math.sin(ua * 2 + Math.sin(va * 3) * 0.9) +
          0.24 * Math.cos(va * 2 - Math.cos(ua * 3) * 0.8);
        const patch = smoothstep(0.32, 0.78, crustWave * 0.7 + nMed * 0.3);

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

        // Turquoise brine weathering creeping in from viaduct edges
        const edgeBand = Math.max(smoothstep(0.18, 0.0, u), smoothstep(0.82, 1.0, u));
        const brineMask = edgeBand * smoothstep(0.25, 0.85, crustWave * 0.6 + nMed * 0.4);
        r = lerpNum(r, 34, brineMask * 0.72);
        g = lerpNum(g, 134, brineMask * 0.72);
        b = lerpNum(b, 142, brineMask * 0.72);

        // Concrete expansion slab joints (periodic in Y)
        const slab = Math.abs(Math.sin(va * 2)) < 0.018 ? 1 : 0;
        if (slab) {
          r *= 0.68;
          g *= 0.68;
          b *= 0.66;
        }

        // Weathered cyan storm-lane shoulder markings
        const shoulderStrip =
          (u >= 0.036 && u <= 0.058) || (u >= 0.942 && u <= 0.964);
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

        const idx = (y * w + x) * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, 4);
}

function buildSeabedCoralTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    for (let y = 0; y < h; y++) {
      const va = (y / h) * TWO_PI;
      for (let x = 0; x < w; x++) {
        const ua = (x / w) * TWO_PI;

        const warp = Math.sin(va * 2 + Math.cos(ua * 2) * 1.1) * 0.75 + Math.cos(ua * 3 - va) * 0.45;
        const ripple = 0.5 + 0.5 * Math.sin(ua * 8 + va * 4 + warp * 2.4);
        const cross = 0.5 + 0.5 * Math.cos(va * 6 - ua * 2 + warp * 1.4);
        const crest = Math.pow(ripple * 0.72 + cross * 0.28, 1.35);
        const nFine = hash2Periodic(x, y, w, h, 307);

        let r = lerpNum(18, 72, crest) + (nFine - 0.5) * 14;
        let g = lerpNum(38, 86, crest) + (nFine - 0.5) * 14;
        let b = lerpNum(46, 80, crest) + (nFine - 0.5) * 12;

        // Occasional bleached coral salt veins along high ridges
        if (crest > 0.84) {
          const k = (crest - 0.84) / 0.16;
          r = lerpNum(r, 126, k * 0.5);
          g = lerpNum(g, 134, k * 0.5);
          b = lerpNum(b, 122, k * 0.5);
        }

        const idx = (y * w + x) * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, 4);
}

function buildOceanWaterTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    for (let y = 0; y < h; y++) {
      const va = (y / h) * TWO_PI;
      for (let x = 0; x < w; x++) {
        const ua = (x / w) * TWO_PI;

        const w1 = Math.sin(ua * 3 + va * 2 + Math.cos(va * 3) * 0.8);
        const w2 = Math.cos(ua * 5 - va * 4 + Math.sin(ua * 2 + va) * 0.9);
        const w3 = Math.sin(ua * 8 + va * 7 - Math.cos(ua * 4) * 0.6);
        const swell = 0.5 + 0.28 * w1 + 0.15 * w2 + 0.07 * w3;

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

        const idx = (y * w + x) * 4;
        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, 4);
}

function buildBuildingWindowTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep anodized glass curtain-wall base
    ctx.fillStyle = '#070f19';
    ctx.fillRect(0, 0, w, h);

    const cols = 16;
    const rows = 32;
    const cellW = w / cols;
    const cellH = h / rows;

    for (let r = 0; r < rows; r++) {
      // Spandrel horizontal divider slab
      ctx.fillStyle = '#0e1928';
      ctx.fillRect(0, r * cellH, w, 4);

      // Select floor illumination band style (cool cyan offices vs warm amber suites)
      const rowHash = hash2Periodic(r, 7, rows, 64, 409);
      const isCrown = r === 0 || r === 1;
      const isMechanicalBand = r === 15 || r === 16;

      if (isMechanicalBand) {
        ctx.fillStyle = '#0b1420';
        ctx.fillRect(0, r * cellH, w, cellH);
        // Subtle twin warning accent ticks
        for (let c = 0; c < cols; c += 4) {
          ctx.fillStyle = '#22d3ee';
          ctx.fillRect(c * cellW + 8, r * cellH + cellH * 0.45, cellW * 0.4, 2);
        }
        continue;
      }

      if (isCrown) {
        const crownCol = r === 0 ? '#22d3ee' : '#f59e0b';
        ctx.fillStyle = crownCol;
        ctx.fillRect(0, r * cellH + 4, w, cellH - 6);
        continue;
      }

      const warmBand = rowHash < 0.48;
      const rowLitChance = 0.35 + rowHash * 0.45;

      for (let c = 0; c < cols; c++) {
        const cellHash = hash2Periodic(c, r, cols, rows, 733);
        const wx = c * cellW + 4;
        const wy = r * cellH + 5;
        const ww = cellW - 8;
        const wh = cellH - 7;

        if (cellHash > rowLitChance) {
          // Dark tinted glass pane with tiny sky hint
          ctx.fillStyle = cellHash > 0.88 ? '#102235' : '#09131f';
          ctx.fillRect(wx, wy, ww, wh);
          continue;
        }

        const toneHash = hash2Periodic(c, r, cols, rows, 977);
        let fill: string;
        if (warmBand) {
          fill = toneHash > 0.72 ? '#fde68a' : toneHash > 0.32 ? '#f59e0b' : '#fb923c';
        } else {
          fill = toneHash > 0.72 ? '#cffafe' : toneHash > 0.3 ? '#22d3ee' : '#0ea5e9';
        }

        ctx.fillStyle = fill;
        ctx.fillRect(wx, wy, ww, wh);

        // Internal mullion silhouette line for crisp architectural depth
        ctx.fillStyle = 'rgba(7, 15, 25, 0.35)';
        ctx.fillRect(wx, wy + wh * 0.68, ww, 2);
      }
    }

    // Crisp vertical structural piers
    ctx.fillStyle = '#0c1624';
    for (let c = 0; c < cols; c++) {
      ctx.fillRect(c * cellW, 0, 3, h);
    }
  }

  return finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.RepeatWrapping, 4);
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

    // Subtle additive flare streaks for beacon sparkle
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
    // Base sunset vertical gradient: deep indigo zenith -> teal coastal mid-band -> warm Vice coral-amber horizon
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

    // Subtle twilight stars in upper hemisphere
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

    // Layered seamless coral-amber sunset cirrus cloud ribbons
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

        // Solar bloom wrapping smoothly across azimuth
        const sunAlign = Math.max(0, Math.cos(theta - sunAngle));
        const sunGlow = Math.pow(sunAlign, 8.0) * horizonBand;
        const sunCore = Math.pow(sunAlign, 84.0) * gaussianBand(v, 0.495, 0.018);

        // Seamless horizontal cloud wave evaluated on unit circle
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
    // Rift-Hurricane storm sky: charcoal-navy ceiling -> bruised cyan-slate mid -> electric sea-mist horizon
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

        // Internal electric cyan lightning pockets buried inside thunderheads
        const pocket = Math.pow(Math.max(0, s2 * s3), 3.0) * smoothstep(0.18, 0.42, v) * smoothstep(0.52, 0.38, v);
        const seaMist = (0.65 + 0.35 * Math.sin(cx * 4 - cz * 3)) * mistEnv;

        const idx = (y * w + x) * 4;
        let r = lerpNum(d[idx], 10, billow * 0.62) + pocket * 36 + seaMist * 24;
        let g = lerpNum(d[idx + 1], 18, billow * 0.62) + pocket * 112 + seaMist * 66;
        let b = lerpNum(d[idx + 2], 30, billow * 0.62) + pocket * 138 + seaMist * 78;

        d[idx] = clampByte(r);
        d[idx + 1] = clampByte(g);
        d[idx + 2] = clampByte(b);
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  return finalizeTexture(canvas, true, THREE.RepeatWrapping, THREE.ClampToEdgeWrapping, 2);
}

export function createProceduralTextures(): ProceduralTexturePack {
  const asphalt = buildAsphaltPair();
  const saltRoadMap = buildSaltRoadTexture();
  const seabedCoralMap = buildSeabedCoralTexture();
  const oceanWaterMap = buildOceanWaterTexture();
  const buildingWindowMap = buildBuildingWindowTexture();
  const contactShadowMap = buildContactShadowTexture();
  const glowSpriteMap = buildGlowSpriteTexture();
  const skyViceMap = buildSkyViceTexture();
  const skyStormMap = buildSkyStormTexture();

  // Set pleasant initial UV repeats on environment floor planes
  seabedCoralMap.repeat.set(92, 92);
  oceanWaterMap.repeat.set(64, 64);

  const pack: ProceduralTexturePack = {
    asphaltMap: asphalt.color,
    asphaltRoughnessMap: asphalt.roughness,
    saltRoadMap,
    seabedCoralMap,
    oceanWaterMap,
    buildingWindowMap,
    contactShadowMap,
    glowSpriteMap,
    skyViceMap,
    skyStormMap,
    dispose: () => {
      asphalt.color.dispose();
      asphalt.roughness.dispose();
      saltRoadMap.dispose();
      seabedCoralMap.dispose();
      oceanWaterMap.dispose();
      buildingWindowMap.dispose();
      contactShadowMap.dispose();
      glowSpriteMap.dispose();
      skyViceMap.dispose();
      skyStormMap.dispose();
    }
  };

  return pack;
}
