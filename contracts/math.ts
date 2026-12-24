export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Quat {
  x: number;
  y: number;
  z: number;
  w: number;
}

export function createVec3(x = 0, y = 0, z = 0): Vec3 {
  return { x, y, z };
}

export function createQuat(x = 0, y = 0, z = 0, w = 1): Quat {
  return { x, y, z, w };
}

export function vec3Set(out: Vec3, x: number, y: number, z: number): Vec3 {
  out.x = x;
  out.y = y;
  out.z = z;
  return out;
}

export function vec3Copy(out: Vec3, src: Readonly<Vec3>): Vec3 {
  out.x = src.x;
  out.y = src.y;
  out.z = src.z;
  return out;
}

export function vec3Add(out: Vec3, a: Readonly<Vec3>, b: Readonly<Vec3>): Vec3 {
  out.x = a.x + b.x;
  out.y = a.y + b.y;
  out.z = a.z + b.z;
  return out;
}

export function vec3Sub(out: Vec3, a: Readonly<Vec3>, b: Readonly<Vec3>): Vec3 {
  out.x = a.x - b.x;
  out.y = a.y - b.y;
  out.z = a.z - b.z;
  return out;
}

export function vec3Scale(out: Vec3, a: Readonly<Vec3>, s: number): Vec3 {
  out.x = a.x * s;
  out.y = a.y * s;
  out.z = a.z * s;
  return out;
}

export function vec3AddScaled(out: Vec3, a: Readonly<Vec3>, b: Readonly<Vec3>, s: number): Vec3 {
  out.x = a.x + b.x * s;
  out.y = a.y + b.y * s;
  out.z = a.z + b.z * s;
  return out;
}

export function vec3Dot(a: Readonly<Vec3>, b: Readonly<Vec3>): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function vec3Cross(out: Vec3, a: Readonly<Vec3>, b: Readonly<Vec3>): Vec3 {
  const ax = a.x;
  const ay = a.y;
  const az = a.z;
  const bx = b.x;
  const by = b.y;
  const bz = b.z;
  out.x = ay * bz - az * by;
  out.y = az * bx - ax * bz;
  out.z = ax * by - ay * bx;
  return out;
}

export function vec3LenSq(a: Readonly<Vec3>): number {
  return a.x * a.x + a.y * a.y + a.z * a.z;
}

export function vec3Len(a: Readonly<Vec3>): number {
  return Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
}

export function vec3NormalizeSafe(
  out: Vec3,
  a: Readonly<Vec3>,
  fallbackX = 0,
  fallbackY = 0,
  fallbackZ = 1
): Vec3 {
  const lenSq = a.x * a.x + a.y * a.y + a.z * a.z;
  if (!Number.isFinite(lenSq) || lenSq < 1e-10) {
    out.x = fallbackX;
    out.y = fallbackY;
    out.z = fallbackZ;
    return out;
  }
  const inv = 1 / Math.sqrt(lenSq);
  out.x = a.x * inv;
  out.y = a.y * inv;
  out.z = a.z * inv;
  return out;
}

export function vec3Lerp(out: Vec3, a: Readonly<Vec3>, b: Readonly<Vec3>, t: number): Vec3 {
  const k = clamp(t, 0, 1);
  out.x = a.x + (b.x - a.x) * k;
  out.y = a.y + (b.y - a.y) * k;
  out.z = a.z + (b.z - a.z) * k;
  return out;
}

export function vec3DistanceSq(a: Readonly<Vec3>, b: Readonly<Vec3>): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return dx * dx + dy * dy + dz * dz;
}

export function vec3Distance(a: Readonly<Vec3>, b: Readonly<Vec3>): number {
  return Math.sqrt(vec3DistanceSq(a, b));
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

export function wrapAngleRad(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function quatFromYawPitchRoll(out: Quat, yaw: number, pitch: number, roll: number): Quat {
  const hy = yaw * 0.5;
  const hp = clamp(pitch, -1.45, 1.45) * 0.5;
  const hr = roll * 0.5;

  const cy = Math.cos(hy);
  const sy = Math.sin(hy);
  const cp = Math.cos(hp);
  const sp = Math.sin(hp);
  const cr = Math.cos(hr);
  const sr = Math.sin(hr);

  // YXZ intrinsic order: yaw around Y, pitch around X, roll around Z
  out.x = cy * sp * cr + sy * cp * sr;
  out.y = sy * cp * cr - cy * sp * sr;
  out.z = cy * cp * sr - sy * sp * cr;
  out.w = cy * cp * cr + sy * sp * sr;

  const normSq = out.x * out.x + out.y * out.y + out.z * out.z + out.w * out.w;
  if (!Number.isFinite(normSq) || normSq < 1e-10) {
    out.x = 0;
    out.y = 0;
    out.z = 0;
    out.w = 1;
    return out;
  }
  const inv = 1 / Math.sqrt(normSq);
  out.x *= inv;
  out.y *= inv;
  out.z *= inv;
  out.w *= inv;
  return out;
}

export function quatSlerpSafe(
  out: Quat,
  a: Readonly<Quat>,
  b: Readonly<Quat>,
  t: number
): Quat {
  const k = clamp(t, 0, 1);
  let bx = b.x;
  let by = b.y;
  let bz = b.z;
  let bw = b.w;

  let cosHalf = a.x * bx + a.y * by + a.z * bz + a.w * bw;
  if (cosHalf < 0) {
    cosHalf = -cosHalf;
    bx = -bx;
    by = -by;
    bz = -bz;
    bw = -bw;
  }

  let wa: number;
  let wb: number;
  if (cosHalf > 0.9995) {
    wa = 1 - k;
    wb = k;
  } else {
    const halfTheta = Math.acos(clamp(cosHalf, -1, 1));
    const sinHalf = Math.sin(halfTheta);
    if (Math.abs(sinHalf) < 1e-6) {
      wa = 1 - k;
      wb = k;
    } else {
      wa = Math.sin((1 - k) * halfTheta) / sinHalf;
      wb = Math.sin(k * halfTheta) / sinHalf;
    }
  }

  out.x = a.x * wa + bx * wb;
  out.y = a.y * wa + by * wb;
  out.z = a.z * wa + bz * wb;
  out.w = a.w * wa + bw * wb;

  const lenSq = out.x * out.x + out.y * out.y + out.z * out.z + out.w * out.w;
  if (!Number.isFinite(lenSq) || lenSq < 1e-10) {
    out.x = 0;
    out.y = 0;
    out.z = 0;
    out.w = 1;
    return out;
  }
  const inv = 1 / Math.sqrt(lenSq);
  out.x *= inv;
  out.y *= inv;
  out.z *= inv;
  out.w *= inv;
  return out;
}

export interface XorShift32State {
  seed: number;
}

export function nextRand01(state: XorShift32State): number {
  let x = state.seed | 0;
  if (x === 0) x = 0x6d2b79f5;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  state.seed = x;
  return ((x >>> 0) & 0x0fffffff) / 0x10000000;
}

export function nextRandInt(state: XorShift32State, minInclusive: number, maxInclusive: number): number {
  const span = maxInclusive - minInclusive + 1;
  return minInclusive + Math.floor(nextRand01(state) * span);
}
