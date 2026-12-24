import {
  HIGHWAY_LOOP_LENGTH_M,
  type SplineSample,
  type Vec3,
  vec3Set
} from '../../contracts';

const TWO_PI = Math.PI * 2;
const BASE_RX = 620;
const BASE_RZ = 900;
const BASE_HARMONIC_X = 85;
const ROAD_HALF_WIDTH_M = 20;
const LUT_SEGMENTS = 1024;
const INV_LUT_SEGMENTS = 1 / LUT_SEGMENTS;
const LOCAL_SEARCH_HALF_WINDOW_M = 120;
const LOCAL_COARSE_STEP_M = 4;
const LOCAL_FINE_HALF_WINDOW_M = 4;
const LOCAL_FINE_STEP_M = 0.5;
const GLOBAL_COARSE_STEP_M = 37.5;
const MAX_TRACKING_DIST_SQ = 120 * 120;

const arcLengths = new Float64Array(LUT_SEGMENTS + 1);

function evalRawSpeed(theta: number): number {
  const dx = BASE_RX * Math.cos(theta) + BASE_HARMONIC_X * 2 * Math.cos(theta * 2);
  const dz = -BASE_RZ * Math.sin(theta);
  return Math.sqrt(dx * dx + dz * dz);
}

const curveScale: number = (() => {
  const subSteps = 4;
  const dTheta = TWO_PI / (LUT_SEGMENTS * subSteps);
  let accum = 0;
  arcLengths[0] = 0;
  for (let i = 0; i < LUT_SEGMENTS; i++) {
    const baseTheta = i * (TWO_PI * INV_LUT_SEGMENTS);
    for (let j = 0; j < subSteps; j++) {
      const midTheta = baseTheta + (j + 0.5) * dTheta;
      accum += evalRawSpeed(midTheta) * dTheta;
    }
    arcLengths[i + 1] = accum;
  }
  const scale = HIGHWAY_LOOP_LENGTH_M / accum;
  for (let i = 1; i <= LUT_SEGMENTS; i++) {
    arcLengths[i] *= scale;
  }
  arcLengths[LUT_SEGMENTS] = HIGHWAY_LOOP_LENGTH_M;
  return scale;
})();

const scaledRx = BASE_RX * curveScale;
const scaledRz = BASE_RZ * curveScale;
const scaledHarmonicX = BASE_HARMONIC_X * curveScale;

const scratchSample: SplineSample = {
  s: 0,
  pos: { x: 0, y: 0, z: 0 },
  tangent: { x: 0, y: 0, z: 1 },
  right: { x: 1, y: 0, z: 0 },
  yaw: 0,
  roadHalfWidthM: ROAD_HALF_WIDTH_M
};

export function createScratchSplineSample(): SplineSample {
  return {
    s: 0,
    pos: { x: 0, y: 0, z: 0 },
    tangent: { x: 0, y: 0, z: 1 },
    right: { x: 1, y: 0, z: 0 },
    yaw: 0,
    roadHalfWidthM: ROAD_HALF_WIDTH_M
  };
}

export function wrapSplineS(s: number): number {
  if (!Number.isFinite(s)) {
    return 0;
  }
  let wrapped = s % HIGHWAY_LOOP_LENGTH_M;
  if (wrapped < 0) {
    wrapped += HIGHWAY_LOOP_LENGTH_M;
  }
  if (wrapped >= HIGHWAY_LOOP_LENGTH_M) {
    wrapped -= HIGHWAY_LOOP_LENGTH_M;
  }
  return wrapped;
}

export function signedSplineDelta(fromS: number, toS: number): number {
  let d = (toS - fromS) % HIGHWAY_LOOP_LENGTH_M;
  if (d > HIGHWAY_LOOP_LENGTH_M * 0.5) {
    d -= HIGHWAY_LOOP_LENGTH_M;
  } else if (d < -HIGHWAY_LOOP_LENGTH_M * 0.5) {
    d += HIGHWAY_LOOP_LENGTH_M;
  }
  return d;
}

function arcLengthToTheta(s: number): number {
  let lo = 0;
  let hi = LUT_SEGMENTS;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >>> 1;
    if (arcLengths[mid] <= s) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  const s0 = arcLengths[lo];
  const s1 = arcLengths[hi];
  const span = s1 - s0;
  const frac = span > 1e-9 ? (s - s0) / span : 0;
  return (lo + frac) * (TWO_PI * INV_LUT_SEGMENTS);
}

