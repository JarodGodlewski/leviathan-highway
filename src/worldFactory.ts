import {
  clearEventBusFrame,
  clearInputOneShots,
  createDefaultInputState,
  createEventBus,
  createMutableTuning,
  type DamagePayload,
  type FixedTickContext,
  type SplineSample,
  type WorldConsequenceLedger,
  type WorldState
} from '../contracts';
import {
  createInitialBeastState,
  createInitialConvoyVehicles,
  createInitialPillars,
  createInitialSpoorNodes,
  createInitialWeatherState,
  sampleHighwaySpline,
  stepConvoyBeastSystem
} from './convoy-beast';
import {
  createInitialHarpoonState,
  createInitialRigState,
  stepRigSystem
} from './rig';
import {
  createInitialCameraState,
  createInitialLuxState,
  createInitialStalkerState,
  resolveIncomingDamageToStalker,
  stepStalkerSystem
} from './stalker';
import {
  createInitialCloutFeed,
  createInitialHeatState,
  createInitialReefBonesState,
  stepCloutAndHeatSystem
} from './tweak-hud';

const scratchSpawnSample: SplineSample = {
  s: 0,
  pos: { x: 0, y: 0, z: 0 },
  tangent: { x: 0, y: 0, z: 1 },
  right: { x: 1, y: 0, z: 0 },
  yaw: 0,
  roadHalfWidthM: 20
};

const scratchDamagePayload: DamagePayload = {
  sourceId: 0,
  targetKind: 'STALKER',
  targetIdx: 0,
  rawDamage: 0,
  damageType: 'PHYSICAL',
  canDismember: false
};

export function createInitialLedger(): WorldConsequenceLedger {
  return {
    causewayJobOutcome: 'PENDING',
    cartelPower: 50,
    communeStability: 50,
    nightclubCashChips: 500,
    ordnancePriceMult: 1.0,
    cloutHeatMult: 1.0,
    monsterMigrationInward: false,
    entries: ['Contract accepted: Seven-Mile Causeway Job.']
  };
}

export function createInitialWorldState(): WorldState {
  const rig = createInitialRigState();
  const harpoon = createInitialHarpoonState();
  const stalker = createInitialStalkerState();
  const lux = createInitialLuxState();
  const camera = createInitialCameraState();
  const convoy = createInitialConvoyVehicles();
  const pillars = createInitialPillars();
  const spoorNodes = createInitialSpoorNodes();
  const beast = createInitialBeastState();
  const weather = createInitialWeatherState();
  const clout = createInitialCloutFeed();
  const heat = createInitialHeatState();
  const reefBones = createInitialReefBonesState();

  // Place Fury-Rig and Vane at the Sea-Wall wreck beside the Act I spoor nodes (s = 1112)
  sampleHighwaySpline(1112, scratchSpawnSample);
  rig.splineS = 1112;
  rig.yaw = scratchSpawnSample.yaw;
  rig.forward.x = scratchSpawnSample.tangent.x;
  rig.forward.y = 0;
  rig.forward.z = scratchSpawnSample.tangent.z;
  rig.right.x = scratchSpawnSample.right.x;
  rig.right.y = 0;
  rig.right.z = scratchSpawnSample.right.z;
  rig.pos.x = scratchSpawnSample.pos.x - scratchSpawnSample.right.x * 5.0;
  rig.pos.y = rig.currentRideHeightM;
  rig.pos.z = scratchSpawnSample.pos.z - scratchSpawnSample.right.z * 5.0;

  lux.pos.x = rig.pos.x;
  lux.pos.y = rig.pos.y + 0.8;
  lux.pos.z = rig.pos.z;
  lux.yaw = rig.yaw;
  lux.inRig = true;
  lux.aiControl = true;

  sampleHighwaySpline(1116, scratchSpawnSample);
  stalker.pos.x = scratchSpawnSample.pos.x + scratchSpawnSample.right.x * 1.2;
  stalker.pos.y = 0;
  stalker.pos.z = scratchSpawnSample.pos.z + scratchSpawnSample.right.z * 1.2;
  stalker.yaw = scratchSpawnSample.yaw;
  stalker.posture = 'ON_FOOT';
  stalker.aiControl = false;

  camera.yaw = stalker.yaw;
  camera.pitch = 0.22;
  camera.pos.x = stalker.pos.x - Math.sin(stalker.yaw) * 8.5;
  camera.pos.y = stalker.pos.y + 4.0;
  camera.pos.z = stalker.pos.z - Math.cos(stalker.yaw) * 8.5;
  camera.target.x = stalker.pos.x;
  camera.target.y = stalker.pos.y + 1.4;
  camera.target.z = stalker.pos.z;

  return {
    activeProtagonist: 'VANE',
    hitstopFramesRemaining: 0,
    tuning: createMutableTuning(),
    rngSeed: 0x51a7beef,
    rig,
    harpoon,
    stalker,
    lux,
    camera,
    convoy,
    pillars,
    spoorNodes,
    beast,
    weather,
    clout,
    heat,
    ledger: createInitialLedger(),
    quest: {
      phase: 'ACT1_FORENSIC_PREP',
      cluesInspected: 0,
      decoctionBrewed: false,
      oilApplied: false,
      platesRipped: 0,
      beastSlain: false,
      tankerHijacked: false,
      objectiveText: 'ACT I: Inspect Sea-Wall wreck with Witch-Sight [V]',
      subObjectiveText: 'Scan spoor clues, brew Grounding Decoction & oils [G], swap to Lux [TAB]',
      bannerTimerSec: 4.0,
      bannerText: 'ACT I: THE SEVEN-MILE CAUSEWAY JOB'
    },
    reefBones,
    events: createEventBus(64),
    input: createDefaultInputState(),
    perfFps: 60,
    perfFrameMs: 16.6,
    perfFixedTickMs: 0.1,
    moralChoiceOpen: false
  };
}

