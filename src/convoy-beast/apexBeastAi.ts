import {
  type ApexBeastState,
  type ConvoyVehicleState,
  type FixedTickContext,
  type WorldState,
  clamp,
  emitEvent,
  lerp,
  wrapAngleRad
} from '../../contracts';
import { createScratchSplineSample, sampleHighwaySpline } from './highwaySpline';

const scratchBeastSample = createScratchSplineSample();

const ROOF_LATCHED_MS = 900;
const STALKING_DURATION_MS = 1000;
const TELEGRAPH_SLAM_MS = 700;
const TELEGRAPH_ARC_MS = 850;
const STRIKE_SLAM_MS = 160;
const STRIKE_ARC_MS = 200;
const RECOVER_VULNERABLE_MS = 900;
const ROOF_HEIGHT_OFFSET_M = 0.1;

export function createInitialBeastState(): ApexBeastState {
  sampleHighwaySpline(1150, scratchBeastSample);
  const lateralOffset = 6.0;
  return {
    species: 'VOLTAIC_KRAKEN_HOUND',
    state: 'DORMANT_SPOOR',
    stateTimerMs: 0,
    strikeAppliedInWindow: false,
    pos: {
      x: scratchBeastSample.pos.x + scratchBeastSample.right.x * lateralOffset,
      y: 0,
      z: scratchBeastSample.pos.z + scratchBeastSample.right.z * lateralOffset
    },
    vel: { x: 0, y: 0, z: 0 },
    roofLocalPos: { x: 0, y: 0, z: 3.5 },
    onTankerRoof: false,
    yaw: wrapAngleRad(scratchBeastSample.yaw + Math.PI),
    hp: 320,
    maxHp: 320,
    glandSevered: false,
    armorMultiplier: 1.0,
    armorMeltTimerSec: 0,
    frenziedTimerSec: 0,
    anchoredTimerSec: 0,
    telegraphKind: 'NONE',
    attackCycleIdx: 0
  };
}

function syncBeastToTankerRoof(beast: ApexBeastState, tanker: ConvoyVehicleState, world: WorldState): void {
  const minX = -tanker.deckHalfWidthM + 0.5;
  const maxX = tanker.deckHalfWidthM - 0.5;
  const minZ = -tanker.deckHalfLengthM + 0.8;
  const maxZ = tanker.deckHalfLengthM - 0.8;
  beast.roofLocalPos.x = clamp(beast.roofLocalPos.x, minX, maxX);
  beast.roofLocalPos.z = clamp(beast.roofLocalPos.z, minZ, maxZ);
  beast.roofLocalPos.y = 0;

  beast.pos.x =
    tanker.pos.x + tanker.right.x * beast.roofLocalPos.x + tanker.forward.x * beast.roofLocalPos.z;
  beast.pos.y = tanker.pos.y + tanker.deckHeightM + ROOF_HEIGHT_OFFSET_M + beast.roofLocalPos.y;
  beast.pos.z =
    tanker.pos.z + tanker.right.z * beast.roofLocalPos.x + tanker.forward.z * beast.roofLocalPos.z;

  beast.vel.x = tanker.vel.x;
  beast.vel.y = tanker.vel.y;
  beast.vel.z = tanker.vel.z;

  if (world.stalker.posture === 'BOARDED_ROOF') {
    const localDx = world.stalker.roofLocalPos.x - beast.roofLocalPos.x;
    const localDz = world.stalker.roofLocalPos.z - beast.roofLocalPos.z;
    if (localDx * localDx + localDz * localDz > 1e-4) {
      const worldDx = tanker.right.x * localDx + tanker.forward.x * localDz;
      const worldDz = tanker.right.z * localDx + tanker.forward.z * localDz;
      beast.yaw = Math.atan2(worldDx, worldDz);
      return;
    }
  }
  beast.yaw = wrapAngleRad(tanker.yaw + Math.PI);
}