/**
 * Samples the closed 4800m arc-length-parameterized highway loop into `out`.
 * Uses right-handed Y-up basis: forward=(sin(yaw),0,cos(yaw)), right=(cos(yaw),0,-sin(yaw)).
 */
export function sampleHighwaySpline(s: number, out: SplineSample): SplineSample {
  const wrapped = wrapSplineS(s);
  const theta = arcLengthToTheta(wrapped);
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  const sin2T = Math.sin(theta * 2);
  const cos2T = Math.cos(theta * 2);

  const px = scaledRx * sinT + scaledHarmonicX * sin2T;
  const pz = scaledRz * cosT;

  const dxdt = scaledRx * cosT + scaledHarmonicX * 2 * cos2T;
  const dzdt = -scaledRz * sinT;
  const lenSq = dxdt * dxdt + dzdt * dzdt;
  const invLen = lenSq > 1e-10 ? 1 / Math.sqrt(lenSq) : 1;
  const tx = lenSq > 1e-10 ? dxdt * invLen : 0;
  const tz = lenSq > 1e-10 ? dzdt * invLen : 1;
  const yaw = Math.atan2(tx, tz);

  out.s = wrapped;
  vec3Set(out.pos, px, 0, pz);
  vec3Set(out.tangent, tx, 0, tz);
  out.yaw = yaw;
  vec3Set(out.right, Math.cos(yaw), 0, -Math.sin(yaw));
  out.roadHalfWidthM = ROAD_HALF_WIDTH_M;
  return out;
}

function distSqXZ(pos: Readonly<Vec3>, sample: Readonly<SplineSample>): number {
  const dx = pos.x - sample.pos.x;
  const dz = pos.z - sample.pos.z;
  return dx * dx + dz * dz;
}

function refineAroundS(pos: Readonly<Vec3>, centerS: number, halfWindow: number, step: number): number {
  let bestS = wrapSplineS(centerS);
  sampleHighwaySpline(bestS, scratchSample);
  let bestDistSq = distSqXZ(pos, scratchSample);

  for (let offset = -halfWindow; offset <= halfWindow; offset += step) {
    const candidateS = wrapSplineS(centerS + offset);
    sampleHighwaySpline(candidateS, scratchSample);
    const dSq = distSqXZ(pos, scratchSample);
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestS = candidateS;
    }
  }
  return bestS;
}

/**
 * Updates `hintS` toward the closest spline position near `pos`.
 * Returns `hintS` unchanged if `pos` is more than 120m from the highway corridor
 * (preserving manually injected `splineS` values in isolated weather tests).
 */
export function findClosestSplineS(pos: Readonly<Vec3>, hintS: number): number {
  if (!Number.isFinite(pos.x) || !Number.isFinite(pos.z)) {
    return wrapSplineS(hintS);
  }
  const baseS = wrapSplineS(hintS);
  let bestS = refineAroundS(pos, baseS, LOCAL_SEARCH_HALF_WINDOW_M, LOCAL_COARSE_STEP_M);
  sampleHighwaySpline(bestS, scratchSample);
  let bestDistSq = distSqXZ(pos, scratchSample);

  if (bestDistSq > MAX_TRACKING_DIST_SQ) {
    let globalBestS = bestS;
    let globalBestDistSq = bestDistSq;
    for (let s = 0; s < HIGHWAY_LOOP_LENGTH_M; s += GLOBAL_COARSE_STEP_M) {
      sampleHighwaySpline(s, scratchSample);
      const dSq = distSqXZ(pos, scratchSample);
      if (dSq < globalBestDistSq) {
        globalBestDistSq = dSq;
        globalBestS = s;
      }
    }
    if (globalBestDistSq > MAX_TRACKING_DIST_SQ) {
      return baseS;
    }
    bestS = refineAroundS(pos, globalBestS, GLOBAL_COARSE_STEP_M, LOCAL_COARSE_STEP_M);
  }

  return refineAroundS(pos, bestS, LOCAL_FINE_HALF_WINDOW_M, LOCAL_FINE_STEP_M);
}
