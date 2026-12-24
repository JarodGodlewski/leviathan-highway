import {
  clamp,
  createQuat,
  createVec3,
  emitEvent,
  lerp,
  quatFromYawPitchRoll,
  quatSlerpSafe,
  vec3Copy,
  vec3Lerp,
  vec3NormalizeSafe,
  vec3Set,
  type CameraRigState,
  type FixedTickContext,
  type WorldState
} from '../../contracts/index';

const TWO_PI = Math.PI * 2;
const TANKER_VAULT_RANGE_SQ = 52 * 52;
const RIG_EXIT_OFFSET_M = 3.2;
const MAX_PITCH_RAD = 1.35;

// Module-level scratch structs for zero per-tick allocations
const scratchRigFwd = createVec3();
const scratchDesiredPos = createVec3();
const scratchDesiredTarget = createVec3();
const scratchLookDir = createVec3();
const scratchTargetQuat = createQuat();

function safeWrapAngle(angle: number): number {
  if (!Number.isFinite(angle)) {
    return 0;
  }
  const wrapped = ((angle + Math.PI) % TWO_PI + TWO_PI) % TWO_PI - Math.PI;
  return Number.isFinite(wrapped) ? wrapped : 0;
}

function sanitizeVec3(v: { x: number; y: number; z: number }, fx: number, fy: number, fz: number): void {
  if (!Number.isFinite(v.x)) v.x = fx;
  if (!Number.isFinite(v.y)) v.y = fy;
  if (!Number.isFinite(v.z)) v.z = fz;
}

function sanitizeQuat(q: { x: number; y: number; z: number; w: number }): void {
  const lenSq = q.x * q.x + q.y * q.y + q.z * q.z + q.w * q.w;
  if (!Number.isFinite(q.x) || !Number.isFinite(q.y) || !Number.isFinite(q.z) || !Number.isFinite(q.w) || lenSq < 1e-10) {
    q.x = 0;
    q.y = 0;
    q.z = 0;
    q.w = 1;
    return;
  }
  const inv = 1 / Math.sqrt(lenSq);
  q.x *= inv;
  q.y *= inv;
  q.z *= inv;
  q.w *= inv;
}

function syncCameraMode(world: WorldState): void {
  const stalker = world.stalker;
  if (world.activeProtagonist === 'LUX') {
    world.camera.mode = 'RIG_CHASE';
  } else if (stalker.posture === 'BOARDED_ROOF' || stalker.posture === 'VAULTING_TO_ROOF') {
    world.camera.mode = 'ROOF_DUEL';
  } else {
    world.camera.mode = 'FOOT_COMBAT';
  }
}

export function createInitialCameraState(): CameraRigState {
  return {
    pos: { x: 0, y: 3.6, z: -8 },
    target: { x: 0, y: 1.4, z: 0 },
    up: { x: 0, y: 1, z: 0 },
    quaternion: { x: 0, y: 0, z: 0, w: 1 },
    fovDeg: 66,
    shakeIntensity: 0,
    yaw: 0,
    pitch: 0,
    mode: 'FOOT_COMBAT'
  };
}

export function triggerHotSwap(world: WorldState, tick = 0): void {
  const rig = world.rig;
  const stalker = world.stalker;
  const lux = world.lux;

  if (world.activeProtagonist === 'LUX') {
    // Immediate 0-frame handoff: LUX -> VANE
    world.activeProtagonist = 'VANE';
    stalker.aiControl = false;
    lux.aiControl = true;
    rig.aiOverwatchActive = true;

    const leadTanker = world.convoy[0];
    let canVault = false;
    if (leadTanker && !leadTanker.hijacked) {
      const dx = rig.pos.x - leadTanker.pos.x;
      const dz = rig.pos.z - leadTanker.pos.z;
      if (Number.isFinite(dx) && Number.isFinite(dz) && dx * dx + dz * dz <= TANKER_VAULT_RANGE_SQ) {
        canVault = true;
      }
    }

    if (canVault) {
      stalker.posture = 'VAULTING_TO_ROOF';
      stalker.boardedVehicleIdx = 0;
      stalker.vaultProgress = 0;
      vec3Copy(stalker.vaultStartPos, rig.pos);
      vec3Copy(stalker.pos, rig.pos);
      stalker.action = 'IDLE';
      stalker.actionElapsedMs = 0;
      stalker.actionDurationMs = 0;
      stalker.attackHitApplied = false;
    } else if (stalker.posture === 'IN_RIG') {
      const hasRight = Math.abs(rig.right.x) + Math.abs(rig.right.z) > 1e-4;
      const rx = hasRight ? rig.right.x : Math.cos(rig.yaw);
      const rz = hasRight ? rig.right.z : -Math.sin(rig.yaw);
      stalker.posture = 'ON_FOOT';
      stalker.boardedVehicleIdx = -1;
      vec3Set(
        stalker.pos,
        rig.pos.x + rx * RIG_EXIT_OFFSET_M,
        rig.pos.y,
        rig.pos.z + rz * RIG_EXIT_OFFSET_M
      );
      vec3Copy(stalker.vel, rig.vel);
      stalker.yaw = rig.yaw;
    }
  } else {
    // Immediate 0-frame handoff: VANE -> LUX
    world.activeProtagonist = 'LUX';
    stalker.aiControl = true;
    lux.aiControl = false;
    rig.aiOverwatchActive = false;

    if (stalker.posture !== 'BOARDED_ROOF' && stalker.posture !== 'VAULTING_TO_ROOF') {
      stalker.posture = 'IN_RIG';
      stalker.boardedVehicleIdx = -1;
      vec3Copy(stalker.pos, rig.pos);
    }
  }

  if (lux.inRig) {
    vec3Copy(lux.pos, rig.pos);
    vec3Copy(lux.vel, rig.vel);
    lux.yaw = rig.yaw;
  }

  syncCameraMode(world);
  emitEvent(
    world.events,
    'HOT_SWAP',
    tick,
    world.activeProtagonist === 'VANE' ? 1 : 0,
    stalker.boardedVehicleIdx,
    -1,
    world.activeProtagonist
  );
}

