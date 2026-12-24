import {
  clamp,
  emitEvent,
  nextRandInt,
  type CloutEvent,
  type CloutFeedState,
  type FixedTickContext,
  type HeatDirectorState,
  type HeatStar,
  type WorldState,
  type XorShift32State
} from '../../contracts';

const CLOUT_CAPACITY = 16;
const MAX_HEAT_SCORE = 1000;
const GETAWAY_HEAT_FLOOR = 120;
const TANKER_HIJACK_HEAT_FLOOR = 240;
const DRIFT_MIN_MPH = 75;
const HOT_SWAP_MIN_MPH = 60;
const DRIFT_POST_COOLDOWN_SEC = 4.0;
const EVENT_POST_COOLDOWN_SEC = 0.6;
const HEAT_DELTA_PLATE_RIPPED = 38;
const HEAT_DELTA_BEAST_DISMEMBERED = 48;
const HEAT_DELTA_BEAST_SLAIN = 55;
const HEAT_DELTA_HOT_SWAP = 6;
const HEAT_DELTA_DRIFT = 14;
const NOTORIETY_HOT_SWAP = 8;

const HEAT_TIER_LABELS: readonly string[] = [
  'CLEAR',
  'Corrupt Vice PD',
  'Spike Strips & Bayou Airboats',
  'Cartel Hit-Squads',
  'Corporate War-Rig Interceptors',
  'Mutagen Hunter Kill-Teams',
  'Full Sea-Wall Harpoon Lockdown'
];

const PLATE_HANDLES: readonly string[] = [
  '@vice_dashcam',
  '@causeway_drone',
  '@gulf_scanner',
  '@saltwire_live'
];

const PLATE_CAPTIONS: readonly string[] = [
  'RIG JUST TORE A STEEL VALVE RIGHT OFF AN ICHOR TANKER',
  'HARPOON SPARKS ACROSS THREE LANES ON THE CAUSEWAY',
  'CONVOYS LOSING ARMOR AT 100+ MPH IN THE SQUALL',
  'SOMEBODY CHECK IF THAT WINCH IS LEGAL'
];

const DISMEMBER_HANDLES: readonly string[] = [
  '@bayou_bioleak',
  '@reef_watch99',
  '@ichor_insider',
  '@stormchaser_fl'
];

const DISMEMBER_CAPTIONS: readonly string[] = [
  'HE SEVERED A KRAKEN-HOUND GLAND ON A MOVING ROOF',
  'ACID SPRAYING OFF THE TANKER DECK RIGHT NOW',
  'TROPHY HARVESTED AT HIGHWAY SPEED, STREAM GOING CRAZY',
  'VOLTAIC HOUND JUST LOST ITS MAIN STINGER'
];

const SLAIN_HANDLES: readonly string[] = [
  '@isla_vice_news',
  '@night_freight',
  '@dockside_tv',
  '@salt_syndicate'
];

const SLAIN_CAPTIONS: readonly string[] = [
  'APEX KRAKEN-HOUND DOWN ON THE SEVEN-MILE CAUSEWAY',
  'RIFT-STALKER JUST ENDED A HURRICANE CONVOY BEAST',
  'CLIP THIS BEFORE VICE PD SCRUBS THE FEED',
  'THE TANKER ROOF IS A SLAUGHTERHOUSE, 40K WATCHING'
];

const HIJACK_HANDLES: readonly string[] = [
  '@cartel_watch',
  '@vice_chopper4',
  '@sea_wall_ops',
  '@clout_oracle'
];

const HIJACK_CAPTIONS: readonly string[] = [
  'CODE RED: ICHOR-TANKER HIJACKED HEADING FOR ISLA VICE',
  'WAR-RIG INTERCEPTORS SCRAMBLED TO SEA-WALL GATE',
  'STOLEN CARGO CROSSING THE BRIDGE UNDER FULL LIGHTS',
  '4-STAR RESPONSE AUTHORIZED, LOCKDOWN IMMINENT'
];

