import { clamp, vec3Len } from '../../contracts/math';
import type { FuryRigState, WheelState, WorldState } from '../../contracts/state';

export const WHEEL_HALF_TRACK_M = 1.05;
export const WHEEL_BASE_HALF_M = 1.55;
export const WHEEL_RADIUS_M = 0.42;
export const RIG_YAW_INERTIA = 3600;
export const GRAVITY_MPS2 = 9.81;
export const MPS_TO_MPH = 2.236936;
export const MAX_ANGULAR_VEL_Y = 4.2;
export const MAX_WHEEL_COMPRESSION_M = 0.55;
export const MAX_WIND_FORCE_N = 6500;
export const NITRO_REGEN_PER_SEC = 6.0;
export const MAX_NITRO_FUEL = 100.0;

export interface DriveControls {
  throttle: number;
  brake: number;
  steer: number;
  handbrake: boolean;
  nitro: boolean;
}

function createWheel(x: number, y: number, z: number): WheelState {
  return {
    localOffset: { x, y, z },
    compression: 0,
    compressionVel: 0,
    suspForceN: 0,
    slipAngleRad: 0,
    lateralForceN: 0,
    spinAngleRad: 0,
    grounded: true
  };
}

export function createInitialRigState(): FuryRigState {
  return {
    pos: { x: 0, y: 0.62, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    forward: { x: 0, y: 0, z: 1 },
    right: { x: 1, y: 0, z: 0 },
    up: { x: 0, y: 1, z: 0 },
    yaw: 0,
    angularVelY: 0,
    pitch: 0,
    roll: 0,
    speedMps: 0,
    speedMph: 0,
    steerAngleRad: 0,
    rideMode: 'ASPHALT',
    currentRideHeightM: 0.62,
    nitroFuel: MAX_NITRO_FUEL,
    nitroActive: false,
    chassisHp: 200,
    maxChassisHp: 200,
    wheels: [
      createWheel(-WHEEL_HALF_TRACK_M, 0, WHEEL_BASE_HALF_M),
      createWheel(WHEEL_HALF_TRACK_M, 0, WHEEL_BASE_HALF_M),
      createWheel(-WHEEL_HALF_TRACK_M, 0, -WHEEL_BASE_HALF_M),
      createWheel(WHEEL_HALF_TRACK_M, 0, -WHEEL_BASE_HALF_M)
    ],
    mountedTrophy: 'NONE',
    thermiteOilActive: false,
    aiOverwatchActive: false,
    overwatchCooldownSec: 0,
    overwatchFlashTimerSec: 0,
    drifting: false,
    lateralSlipPeak: 0,
    splineS: 0
  };
}

// Right-handed Y-up basis: up x forward = right.
export function updateRigBasis(rig: FuryRigState): void {
  const sinY = Math.sin(rig.yaw);
  const cosY = Math.cos(rig.yaw);
  rig.forward.x = sinY;
  rig.forward.y = 0;
  rig.forward.z = cosY;
  rig.right.x = cosY;
  rig.right.y = 0;
  rig.right.z = -sinY;
  rig.up.x = 0;
  rig.up.y = 1;
  rig.up.z = 0;
}

function computeRoadUndulationY(wx: number, wz: number, isCoral: boolean): number {
  const amp = isCoral ? 0.045 : 0.015;
  return amp * Math.sin(wx * 0.22 + wz * 0.17) + amp * 0.6 * Math.cos(wz * 0.41 - wx * 0.13);
}

function evalPacejkaForce(
  mu: number,
  fz: number,
  b: number,
  c: number,
  d: number,
  alpha: number
): number {
  const clampedAlpha = clamp(alpha, -1.5, 1.5);
  const sinArg = clamp(c * Math.atan(b * clampedAlpha), -2.65, 2.65);
  return mu * fz * d * Math.sin(sinArg);
}

export function stepVehiclePhysics(world: WorldState, dt: number, drive: DriveControls): void {
  const rig = world.rig;
  const tuning = world.tuning;
  const mass = Math.max(tuning.rigMassKg, 400);
  const totalWeightN = mass * GRAVITY_MPS2;

  updateRigBasis(rig);

  // Project horizontal velocity into rig local basis.
  const vLong = rig.vel.x * rig.forward.x + rig.vel.z * rig.forward.z;
  const vLat = rig.vel.x * rig.right.x + rig.vel.z * rig.right.z;
  const horizSpeed = Math.sqrt(vLong * vLong + vLat * vLat);

  // Smooth front wheel steering toward commanded angle.
  const steerCmd = clamp(drive.steer, -1, 1);
  const targetSteer = steerCmd * tuning.maxSteerRad;
  const steerBlend = 1 - Math.exp(-12 * dt);
  rig.steerAngleRad = clamp(
    rig.steerAngleRad + (targetSteer - rig.steerAngleRad) * steerBlend,
    -tuning.maxSteerRad,
    tuning.maxSteerRad
  );

  // Ride mode grip modifier: Coral Dune gains grip on Salt Trench, mild penalty on asphalt.
  const isCoral = rig.rideMode === 'CORAL_DUNE';
  const onSaltTrench = world.weather.biome === 'SALT_TRENCH';
  let modeGripMult = 1.0;
  if (isCoral) {
    modeGripMult = onSaltTrench ? 1.12 : 0.9;
  } else if (onSaltTrench) {
    modeGripMult = 0.9;
  }

  const baseMu = Math.max(0.05, tuning.tireLateralGrip * world.weather.lateralGripMult * modeGripMult);
  const muFront = baseMu;
  const muRear = baseMu * (drive.handbrake ? tuning.driftRearGripMult : 1.0);

  // Longitudinal engine, brake, handbrake, nitro, and aero drag forces.
  const throttle = clamp(drive.throttle, 0, 1);
  const brake = clamp(drive.brake, 0, 1);

  let fLongDrive = throttle * tuning.engineForceN;
  if (brake > 0) {
    if (vLong > 0.5) {
      fLongDrive -= brake * tuning.engineForceN * 1.35;
    } else {
      fLongDrive -= brake * tuning.engineForceN * 0.55;
    }
  }

  if (drive.handbrake) {
    const hbDrag = clamp(vLong * 1800, -9000, 9000);
    fLongDrive -= hbDrag;
  }

  if (drive.nitro && rig.nitroFuel > 0) {
    rig.nitroActive = true;
    fLongDrive += tuning.nitroImpulseN;
    rig.nitroFuel = Math.max(0, rig.nitroFuel - tuning.nitroDrainPerSec * dt);
  } else {
    rig.nitroActive = false;
    if (!rig.drifting) {
      rig.nitroFuel = Math.min(MAX_NITRO_FUEL, rig.nitroFuel + NITRO_REGEN_PER_SEC * dt);
    }
  }

  const fAero = -1.6 * vLong * Math.abs(vLong);
  const fRollVisc = -260 * vLong;
  const fRollCoulomb = -clamp(vLong * 600, -350, 350);
  const fLongBase = fLongDrive + fAero + fRollVisc + fRollCoulomb;

  // Dynamic longitudinal weight transfer from acceleration estimate.
  const approxAccelLong = clamp(fLongBase / mass, -18, 18);
  const weightTransferN = clamp((approxAccelLong / GRAVITY_MPS2) * totalWeightN * 0.16, -totalWeightN * 0.22, totalWeightN * 0.22);
  const fzFront = clamp(totalWeightN * 0.5 - weightTransferN, totalWeightN * 0.25, totalWeightN * 0.75);
  const fzRear = clamp(totalWeightN * 0.5 + weightTransferN, totalWeightN * 0.25, totalWeightN * 0.75);

  // Front and rear axle lateral velocities.
  const vLatF = vLat + rig.angularVelY * WHEEL_BASE_HALF_M;
  const vLatR = vLat - rig.angularVelY * WHEEL_BASE_HALF_M;

  // Transform front axle velocity into steered wheel frame for forward & reverse stability.
  const cosSteer = Math.cos(rig.steerAngleRad);
  const sinSteer = Math.sin(rig.steerAngleRad);
  const vWheelLongF = vLong * cosSteer + vLatF * sinSteer;
  const vWheelLatF = -vLong * sinSteer + vLatF * cosSteer;

  const alphaF = -Math.atan2(vWheelLatF, Math.max(Math.abs(vWheelLongF), 1.0));
  const alphaR = -Math.atan2(vLatR, Math.max(Math.abs(vLong), 1.0));

  const speedFade = clamp(horizSpeed / 2.0, 0, 1);

  let fyFrontWheel = evalPacejkaForce(muFront, fzFront, tuning.pacejkaB, tuning.pacejkaC, tuning.pacejkaD, alphaF) * speedFade;
  let fyRear = evalPacejkaForce(muRear, fzRear, tuning.pacejkaB, tuning.pacejkaC, tuning.pacejkaD, alphaR) * speedFade;

  // Prevent high-grip Pacejka impulses from overshooting slip velocity past zero at low speed.
  const invDt = 1 / Math.max(dt, 1e-4);
  const maxFrontRestore = Math.abs(vWheelLatF) * (mass * 0.5) * invDt * 0.85;
  const maxRearRestore = Math.abs(vLatR) * (mass * 0.5) * invDt * 0.85;
  if (Math.abs(vWheelLatF) < 2.5 && Math.abs(fyFrontWheel) > maxFrontRestore) {
    fyFrontWheel = fyFrontWheel >= 0 ? maxFrontRestore : -maxFrontRestore;
  }
  if (Math.abs(vLatR) < 2.5 && Math.abs(fyRear) > maxRearRestore) {
    fyRear = fyRear >= 0 ? maxRearRestore : -maxRearRestore;
  }

  const fyFrontRight = fyFrontWheel * cosSteer;
  const fFrontInducedLong = -fyFrontWheel * sinSteer * 0.25;

  const fLongTotal = fLongBase + fFrontInducedLong;
  const fLatTotal = fyFrontRight + fyRear;

  // Hurricane crosswind force in world XZ.
  const windFx = clamp(world.weather.windVec.x * 110, -MAX_WIND_FORCE_N, MAX_WIND_FORCE_N);
  const windFz = clamp(world.weather.windVec.z * 110, -MAX_WIND_FORCE_N, MAX_WIND_FORCE_N);

  const worldFx = rig.forward.x * fLongTotal + rig.right.x * fLatTotal + windFx;
  const worldFz = rig.forward.z * fLongTotal + rig.right.z * fLatTotal + windFz;

  const axWorld = worldFx / mass;
  const azWorld = worldFz / mass;

  rig.vel.x += axWorld * dt;
  rig.vel.z += azWorld * dt;

  // Mild static lateral damping when nearly parked.
  if (horizSpeed < 0.8 && throttle < 0.05 && brake < 0.05) {
    const damp = Math.exp(-6 * dt);
    rig.vel.x *= damp;
    rig.vel.z *= damp;
  }

  // Yaw torque: right-handed Y-up tau.y = r.z * F.x - r.x * F.z -> L_f * FyF - L_r * FyR.
  const tauTire = WHEEL_BASE_HALF_M * fyFrontRight - WHEEL_BASE_HALF_M * fyRear;
  const tauDamp = -rig.angularVelY * tuning.yawDampingTorque;
  rig.angularVelY = clamp(
    rig.angularVelY + ((tauTire + tauDamp) / RIG_YAW_INERTIA) * dt,
    -MAX_ANGULAR_VEL_Y,
    MAX_ANGULAR_VEL_Y
  );

  // Integrate yaw and horizontal position.
  let nextYaw = rig.yaw + rig.angularVelY * dt;
  while (nextYaw > Math.PI) nextYaw -= Math.PI * 2;
  while (nextYaw < -Math.PI) nextYaw += Math.PI * 2;
  rig.yaw = Number.isFinite(nextYaw) ? nextYaw : 0;

  rig.pos.x += rig.vel.x * dt;
  rig.pos.z += rig.vel.z * dt;

  updateRigBasis(rig);

  // Pitch and roll visual lean driven by local longitudinal & lateral acceleration.
  const accelLongLocal = axWorld * rig.forward.x + azWorld * rig.forward.z;
  const accelLatLocal = axWorld * rig.right.x + azWorld * rig.right.z;
  const rollScale = isCoral ? 0.0085 : 0.0055;
  const pitchScale = isCoral ? 0.0055 : 0.0038;
  // Positive pitch tilts nose down (braking dive); positive roll lifts right side (right cornering).
  const targetPitch = clamp(-accelLongLocal * pitchScale, -0.09, 0.09);
  const targetRoll = clamp(accelLatLocal * rollScale + rig.angularVelY * vLong * 0.0022, -0.14, 0.14);
  const bodyLeanBlend = 1 - Math.exp(-8 * dt);
  rig.pitch += (targetPitch - rig.pitch) * bodyLeanBlend;
  rig.roll += (targetRoll - rig.roll) * bodyLeanBlend;

  // 4-wheel spring-damper suspension height solver.
  const targetHeight = isCoral ? tuning.rideHeightCoralM : tuning.rideHeightAsphaltM;
  const kSusp = isCoral ? tuning.suspStiffnessCoral : tuning.suspStiffnessAsphalt;
  const cSusp = isCoral ? tuning.suspDampingCoral : tuning.suspDampingAsphalt;
  const staticComp = (mass * 0.25 * GRAVITY_MPS2) / Math.max(kSusp, 1000);
  const sinPitch = Math.sin(rig.pitch);
  const sinRoll = Math.sin(rig.roll);

  let totalSuspForceN = 0;
  for (let i = 0; i < 4; i++) {
    const wheel = rig.wheels[i];
    const lx = wheel.localOffset.x;
    const lz = wheel.localOffset.z;
    const wx = rig.pos.x + rig.right.x * lx + rig.forward.x * lz;
    const wz = rig.pos.z + rig.right.z * lx + rig.forward.z * lz;
    const groundY = computeRoadUndulationY(wx, wz, isCoral);
    const cornerHeightOffset = lx * sinRoll - lz * sinPitch;
    const cornerWorldY = rig.currentRideHeightM + cornerHeightOffset;
    const nextComp = clamp(targetHeight + staticComp - (cornerWorldY - groundY), 0, MAX_WHEEL_COMPRESSION_M);
    const compVel = clamp((nextComp - wheel.compression) * invDt, -4, 4);

    wheel.compression = nextComp;
    wheel.compressionVel = compVel;
    wheel.grounded = nextComp > 0.001;
    wheel.suspForceN = wheel.grounded ? Math.max(0, kSusp * nextComp + cSusp * compVel) : 0;
    totalSuspForceN += wheel.suspForceN;

    wheel.spinAngleRad += (vLong / WHEEL_RADIUS_M) * dt;
    if (wheel.spinAngleRad > Math.PI * 2 || wheel.spinAngleRad < -Math.PI * 2) {
      wheel.spinAngleRad = wheel.spinAngleRad % (Math.PI * 2);
    }

    if (i < 2) {
      wheel.slipAngleRad = alphaF;
      wheel.lateralForceN = fyFrontWheel * 0.5;
    } else {
      wheel.slipAngleRad = alphaR;
      wheel.lateralForceN = fyRear * 0.5;
    }
  }

  const netFy = totalSuspForceN - totalWeightN;
  rig.vel.y = clamp(rig.vel.y + (netFy / mass) * dt, -5, 5);
  rig.currentRideHeightM = clamp(rig.currentRideHeightM + rig.vel.y * dt, 0.25, 1.55);
  rig.pos.y = rig.currentRideHeightM;

  // Derived telemetry scalars.
  const vLatAfter = rig.vel.x * rig.right.x + rig.vel.z * rig.right.z;
  rig.speedMps = vec3Len(rig.vel);
  rig.speedMph = rig.speedMps * MPS_TO_MPH;
  rig.drifting = Math.abs(vLatAfter) > 4.5 && rig.speedMph > 25;
  const decayedPeak = rig.lateralSlipPeak * Math.max(0, 1 - 0.5 * dt);
  rig.lateralSlipPeak = Math.abs(vLatAfter) > decayedPeak ? Math.abs(vLatAfter) : decayedPeak;
}