function latchBeastOntoRoof(beast: ApexBeastState): void {
  beast.state = 'ROOF_LATCHED';
  beast.stateTimerMs = ROOF_LATCHED_MS;
  beast.onTankerRoof = true;
  beast.roofLocalPos.x = 0;
  beast.roofLocalPos.y = 0;
  beast.roofLocalPos.z = 3.8;
  beast.telegraphKind = 'NONE';
  beast.strikeAppliedInWindow = false;
}

export function stepApexBeast(world: WorldState, ctx: FixedTickContext): void {
  const beast = world.beast;
  const tanker = world.convoy.length > 0 ? world.convoy[0] : undefined;
  const dt = ctx.dt;
  const dtMs = ctx.dtMs;

  if (beast.hp <= 0 || beast.state === 'SLAIN_HARVESTABLE') {
    beast.hp = 0;
    beast.state = 'SLAIN_HARVESTABLE';
    beast.telegraphKind = 'NONE';
    if (beast.onTankerRoof && tanker) {
      syncBeastToTankerRoof(beast, tanker, world);
    }
    return;
  }

  if (beast.anchoredTimerSec > 0) {
    beast.anchoredTimerSec = Math.max(0, beast.anchoredTimerSec - dt);
  }
  if (beast.armorMeltTimerSec > 0) {
    beast.armorMeltTimerSec = Math.max(0, beast.armorMeltTimerSec - dt);
    if (beast.armorMeltTimerSec <= 0) {
      beast.armorMultiplier = 1.0;
    }
  }
  if (beast.frenziedTimerSec > 0) {
    beast.frenziedTimerSec = Math.max(0, beast.frenziedTimerSec - dt);
  }

  if (world.harpoon.status === 'LATCHED_BEAST') {
    beast.anchoredTimerSec = Math.max(beast.anchoredTimerSec, 2.5);
  }

  if (world.quest.phase !== 'ACT1_FORENSIC_PREP' && beast.state === 'DORMANT_SPOOR') {
    if (world.quest.phase === 'ACT2_ROOF_DUEL') {
      latchBeastOntoRoof(beast);
    } else {
      beast.state = 'STALKING_CONVOY';
      beast.stateTimerMs = STALKING_DURATION_MS;
      beast.telegraphKind = 'NONE';
    }
  }

  switch (beast.state) {
    case 'DORMANT_SPOOR': {
      beast.onTankerRoof = false;
      beast.vel.x = 0;
      beast.vel.y = 0;
      beast.vel.z = 0;
      beast.telegraphKind = 'NONE';
      break;
    }

    case 'STALKING_CONVOY': {
      beast.onTankerRoof = false;
      beast.telegraphKind = 'NONE';
      beast.stateTimerMs -= dtMs;
      if (tanker) {
        const targetX = tanker.pos.x + tanker.right.x * 11.0 - tanker.forward.x * 14.0;
        const targetZ = tanker.pos.z + tanker.right.z * 11.0 - tanker.forward.z * 14.0;
        const followT = 1 - Math.exp(-3.0 * dt);
        beast.pos.x = lerp(beast.pos.x, targetX, followT);
        beast.pos.y = 0;
        beast.pos.z = lerp(beast.pos.z, targetZ, followT);
        beast.vel.x = tanker.vel.x;
        beast.vel.y = 0;
        beast.vel.z = tanker.vel.z;
        beast.yaw = tanker.yaw;
      }
      if (beast.stateTimerMs <= 0 || world.quest.phase === 'ACT2_ROOF_DUEL') {
        latchBeastOntoRoof(beast);
      }
      break;
    }

    case 'ROOF_LATCHED': {
      beast.onTankerRoof = true;
      beast.telegraphKind = 'NONE';
      beast.stateTimerMs -= dtMs;
      if (beast.stateTimerMs <= 0) {
        if ((beast.attackCycleIdx & 1) === 0) {
          beast.state = 'TELEGRAPH_SLAM';
          beast.stateTimerMs = TELEGRAPH_SLAM_MS;
          beast.telegraphKind = 'SLAM';
        } else {
          beast.state = 'TELEGRAPH_VOLTAIC_ARC';
          beast.stateTimerMs = TELEGRAPH_ARC_MS;
          beast.telegraphKind = 'VOLTAIC_ARC';
        }
        beast.attackCycleIdx++;
        beast.strikeAppliedInWindow = false;
      }
      break;
    }

    case 'TELEGRAPH_SLAM': {
      beast.onTankerRoof = true;
      beast.telegraphKind = 'SLAM';
      beast.stateTimerMs -= dtMs;
      if (beast.stateTimerMs <= 0) {
        beast.state = 'STRIKE_SLAM';
        beast.stateTimerMs = STRIKE_SLAM_MS;
        beast.strikeAppliedInWindow = false;
        emitEvent(world.events, 'BEAST_STRIKE_STALKER', ctx.tick, 26, 0, -1, 'PHYSICAL');
        beast.strikeAppliedInWindow = true;
      }
      break;
    }

    case 'TELEGRAPH_VOLTAIC_ARC': {
      beast.onTankerRoof = true;
      beast.telegraphKind = 'VOLTAIC_ARC';
      beast.stateTimerMs -= dtMs;
      if (beast.stateTimerMs <= 0) {
        beast.state = 'STRIKE_VOLTAIC_ARC';
        beast.stateTimerMs = STRIKE_ARC_MS;
        beast.strikeAppliedInWindow = false;
        emitEvent(world.events, 'BEAST_STRIKE_STALKER', ctx.tick, 34, 0, -1, 'VOLTAIC');
        beast.strikeAppliedInWindow = true;
      }
      break;
    }

    case 'STRIKE_SLAM': {
      beast.onTankerRoof = true;
      beast.telegraphKind = 'SLAM';
      if (!beast.strikeAppliedInWindow) {
        beast.strikeAppliedInWindow = true;
        emitEvent(world.events, 'BEAST_STRIKE_STALKER', ctx.tick, 26, 0, -1, 'PHYSICAL');
      }
      beast.stateTimerMs -= dtMs;
      if (beast.stateTimerMs <= 0) {
        beast.state = 'RECOVER_VULNERABLE';
        beast.stateTimerMs = RECOVER_VULNERABLE_MS;
        beast.telegraphKind = 'NONE';
      }
      break;
    }

    case 'STRIKE_VOLTAIC_ARC': {
      beast.onTankerRoof = true;
      beast.telegraphKind = 'VOLTAIC_ARC';
      if (!beast.strikeAppliedInWindow) {
        beast.strikeAppliedInWindow = true;
        emitEvent(world.events, 'BEAST_STRIKE_STALKER', ctx.tick, 34, 0, -1, 'VOLTAIC');
      }
      beast.stateTimerMs -= dtMs;
      if (beast.stateTimerMs <= 0) {
        beast.state = 'RECOVER_VULNERABLE';
        beast.stateTimerMs = RECOVER_VULNERABLE_MS;
        beast.telegraphKind = 'NONE';
      }
      break;
    }

    case 'RECOVER_VULNERABLE': {
      beast.onTankerRoof = true;
      beast.telegraphKind = 'NONE';
      beast.stateTimerMs -= dtMs;
      if (beast.stateTimerMs <= 0) {
        beast.state = 'ROOF_LATCHED';
        beast.stateTimerMs = ROOF_LATCHED_MS;
        beast.strikeAppliedInWindow = false;
      }
      break;
    }

    case 'STAGGERED': {
      beast.telegraphKind = 'NONE';
      beast.stateTimerMs -= dtMs;
      if (beast.stateTimerMs <= 0) {
        beast.state = 'RECOVER_VULNERABLE';
        beast.stateTimerMs = RECOVER_VULNERABLE_MS;
      }
      break;
    }

    case 'HARPOON_ANCHORED': {
      beast.telegraphKind = 'NONE';
      beast.stateTimerMs -= dtMs;
      if (beast.anchoredTimerSec <= 0 && beast.stateTimerMs <= 0) {
        beast.state = 'RECOVER_VULNERABLE';
        beast.stateTimerMs = RECOVER_VULNERABLE_MS;
      }
      break;
    }
  }

  if (beast.onTankerRoof && tanker) {
    syncBeastToTankerRoof(beast, tanker, world);
  }
}