const DRIFT_HANDLES: readonly string[] = [
  '@drift_bayou',
  '@nitro_v8_club',
  '@coral_runners',
  '@causeway_cams'
];

const DRIFT_CAPTIONS: readonly string[] = [
  'FURY-RIG HOLDING A 90 MPH SLIDE THROUGH CROSSWIND',
  'BLUE FLAME DRIFTING OFF THE FLOODED APRON',
  'WHO IS BEHIND THAT WHEEL, VANE OR LUX?!',
  'TIRE SMOKE MIXED WITH HURRICANE SPRAY LIVE'
];

const SWAP_HANDLES: readonly string[] = [
  '@roof_spotter',
  '@bridge_reel',
  '@vice_burners',
  '@salt_cam_live'
];

const SWAP_CAPTIONS: readonly string[] = [
  'MID-AIR TRANSFER AT HIGHWAY SPEED, UNBELIEVABLE',
  'DID THE DRIVER JUST SWAP INTO A MOVING CONVOY?!',
  'ZERO-FEAR STUNT OVER THE GUARDRAIL',
  'SOMEONE GET LUX ON THE LINE, RIG IS SELF-PILOTING'
];

// Single pre-allocated scratch struct keeps stepCloutAndHeatSystem allocation-free.
const rngScratch: XorShift32State = { seed: 1 };

function pickIndex(world: WorldState, length: number): number {
  rngScratch.seed = world.rngSeed;
  const idx = nextRandInt(rngScratch, 0, length - 1);
  world.rngSeed = rngScratch.seed;
  return idx;
}

function rollViewerCount(world: WorldState, base: number, spread: number): number {
  rngScratch.seed = world.rngSeed;
  const bonus = nextRandInt(rngScratch, 0, spread);
  world.rngSeed = rngScratch.seed;
  const mult = Number.isFinite(world.tuning.cloutWitnessMult)
    ? Math.max(0.25, world.tuning.cloutWitnessMult)
    : 1;
  return Math.round((base + bonus) * mult);
}

function computeHeatStar(heatScore: number): HeatStar {
  if (heatScore < 20) return 0;
  if (heatScore < 70) return 1;
  if (heatScore < 130) return 2;
  if (heatScore < 200) return 3;
  if (heatScore < 290) return 4;
  if (heatScore < 400) return 5;
  return 6;
}

function pushCloutPost(
  clout: CloutFeedState,
  handle: string,
  caption: string,
  viewers: number,
  heatDelta: number
): void {
  const slot: CloutEvent = clout.items[clout.head];
  slot.handle = handle;
  slot.caption = caption;
  slot.viewers = viewers;
  slot.heatDelta = heatDelta;
  slot.ageSec = 0;
  slot.active = true;

  clout.head = (clout.head + 1) % clout.capacity;
  if (clout.count < clout.capacity) {
    clout.count++;
  }
  clout.totalViewers += viewers;
}

export function createInitialHeatState(): HeatDirectorState {
  return {
    stars: 0,
    heatScore: 0,
    notoriety: 0,
    tierLabel: HEAT_TIER_LABELS[0],
    seaWallLockdown: false,
    activeUnitsCount: 0,
    witnessCountNearby: 0
  };
}

export function createInitialCloutFeed(): CloutFeedState {
  const items: CloutEvent[] = [];
  for (let i = 0; i < CLOUT_CAPACITY; i++) {
    items.push({
      handle: '',
      caption: '',
      viewers: 0,
      heatDelta: 0,
      ageSec: 0,
      active: false
    });
  }
  return {
    capacity: CLOUT_CAPACITY,
    items,
    head: 0,
    count: 0,
    totalViewers: 0,
    postCooldownSec: 0
  };
}

