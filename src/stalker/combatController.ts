import {
  FIXED_DT_MS,
  clamp,
  createVec3,
  emitEvent,
  vec3Copy,
  vec3DistanceSq,
  vec3Lerp,
  vec3Set,
  type BufferedAction,
  type DamagePayload,
  type FixedTickContext,
  type LuxState,
  type StalkerState,
  type WorldState
} from '../../contracts/index';
import { commitBeastDamage } from './alchemySigns';

const VAULT_DURATION_SEC = 0.35;
const VAULT_ARC_HEIGHT_M = 2.8;
const STAMINA_REGEN_PER_SEC = 22;
const COMBO_WINDOW_MS = 650;
const LIGHT_1_DURATION_MS = 280;
const LIGHT_2_DURATION_MS = 300;
const HEAVY_3_DURATION_MS = 460;
const MELEE_RANGE_M = 6.5;
const MELEE_RANGE_SQ = MELEE_RANGE_M * MELEE_RANGE_M;
const VOLTAIC_BANE_MULT = 1.45;
const KINETIC_WARD_MULT = 0.2;
const GROUNDING_VOLTAIC_MULT = 0.3;
const PARRY_STAGGER_MS = 1500;
const RIG_EXIT_OFFSET_M = 3.2;

// Module-level scratch vectors to guarantee zero per-tick allocations
const scratchForward = createVec3();
const scratchRight = createVec3();
const scratchMoveDir = createVec3();
const scratchTargetPos = createVec3();

