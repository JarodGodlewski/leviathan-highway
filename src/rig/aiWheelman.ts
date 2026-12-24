import { clamp, vec3DistanceSq, wrapAngleRad } from '../../contracts/math';
import { emitEvent } from '../../contracts/state';
import type { WorldState } from '../../contracts/state';
import type { DriveControls } from './vehiclePhysics';

const ESCORT_OFFSET_RIGHT_M = 14.0;
const OVERWATCH_INTERVAL_SEC = 2.5;
const OVERWATCH_RANGE_M = 55.0;
const OVERWATCH_RANGE_SQ = OVERWATCH_RANGE_M * OVERWATCH_RANGE_M;
const OVERWATCH_FLASH_SEC = 0.14;
const OVERWATCH_BEAST_DMG = 12;
const OVERWATCH_ESCORT_DMG = 15;

export function stepAiWheelman(world: WorldState, dt: number, tick: number, outDrive: DriveControls): void {
  const rig = world.rig;
  const tanker = world.convoy.length > 0 ? world.convoy[0] : undefined;

  if (tanker === undefined) {
    outDrive.throttle = 0;
    outDrive.brake = 0;
    outDrive.steer = 0;
    outDrive.handbrake = false;
    outDrive.nitro = false;
  } else {
    const desiredX = tanker.pos.x + tanker.right.x * ESCORT_OFFSET_RIGHT_M;
    const desiredZ = tanker.pos.z + tanker.right.z * ESCORT_OFFSET_RIGHT_M;

    const dx = desiredX - rig.pos.x;
    const dz = desiredZ - rig.pos.z;
    const alongErr = dx * tanker.forward.x + dz * tanker.forward.z;
    const latErr = dx * tanker.right.x + dz * tanker.right.z;

    const targetSpeed = clamp(tanker.speedMps + alongErr * 0.65, 0, 56);
    const rigSpeedAlongTanker = rig.vel.x * tanker.forward.x + rig.vel.z * tanker.forward.z;
    const spdErr = targetSpeed - rigSpeedAlongTanker;

    if (spdErr > 0.4) {
      outDrive.throttle = clamp(spdErr * 0.22 + 0.18, 0, 1);
      outDrive.brake = 0;
    } else if (spdErr < -1.5) {
      outDrive.throttle = 0;
      outDrive.brake = clamp((-spdErr - 1.0) * 0.2, 0, 1);
    } else {
      outDrive.throttle = clamp(0.16 + spdErr * 0.15, 0, 0.5);
      outDrive.brake = 0;
    }

    const lookaheadM = Math.max(10, tanker.speedMps * 0.9);
    const desiredYaw = tanker.yaw + clamp(Math.atan2(latErr, lookaheadM), -0.42, 0.42);
    const yawErr = wrapAngleRad(desiredYaw - rig.yaw);
    outDrive.steer = clamp(yawErr * 2.2 - rig.angularVelY * 0.28, -1, 1);
    outDrive.handbrake = false;
    outDrive.nitro = false;
  }

  // Overwatch turret chip-damage firing cadence.
  rig.overwatchCooldownSec = Math.max(0, rig.overwatchCooldownSec - dt);
  if (rig.overwatchCooldownSec > 0) {
    return;
  }

  const beast = world.beast;
  const beastAlive = beast.state !== 'DORMANT_SPOOR' && beast.state !== 'SLAIN_HARVESTABLE' && beast.hp > 0;
  if (beastAlive && vec3DistanceSq(rig.pos, beast.pos) <= OVERWATCH_RANGE_SQ) {
    beast.hp = Math.max(0, beast.hp - OVERWATCH_BEAST_DMG);
    rig.overwatchCooldownSec = OVERWATCH_INTERVAL_SEC;
    rig.overwatchFlashTimerSec = OVERWATCH_FLASH_SEC;
    emitEvent(world.events, 'OVERWATCH_SHOT', tick, OVERWATCH_BEAST_DMG, -1, -1, 'BEAST');
    if (beast.hp <= 0) {
      if (!beast.glandSevered) {
        beast.glandSevered = true;
        rig.mountedTrophy = 'KRAKEN_HOUND_HEAD';
        emitEvent(world.events, 'BEAST_DISMEMBERED', tick, 0, 0, -1, 'KRAKEN_HOUND_HEAD');
      }
      beast.state = 'SLAIN_HARVESTABLE';
      beast.stateTimerMs = 0;
      beast.telegraphKind = 'NONE';
      beast.strikeAppliedInWindow = false;
      world.quest.beastSlain = true;
      emitEvent(world.events, 'BEAST_SLAIN', tick, 0, 0, -1, 'VOLTAIC_KRAKEN_HOUND');
    }
    return;
  }

  let bestEscortIdx = -1;
  let bestDistSq = OVERWATCH_RANGE_SQ;
  for (let i = 0; i < world.convoy.length; i++) {
    const v = world.convoy[i];
    if (v.role === 'ICHOR_TANKER' || v.disabled || v.hijacked || v.hp <= 0) {
      continue;
    }
    const dSq = vec3DistanceSq(rig.pos, v.pos);
    if (dSq <= bestDistSq) {
      bestDistSq = dSq;
      bestEscortIdx = i;
    }
  }

  if (bestEscortIdx >= 0) {
    const escort = world.convoy[bestEscortIdx];
    escort.hp = Math.max(0, escort.hp - OVERWATCH_ESCORT_DMG);
    if (escort.hp <= 0) {
      escort.disabled = true;
    }
    rig.overwatchCooldownSec = OVERWATCH_INTERVAL_SEC;
    rig.overwatchFlashTimerSec = OVERWATCH_FLASH_SEC;
    emitEvent(world.events, 'OVERWATCH_SHOT', tick, OVERWATCH_ESCORT_DMG, bestEscortIdx, -1, escort.role);
  }
}