export function stepHotSwapCamera(world: WorldState, ctx: FixedTickContext): void {
  const camera = world.camera;
  const input = world.input;
  const rig = world.rig;
  const stalker = world.stalker;
  const lux = world.lux;

  // Keep Lux synced inside rig when aboard
  if (lux.inRig) {
    vec3Copy(lux.pos, rig.pos);
    vec3Copy(lux.vel, rig.vel);
    lux.yaw = Number.isFinite(rig.yaw) ? rig.yaw : 0;
  }
  if (lux.sniperCooldownSec > 0) {
    lux.sniperCooldownSec = Math.max(0, lux.sniperCooldownSec - ctx.dt);
  }

  // Update camera angles safely
  const dyaw = Number.isFinite(input.cameraYawDelta) ? input.cameraYawDelta : 0;
  const dpitch = Number.isFinite(input.cameraPitchDelta) ? input.cameraPitchDelta : 0;
  camera.yaw = safeWrapAngle((Number.isFinite(camera.yaw) ? camera.yaw : 0) + dyaw);
  camera.pitch = clamp((Number.isFinite(camera.pitch) ? camera.pitch : 0) + dpitch, -MAX_PITCH_RAD, MAX_PITCH_RAD);

  // Decay screen shake
  const safeShake = Number.isFinite(camera.shakeIntensity) ? camera.shakeIntensity : 0;
  camera.shakeIntensity = Math.max(0, safeShake - ctx.dt * 2.5);

  syncCameraMode(world);

  let desiredFov = 66;
  if (camera.mode === 'RIG_CHASE') {
    const safeRigYaw = Number.isFinite(rig.yaw) ? rig.yaw : 0;
    vec3NormalizeSafe(scratchRigFwd, rig.forward, Math.sin(safeRigYaw), 0, Math.cos(safeRigYaw));
    const speedMph = clamp(rig.speedMph, 0, 220);
    desiredFov = clamp(64 + (speedMph / 130) * 18, 64, 82);
    const chaseDist = 9.5 + (speedMph / 130) * 2.2;
    const chaseHeight = 4.1;

    vec3Set(
      scratchDesiredTarget,
      rig.pos.x + scratchRigFwd.x * 8.0,
      rig.pos.y + 1.4,
      rig.pos.z + scratchRigFwd.z * 8.0
    );
    vec3Set(
      scratchDesiredPos,
      rig.pos.x - scratchRigFwd.x * chaseDist,
      rig.pos.y + chaseHeight,
      rig.pos.z - scratchRigFwd.z * chaseDist
    );
  } else if (camera.mode === 'ROOF_DUEL') {
    desiredFov = 70;
    const cosP = Math.cos(camera.pitch);
    const sinP = Math.sin(camera.pitch);
    const lookX = Math.sin(camera.yaw) * cosP;
    const lookY = -sinP;
    const lookZ = Math.cos(camera.yaw) * cosP;

    vec3Set(scratchDesiredTarget, stalker.pos.x, stalker.pos.y + 1.5, stalker.pos.z);
    if (world.beast.state !== 'SLAIN_HARVESTABLE' && world.beast.state !== 'DORMANT_SPOOR') {
      const bdx = world.beast.pos.x - stalker.pos.x;
      const bdy = world.beast.pos.y - stalker.pos.y;
      const bdz = world.beast.pos.z - stalker.pos.z;
      if (bdx * bdx + bdy * bdy + bdz * bdz <= 25 * 25) {
        scratchDesiredTarget.x += bdx * 0.25;
        scratchDesiredTarget.y += bdy * 0.25;
        scratchDesiredTarget.z += bdz * 0.25;
      }
    }
    vec3Set(
      scratchDesiredPos,
      scratchDesiredTarget.x - lookX * 7.8,
      scratchDesiredTarget.y - lookY * 7.8 + 2.2,
      scratchDesiredTarget.z - lookZ * 7.8
    );
  } else {
    desiredFov = 66;
    const cosP = Math.cos(camera.pitch);
    const sinP = Math.sin(camera.pitch);
    const lookX = Math.sin(camera.yaw) * cosP;
    const lookY = -sinP;
    const lookZ = Math.cos(camera.yaw) * cosP;

    vec3Set(scratchDesiredTarget, stalker.pos.x, stalker.pos.y + 1.45, stalker.pos.z);
    vec3Set(
      scratchDesiredPos,
      scratchDesiredTarget.x - lookX * 6.4,
      scratchDesiredTarget.y - lookY * 6.4 + 1.8,
      scratchDesiredTarget.z - lookZ * 6.4
    );
  }

  // Deterministic bounded camera shake offset
  if (camera.shakeIntensity > 0.001) {
    const amp = Math.min(camera.shakeIntensity, 1.0) * 0.35;
    scratchDesiredPos.x += Math.sin(ctx.tick * 1.91) * amp;
    scratchDesiredPos.y += Math.cos(ctx.tick * 2.37) * amp * 0.6;
  }

  // Sanitize targets & existing state before lerping
  sanitizeVec3(scratchDesiredTarget, 0, 1.4, 0);
  sanitizeVec3(scratchDesiredPos, 0, 3.6, -8);
  if (scratchDesiredPos.y < 0.85) {
    scratchDesiredPos.y = 0.85;
  }
  sanitizeVec3(camera.target, scratchDesiredTarget.x, scratchDesiredTarget.y, scratchDesiredTarget.z);
  sanitizeVec3(camera.pos, scratchDesiredPos.x, scratchDesiredPos.y, scratchDesiredPos.z);

  const safeDt = Number.isFinite(ctx.dt) && ctx.dt >= 0 ? ctx.dt : 0;
  const posAlpha = clamp(1 - Math.exp(-10 * safeDt), 0, 1);
  const targetAlpha = clamp(1 - Math.exp(-14 * safeDt), 0, 1);
  const fovAlpha = clamp(1 - Math.exp(-8 * safeDt), 0, 1);
  const quatAlpha = clamp(1 - Math.exp(-12 * safeDt), 0, 1);

  vec3Lerp(camera.pos, camera.pos, scratchDesiredPos, posAlpha);
  vec3Lerp(camera.target, camera.target, scratchDesiredTarget, targetAlpha);
  camera.fovDeg = clamp(
    lerp(Number.isFinite(camera.fovDeg) ? camera.fovDeg : 66, desiredFov, fovAlpha),
    50,
    95
  );

  // Compute NaN-safe unit quaternion facing camera.target from camera.pos
  scratchLookDir.x = camera.target.x - camera.pos.x;
  scratchLookDir.y = camera.target.y - camera.pos.y;
  scratchLookDir.z = camera.target.z - camera.pos.z;
  const horizSq = scratchLookDir.x * scratchLookDir.x + scratchLookDir.z * scratchLookDir.z;
  if (
    Number.isFinite(scratchLookDir.x) &&
    Number.isFinite(scratchLookDir.y) &&
    Number.isFinite(scratchLookDir.z) &&
    horizSq > 1e-8
  ) {
    const horiz = Math.sqrt(horizSq);
    const lookYaw = Math.atan2(scratchLookDir.x, scratchLookDir.z);
    const lookPitch = clamp(-Math.atan2(scratchLookDir.y, Math.max(horiz, 1e-4)), -MAX_PITCH_RAD, MAX_PITCH_RAD);
    quatFromYawPitchRoll(scratchTargetQuat, lookYaw, lookPitch, 0);
  } else {
    quatFromYawPitchRoll(scratchTargetQuat, camera.yaw, camera.pitch, 0);
  }

  sanitizeQuat(camera.quaternion);
  sanitizeQuat(scratchTargetQuat);
  quatSlerpSafe(camera.quaternion, camera.quaternion, scratchTargetQuat, quatAlpha);

  // Final NaN firewall
  sanitizeVec3(camera.pos, 0, 3.6, -8);
  sanitizeVec3(camera.target, 0, 1.4, 0);
  camera.up.x = 0;
  camera.up.y = 1;
  camera.up.z = 0;
  sanitizeQuat(camera.quaternion);
}