export function createInitialStalkerState(): StalkerState {
  return {
    protagonist: 'VANE',
    pos: { x: 0, y: 0, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    yaw: 0,
    hp: 120,
    maxHp: 120,
    stamina: 100,
    maxStamina: 100,
    posture: 'ON_FOOT',
    boardedVehicleIdx: -1,
    roofLocalPos: { x: 0, y: 0, z: 0 },
    vaultProgress: 0,
    vaultStartPos: { x: 0, y: 0, z: 0 },
    action: 'IDLE',
    actionElapsedMs: 0,
    actionDurationMs: 0,
    attackHitApplied: false,
    comboStep: 0,
    comboWindowMs: 0,
    bufferedAction: 'NONE',
    bufferRemainingMs: 0,
    coyoteRemainingMs: 0,
    witchSightActive: false,
    witchSightPulseTimer: 0,
    toxicity: 0,
    berserkActive: false,
    hudWarpIntensity: 0,
    activeDecoction: 'NONE',
    activeBladeOil: 'NONE',
    signCooldowns: {
      ARC_SNAP: 0,
      SLAG_FLARE: 0,
      KINETIC_WARD: 0,
      SIREN_HEX: 0
    },
    lastCastSign: 'NONE',
    lastCastSignTimerSec: 0,
    kineticWardCharges: 0,
    aiControl: false
  };
}

export function createInitialLuxState(): LuxState {
  return {
    protagonist: 'LUX',
    pos: { x: 0, y: 0, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    yaw: 0,
    hp: 100,
    maxHp: 100,
    inRig: true,
    aiControl: true,
    sniperCooldownSec: 0
  };
}

export function resolveIncomingDamageToStalker(
  world: WorldState,
  payload: DamagePayload,
  tick = 0
): number {
  const stalker = world.stalker;
  const tuning = world.tuning;
  let dmg = Number.isFinite(payload.rawDamage) && payload.rawDamage > 0 ? payload.rawDamage : 0;
  if (dmg <= 0 || stalker.hp <= 0) {
    return 0;
  }

  // Exact millisecond i-frame dodge check
  if (
    stalker.action === 'DODGE_ROLL' &&
    stalker.actionElapsedMs >= tuning.dodgeIframeStartMs &&
    stalker.actionElapsedMs <= tuning.dodgeIframeEndMs
  ) {
    emitEvent(world.events, 'PERFECT_DODGE', tick, dmg, payload.sourceId, -1, payload.damageType);
    return 0;
  }

  // Exact parry window check (Voltaic requires Grounding Decoction for full parry)
  if (
    stalker.action === 'PARRY_STANCE' &&
    stalker.actionElapsedMs <= tuning.parryWindowMs
  ) {
    const canFullParry =
      payload.damageType !== 'VOLTAIC' || stalker.activeDecoction === 'GROUNDING_DECOCTION';
    if (canFullParry) {
      const bdx = world.beast.pos.x - stalker.pos.x;
      const bdz = world.beast.pos.z - stalker.pos.z;
      if (
        world.beast.state !== 'SLAIN_HARVESTABLE' &&
        world.beast.state !== 'DORMANT_SPOOR' &&
        bdx * bdx + bdz * bdz <= 10 * 10
      ) {
        world.beast.state = 'STAGGERED';
        world.beast.stateTimerMs = PARRY_STAGGER_MS;
        world.beast.telegraphKind = 'NONE';
        world.beast.strikeAppliedInWindow = false;
      }
      const hitstopFrames = Math.round(tuning.meleeHitstopMs / FIXED_DT_MS);
      world.hitstopFramesRemaining = Math.max(world.hitstopFramesRemaining, hitstopFrames);
      world.camera.shakeIntensity = Math.max(world.camera.shakeIntensity, 0.35);
      emitEvent(world.events, 'PARRY_SUCCESS', tick, dmg, payload.sourceId, -1, payload.damageType);
      return 0;
    }
    dmg *= 0.45;
  }

  // Kinetic Ward barrier
  if (stalker.kineticWardCharges > 0) {
    stalker.kineticWardCharges--;
    dmg *= KINETIC_WARD_MULT;
    emitEvent(
      world.events,
      'SIGN_CAST',
      tick,
      dmg,
      payload.sourceId,
      stalker.kineticWardCharges,
      'KINETIC_WARD_ABSORB'
    );
  }

  // Grounding Decoction Voltaic mitigation
  if (payload.damageType === 'VOLTAIC' && stalker.activeDecoction === 'GROUNDING_DECOCTION') {
    dmg *= GROUNDING_VOLTAIC_MULT;
  }

  const prevHp = stalker.hp;
  stalker.hp = Math.max(0, stalker.hp - dmg);
  return prevHp - stalker.hp;
}

function computeCameraMoveDir(world: WorldState): number {
  const input = world.input;
  const mx = Number.isFinite(input.moveX) ? input.moveX : 0;
  const mz = Number.isFinite(input.moveZ) ? input.moveZ : 0;
  if (mx * mx + mz * mz < 1e-4) {
    vec3Set(scratchMoveDir, 0, 0, 0);
    return 0;
  }
  const camYaw = Number.isFinite(world.camera.yaw) ? world.camera.yaw : 0;
  const sinY = Math.sin(camYaw);
  const cosY = Math.cos(camYaw);
  // Basis convention: forward = (sin(yaw), 0, cos(yaw)), right = (cos(yaw), 0, -sin(yaw))
  scratchForward.x = sinY;
  scratchForward.y = 0;
  scratchForward.z = cosY;
  scratchRight.x = cosY;
  scratchRight.y = 0;
  scratchRight.z = -sinY;

  const dx = scratchForward.x * mz + scratchRight.x * mx;
  const dz = scratchForward.z * mz + scratchRight.z * mx;
  const len = Math.sqrt(dx * dx + dz * dz);
  if (!Number.isFinite(len) || len < 1e-5) {
    vec3Set(scratchMoveDir, 0, 0, 0);
    return 0;
  }
  const mag = Math.min(1, len);
  const inv = mag / len;
  scratchMoveDir.x = dx * inv;
  scratchMoveDir.y = 0;
  scratchMoveDir.z = dz * inv;
  return mag;
}

function startBufferedAction(world: WorldState, buffered: BufferedAction): void {
  const stalker = world.stalker;
  const tuning = world.tuning;

  if (buffered === 'DODGE') {
    const mag = computeCameraMoveDir(world);
    if (mag > 0.05) {
      stalker.yaw = Math.atan2(scratchMoveDir.x, scratchMoveDir.z);
    }
    stalker.action = 'DODGE_ROLL';
    stalker.actionElapsedMs = 0;
    stalker.actionDurationMs = tuning.dodgeDurationMs;
    stalker.attackHitApplied = false;
    stalker.stamina = Math.max(0, stalker.stamina - 14);
  } else if (buffered === 'PARRY') {
    stalker.action = 'PARRY_STANCE';
    stalker.actionElapsedMs = 0;
    stalker.actionDurationMs = Math.max(tuning.parryWindowMs + 140, 360);
    stalker.attackHitApplied = false;
    stalker.stamina = Math.max(0, stalker.stamina - 5);
  } else if (buffered === 'HEAVY') {
    stalker.action = 'HEAVY_3';
    stalker.actionElapsedMs = 0;
    stalker.actionDurationMs = HEAVY_3_DURATION_MS;
    stalker.attackHitApplied = false;
    stalker.comboStep = 0;
    stalker.comboWindowMs = 0;
    stalker.stamina = Math.max(0, stalker.stamina - 14);
  } else if (buffered === 'LIGHT') {
    if (stalker.comboStep === 1 && stalker.comboWindowMs > 0) {
      stalker.action = 'LIGHT_2';
      stalker.actionDurationMs = LIGHT_2_DURATION_MS;
      stalker.comboStep = 2;
      stalker.comboWindowMs = COMBO_WINDOW_MS;
    } else if (stalker.comboStep === 2 && stalker.comboWindowMs > 0) {
      stalker.action = 'HEAVY_3';
      stalker.actionDurationMs = HEAVY_3_DURATION_MS;
      stalker.comboStep = 0;
      stalker.comboWindowMs = 0;
    } else {
      stalker.action = 'LIGHT_1';
      stalker.actionDurationMs = LIGHT_1_DURATION_MS;
      stalker.comboStep = 1;
      stalker.comboWindowMs = COMBO_WINDOW_MS;
    }
    stalker.actionElapsedMs = 0;
    stalker.attackHitApplied = false;
    stalker.stamina = Math.max(0, stalker.stamina - 7);
  }

  stalker.bufferedAction = 'NONE';
  stalker.bufferRemainingMs = 0;
}

function advanceVault(world: WorldState, ctx: FixedTickContext): void {
  const stalker = world.stalker;
  const tankerIdx = stalker.boardedVehicleIdx >= 0 ? stalker.boardedVehicleIdx : 0;
  const tanker = world.convoy[tankerIdx];
  if (!tanker) {
    const rig = world.rig;
    const rx = Number.isFinite(rig.right.x) && (rig.right.x !== 0 || rig.right.z !== 0)
      ? rig.right.x
      : Math.cos(rig.yaw);
    const rz = Number.isFinite(rig.right.z) && (rig.right.x !== 0 || rig.right.z !== 0)
      ? rig.right.z
      : -Math.sin(rig.yaw);
    stalker.posture = 'ON_FOOT';
    stalker.boardedVehicleIdx = -1;
    stalker.vaultProgress = 0;
    vec3Set(
      stalker.pos,
      rig.pos.x + rx * RIG_EXIT_OFFSET_M,
      rig.pos.y,
      rig.pos.z + rz * RIG_EXIT_OFFSET_M
    );
    return;
  }

  stalker.vaultProgress += ctx.dt / VAULT_DURATION_SEC;
  const t = clamp(stalker.vaultProgress, 0, 1);
  vec3Set(
    scratchTargetPos,
    tanker.pos.x,
    tanker.pos.y + tanker.deckHeightM,
    tanker.pos.z
  );
  vec3Lerp(stalker.pos, stalker.vaultStartPos, scratchTargetPos, t);
  stalker.pos.y += 4 * t * (1 - t) * VAULT_ARC_HEIGHT_M;
  vec3Copy(stalker.vel, tanker.vel);
  stalker.yaw = tanker.yaw;

  if (stalker.vaultProgress >= 1) {
    stalker.vaultProgress = 1;
    stalker.posture = 'BOARDED_ROOF';
    stalker.boardedVehicleIdx = tankerIdx;
    vec3Set(stalker.roofLocalPos, 0, 0, -2.5);
    stalker.coyoteRemainingMs = world.tuning.coyoteTimeMs;
    syncStalkerRoofWorldPos(stalker, tanker);
  }
}

function syncStalkerRoofWorldPos(
  stalker: WorldState['stalker'],
  tanker: WorldState['convoy'][number]
): void {
  const hasRight = Math.abs(tanker.right.x) + Math.abs(tanker.right.z) > 1e-4;
  const rx = hasRight ? tanker.right.x : Math.cos(tanker.yaw);
  const rz = hasRight ? tanker.right.z : -Math.sin(tanker.yaw);
  const hasFwd = Math.abs(tanker.forward.x) + Math.abs(tanker.forward.z) > 1e-4;
  const fx = hasFwd ? tanker.forward.x : Math.sin(tanker.yaw);
  const fz = hasFwd ? tanker.forward.z : Math.cos(tanker.yaw);
  stalker.pos.x = tanker.pos.x + rx * stalker.roofLocalPos.x + fx * stalker.roofLocalPos.z;
  stalker.pos.y = tanker.pos.y + tanker.deckHeightM + stalker.roofLocalPos.y;
  stalker.pos.z = tanker.pos.z + rz * stalker.roofLocalPos.x + fz * stalker.roofLocalPos.z;
}

function applyRoofLocalDisplacement(
  world: WorldState,
  worldDirX: number,
  worldDirZ: number,
  speedMps: number,
  dt: number
): void {
  const stalker = world.stalker;
  const tanker = world.convoy[stalker.boardedVehicleIdx];
  if (!tanker) {
    return;
  }
  const hasRight = Math.abs(tanker.right.x) + Math.abs(tanker.right.z) > 1e-4;
  const rx = hasRight ? tanker.right.x : Math.cos(tanker.yaw);
  const rz = hasRight ? tanker.right.z : -Math.sin(tanker.yaw);
  const hasFwd = Math.abs(tanker.forward.x) + Math.abs(tanker.forward.z) > 1e-4;
  const fx = hasFwd ? tanker.forward.x : Math.sin(tanker.yaw);
  const fz = hasFwd ? tanker.forward.z : Math.cos(tanker.yaw);

  const localRight = worldDirX * rx + worldDirZ * rz;
  const localFwd = worldDirX * fx + worldDirZ * fz;
  const halfW = Math.max(0.8, tanker.deckHalfWidthM - 0.4);
  const halfL = Math.max(1.5, tanker.deckHalfLengthM - 0.6);

  stalker.roofLocalPos.x = clamp(stalker.roofLocalPos.x + localRight * speedMps * dt, -halfW, halfW);
  stalker.roofLocalPos.z = clamp(stalker.roofLocalPos.z + localFwd * speedMps * dt, -halfL, halfL);
  syncStalkerRoofWorldPos(stalker, tanker);
}

function resolveMeleeHitFrame(world: WorldState, tick: number): void {
  const stalker = world.stalker;
  const beast = world.beast;
  const tuning = world.tuning;

  stalker.attackHitApplied = true;
  if (beast.state === 'SLAIN_HARVESTABLE' || beast.state === 'DORMANT_SPOOR') {
    return;
  }
  if (vec3DistanceSq(stalker.pos, beast.pos) > MELEE_RANGE_SQ) {
    return;
  }

  const baseDmg =
    stalker.action === 'HEAVY_3' ? tuning.meleeHeavyDamage : tuning.meleeLightDamage;
  const oilMult = stalker.activeBladeOil === 'VOLTAIC_BANE_OIL' ? VOLTAIC_BANE_MULT : 1.0;
  const berserkMult = stalker.berserkActive ? tuning.toxicityBerserkDamageMult : 1.0;
  const finalDmg = baseDmg * beast.armorMultiplier * oilMult * berserkMult;

  const dealt = commitBeastDamage(world, finalDmg, tick, true);
  const hitstopFrames = Math.max(1, Math.round(tuning.meleeHitstopMs / FIXED_DT_MS));
  world.hitstopFramesRemaining = Math.max(world.hitstopFramesRemaining, hitstopFrames);
  world.camera.shakeIntensity = Math.max(world.camera.shakeIntensity, 0.45);
  emitEvent(world.events, 'MELEE_HIT', tick, dealt, 0, -1, stalker.action);
}

export function stepCombatController(world: WorldState, ctx: FixedTickContext): void {
  const stalker = world.stalker;
  const tuning = world.tuning;
  const input = world.input;
  const playerControlsVane =
    world.activeProtagonist === 'VANE' && !stalker.aiControl && stalker.hp > 0;

  // Keep combo and buffer timers ticking
  if (stalker.comboWindowMs > 0) {
    stalker.comboWindowMs = Math.max(0, stalker.comboWindowMs - ctx.dtMs);
  }
  if (stalker.bufferRemainingMs > 0) {
    stalker.bufferRemainingMs = Math.max(0, stalker.bufferRemainingMs - ctx.dtMs);
    if (stalker.bufferRemainingMs === 0) {
      stalker.bufferedAction = 'NONE';
    }
  }

  // Record incoming combat inputs into buffer
  if (playerControlsVane) {
    if (input.dodgePressed) {
      stalker.bufferedAction = 'DODGE';
      stalker.bufferRemainingMs = tuning.inputBufferMs;
    } else if (input.parryPressed) {
      stalker.bufferedAction = 'PARRY';
      stalker.bufferRemainingMs = tuning.inputBufferMs;
    } else if (input.heavyAttackPressed) {
      stalker.bufferedAction = 'HEAVY';
      stalker.bufferRemainingMs = tuning.inputBufferMs;
    } else if (input.lightAttackPressed) {
      stalker.bufferedAction = 'LIGHT';
      stalker.bufferRemainingMs = tuning.inputBufferMs;
    }
  }

  // Handle stowed posture
  if (stalker.posture === 'IN_RIG') {
    vec3Copy(stalker.pos, world.rig.pos);
    vec3Copy(stalker.vel, world.rig.vel);
    stalker.yaw = world.rig.yaw;
    stalker.action = 'IDLE';
    stalker.actionElapsedMs = 0;
    stalker.actionDurationMs = 0;
    stalker.attackHitApplied = false;
    stalker.coyoteRemainingMs = Math.max(0, stalker.coyoteRemainingMs - ctx.dtMs);
    stalker.stamina = Math.min(stalker.maxStamina, stalker.stamina + STAMINA_REGEN_PER_SEC * ctx.dt);
    return;
  }

  // Handle vault arc
  if (stalker.posture === 'VAULTING_TO_ROOF') {
    advanceVault(world, ctx);
    stalker.coyoteRemainingMs = Math.max(0, stalker.coyoteRemainingMs - ctx.dtMs);
    return;
  }

  // Grounded posture coyote time refresh
  stalker.coyoteRemainingMs = tuning.coyoteTimeMs;

  // Advance any ongoing action first so completion opens cleanly for buffered actions
  let actionStartedThisTick = false;
  if (stalker.action !== 'IDLE') {
    stalker.actionElapsedMs += ctx.dtMs;

    if (stalker.action === 'DODGE_ROLL') {
      const fx = Math.sin(stalker.yaw);
      const fz = Math.cos(stalker.yaw);
      if (stalker.posture === 'ON_FOOT') {
        stalker.vel.x = fx * tuning.dodgeSpeedMps;
        stalker.vel.y = 0;
        stalker.vel.z = fz * tuning.dodgeSpeedMps;
        stalker.pos.x += stalker.vel.x * ctx.dt;
        stalker.pos.z += stalker.vel.z * ctx.dt;
      } else if (stalker.posture === 'BOARDED_ROOF') {
        applyRoofLocalDisplacement(world, fx, fz, tuning.dodgeSpeedMps * 0.45, ctx.dt);
      }
    } else if (
      (stalker.action === 'LIGHT_1' ||
        stalker.action === 'LIGHT_2' ||
        stalker.action === 'HEAVY_3') &&
      !stalker.attackHitApplied &&
      stalker.actionElapsedMs >= stalker.actionDurationMs * 0.4
    ) {
      resolveMeleeHitFrame(world, ctx.tick);
    } else if (stalker.posture === 'ON_FOOT') {
      stalker.vel.x *= 0.85;
      stalker.vel.z *= 0.85;
    }

    if (stalker.actionElapsedMs >= stalker.actionDurationMs) {
      stalker.action = 'IDLE';
      stalker.actionElapsedMs = 0;
      stalker.actionDurationMs = 0;
      stalker.attackHitApplied = false;
    }
  }

  // Consume buffered action when idle (or allow dodge/parry to cancel CAST_SIGN)
  if (
    playerControlsVane &&
    stalker.bufferedAction !== 'NONE' &&
    stalker.bufferRemainingMs > 0
  ) {
    const canStart =
      stalker.action === 'IDLE' ||
      (stalker.action === 'CAST_SIGN' &&
        (stalker.bufferedAction === 'DODGE' || stalker.bufferedAction === 'PARRY'));
    if (canStart) {
      startBufferedAction(world, stalker.bufferedAction);
      actionStartedThisTick = true;
    }
  }

  // Idle movement & stamina regeneration
  if (stalker.action === 'IDLE') {
    if (stalker.comboWindowMs === 0) {
      stalker.comboStep = 0;
    }
    stalker.stamina = Math.min(stalker.maxStamina, stalker.stamina + STAMINA_REGEN_PER_SEC * ctx.dt);

    if (playerControlsVane) {
      const mag = computeCameraMoveDir(world);
      if (mag > 0.01) {
        const speed = input.sprint ? tuning.sprintSpeedMps : tuning.moveSpeedMps;
        const scaledSpeed = speed * mag;
        stalker.yaw = Math.atan2(scratchMoveDir.x, scratchMoveDir.z);
        if (stalker.posture === 'ON_FOOT') {
          stalker.vel.x = scratchMoveDir.x * scaledSpeed;
          stalker.vel.y = 0;
          stalker.vel.z = scratchMoveDir.z * scaledSpeed;
          stalker.pos.x += stalker.vel.x * ctx.dt;
          stalker.pos.z += stalker.vel.z * ctx.dt;
        } else if (stalker.posture === 'BOARDED_ROOF') {
          applyRoofLocalDisplacement(
            world,
            scratchMoveDir.x,
            scratchMoveDir.z,
            scaledSpeed,
            ctx.dt
          );
        }
      } else if (stalker.posture === 'ON_FOOT') {
        vec3Set(stalker.vel, 0, 0, 0);
      }
    } else if (stalker.posture === 'ON_FOOT') {
      vec3Set(stalker.vel, 0, 0, 0);
    }
  } else if (actionStartedThisTick && stalker.action === 'DODGE_ROLL' && stalker.posture === 'ON_FOOT') {
    const fx = Math.sin(stalker.yaw);
    const fz = Math.cos(stalker.yaw);
    stalker.vel.x = fx * tuning.dodgeSpeedMps;
    stalker.vel.y = 0;
    stalker.vel.z = fz * tuning.dodgeSpeedMps;
  }
}