export function stepCloutAndHeatSystem(world: WorldState, ctx: FixedTickContext): void {
  const dt = Number.isFinite(ctx.dt) && ctx.dt > 0 ? ctx.dt : 0;
  const heat = world.heat;
  const clout = world.clout;
  const tuning = world.tuning;
  const ledger = world.ledger;

  const prevStars = heat.stars;
  if (!Number.isFinite(heat.heatScore)) {
    heat.heatScore = 0;
  }
  if (!Number.isFinite(heat.notoriety)) {
    heat.notoriety = 0;
  }

  for (let i = 0; i < clout.capacity; i++) {
    const item = clout.items[i];
    if (item.active) {
      item.ageSec += dt;
    }
  }
  if (clout.postCooldownSec > 0) {
    clout.postCooldownSec = Math.max(0, clout.postCooldownSec - dt);
  }

  const heatScale = Math.max(
    0,
    tuning.heatEscalationMult * tuning.cloutWitnessMult * ledger.cloutHeatMult
  );
  const safeHeatScale = Number.isFinite(heatScale) ? heatScale : 1;

  let hadHeatEvent = false;
  let shouldEmitCloutSpike = false;

  // Read events ending before head without mutating the bus until after the scan.
  const bus = world.events;
  const cap = bus.capacity;
  const evCount = bus.count;
  const start = (bus.head - evCount + cap) % cap;

  for (let i = 0; i < evCount; i++) {
    const ev = bus.events[(start + i) % cap];
    switch (ev.type) {
      case 'ARMOR_PLATE_RIPPED': {
        const delta = HEAT_DELTA_PLATE_RIPPED * safeHeatScale;
        heat.heatScore = clamp(heat.heatScore + delta, 0, MAX_HEAT_SCORE);
        heat.notoriety += delta;
        hadHeatEvent = true;
        const pIdx = pickIndex(world, PLATE_HANDLES.length);
        const viewers = rollViewerCount(world, 3400, 4200);
        pushCloutPost(clout, PLATE_HANDLES[pIdx], PLATE_CAPTIONS[pIdx], viewers, delta);
        clout.postCooldownSec = Math.max(clout.postCooldownSec, EVENT_POST_COOLDOWN_SEC);
        break;
      }
      case 'BEAST_DISMEMBERED': {
        const delta = HEAT_DELTA_BEAST_DISMEMBERED * safeHeatScale;
        heat.heatScore = clamp(heat.heatScore + delta, 0, MAX_HEAT_SCORE);
        heat.notoriety += delta;
        hadHeatEvent = true;
        const dIdx = pickIndex(world, DISMEMBER_HANDLES.length);
        const viewers = rollViewerCount(world, 6200, 6800);
        pushCloutPost(clout, DISMEMBER_HANDLES[dIdx], DISMEMBER_CAPTIONS[dIdx], viewers, delta);
        clout.postCooldownSec = Math.max(clout.postCooldownSec, EVENT_POST_COOLDOWN_SEC);
        break;
      }
      case 'BEAST_SLAIN': {
        const delta = HEAT_DELTA_BEAST_SLAIN * safeHeatScale;
        heat.heatScore = clamp(heat.heatScore + delta, 0, MAX_HEAT_SCORE);
        heat.notoriety += delta;
        hadHeatEvent = true;
        const sIdx = pickIndex(world, SLAIN_HANDLES.length);
        const viewers = rollViewerCount(world, 11800, 12000);
        pushCloutPost(clout, SLAIN_HANDLES[sIdx], SLAIN_CAPTIONS[sIdx], viewers, delta);
        clout.postCooldownSec = Math.max(clout.postCooldownSec, EVENT_POST_COOLDOWN_SEC);
        break;
      }
      case 'TANKER_HIJACKED': {
        const beforeScore = heat.heatScore;
        heat.heatScore = clamp(Math.max(heat.heatScore, TANKER_HIJACK_HEAT_FLOOR), 0, MAX_HEAT_SCORE);
        const appliedDelta = Math.max(0, heat.heatScore - beforeScore);
        heat.notoriety += Math.max(appliedDelta, 40 * safeHeatScale);
        hadHeatEvent = true;
        shouldEmitCloutSpike = true;
        const hIdx = pickIndex(world, HIJACK_HANDLES.length);
        const viewers = rollViewerCount(world, 18500, 15000);
        pushCloutPost(clout, HIJACK_HANDLES[hIdx], HIJACK_CAPTIONS[hIdx], viewers, appliedDelta);
        clout.postCooldownSec = Math.max(clout.postCooldownSec, EVENT_POST_COOLDOWN_SEC);
        break;
      }
      case 'HOT_SWAP': {
        if (world.rig.speedMph > HOT_SWAP_MIN_MPH) {
          const delta = HEAT_DELTA_HOT_SWAP * safeHeatScale;
          heat.heatScore = clamp(heat.heatScore + delta, 0, MAX_HEAT_SCORE);
          heat.notoriety += NOTORIETY_HOT_SWAP * safeHeatScale;
          hadHeatEvent = true;
          if (clout.postCooldownSec <= 0) {
            const wIdx = pickIndex(world, SWAP_HANDLES.length);
            const viewers = rollViewerCount(world, 1800, 2400);
            pushCloutPost(clout, SWAP_HANDLES[wIdx], SWAP_CAPTIONS[wIdx], viewers, delta);
            clout.postCooldownSec = DRIFT_POST_COOLDOWN_SEC * 0.5;
          }
        }
        break;
      }
      default:
        break;
    }
  }

  if (world.rig.drifting && world.rig.speedMph > DRIFT_MIN_MPH && clout.postCooldownSec <= 0) {
    const delta = HEAT_DELTA_DRIFT * safeHeatScale;
    heat.heatScore = clamp(heat.heatScore + delta, 0, MAX_HEAT_SCORE);
    heat.notoriety += delta * 0.6;
    hadHeatEvent = true;
    const drIdx = pickIndex(world, DRIFT_HANDLES.length);
    const viewers = rollViewerCount(world, 2200, 3200);
    pushCloutPost(clout, DRIFT_HANDLES[drIdx], DRIFT_CAPTIONS[drIdx], viewers, delta);
    clout.postCooldownSec = DRIFT_POST_COOLDOWN_SEC;
  }

  const heatFloor = world.quest.phase === 'ACT3_CLOUT_GETAWAY' ? GETAWAY_HEAT_FLOOR : 0;
  if (!hadHeatEvent) {
    const decayRate = Number.isFinite(tuning.heatDecayPerSec) ? Math.max(0, tuning.heatDecayPerSec) : 0;
    heat.heatScore = Math.max(heatFloor, heat.heatScore - decayRate * dt);
  } else if (heat.heatScore < heatFloor) {
    heat.heatScore = heatFloor;
  }

  const newStars = computeHeatStar(heat.heatScore);
  heat.stars = newStars;
  heat.tierLabel = HEAT_TIER_LABELS[newStars];
  heat.seaWallLockdown = newStars === 6;
  heat.activeUnitsCount = newStars === 0 ? 0 : newStars * 2 + (newStars >= 4 ? 2 : 0);

  let baseWitnesses = 1;
  if (world.weather.biome === 'ISLA_VICE') {
    baseWitnesses = 9;
  } else if (world.weather.biome === 'SEA_WALL_GATE') {
    baseWitnesses = 5;
  }
  const speedBonus = world.rig.speedMph > 60 ? 3 : 0;
  heat.witnessCountNearby = baseWitnesses + newStars * 2 + speedBonus;

  if (shouldEmitCloutSpike) {
    emitEvent(bus, 'CLOUT_SPIKE', ctx.tick, heat.heatScore, -1, -1, 'TANKER_HIJACKED');
  }
  if (newStars !== prevStars) {
    emitEvent(bus, 'HEAT_STAR_CHANGED', ctx.tick, newStars, prevStars, -1, heat.tierLabel);
  }
}