let pendingStrikeCount = 0;
let pendingStrikeDamage = 0;
let pendingStrikeVoltaic = false;

export function stepWorldFixedTick(world: WorldState, ctx: FixedTickContext): void {
  const inHitstop = world.hitstopFramesRemaining > 0;

  if (!inHitstop) {
    stepRigSystem(world, ctx);

    const bus = world.events;
    const preHead = bus.head;
    const preCount = bus.count;

    stepConvoyBeastSystem(world, ctx);

    // Collect BEAST_STRIKE_STALKER emitted during stepConvoyBeastSystem without mutating ring during read
    const cap = bus.capacity;
    pendingStrikeCount = 0;
    const headDiff = (bus.head - preHead + cap) % cap;
    const added = bus.count > preCount ? bus.count - preCount : headDiff;
    for (let i = 0; i < added && i < cap; i++) {
      const ev = bus.events[(preHead + i) % cap];
      if (ev.type === 'BEAST_STRIKE_STALKER' && world.stalker.posture === 'BOARDED_ROOF') {
        pendingStrikeCount = 1;
        pendingStrikeDamage = ev.value;
        pendingStrikeVoltaic = ev.code === 'VOLTAIC';
      }
    }

    if (pendingStrikeCount > 0) {
      scratchDamagePayload.sourceId = 900;
      scratchDamagePayload.targetKind = 'STALKER';
      scratchDamagePayload.targetIdx = 0;
      scratchDamagePayload.rawDamage = pendingStrikeDamage;
      scratchDamagePayload.damageType = pendingStrikeVoltaic ? 'VOLTAIC' : 'PHYSICAL';
      scratchDamagePayload.canDismember = false;
      resolveIncomingDamageToStalker(world, scratchDamagePayload, ctx.tick);
    }
  }

  // Stalker system handles hot-swap and camera even during hitstop frames
  stepStalkerSystem(world, ctx);

  // Always process Clout/Heat so HOT_SWAP or hitstop-tick events are never dropped
  stepCloutAndHeatSystem(world, ctx);

  if (inHitstop) {
    world.hitstopFramesRemaining = Math.max(0, world.hitstopFramesRemaining - 1);
  }

  clearInputOneShots(world.input);
}

export function clearWorldFrameEvents(world: WorldState): void {
  clearEventBusFrame(world.events);
}
