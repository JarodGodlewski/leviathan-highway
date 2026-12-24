import {
  type ArmorPlateSlot,
  type ArmorPlateState,
  type ConvoyVehicleState,
  type FixedTickContext,
  HIGHWAY_LOOP_LENGTH_M,
  HURRICANE_END_S,
  type HighwayPillar,
  SEA_WALL_GATE_S,
  type SpoorNode,
  type WeatherState,
  type WorldState,
  clamp,
  lerp,
  wrapAngleRad
} from '../../contracts';
import {
  createScratchSplineSample,
  sampleHighwaySpline,
  signedSplineDelta,
  wrapSplineS
} from './highwaySpline';

const scratchPrevSample = createScratchSplineSample();
const scratchNextSample = createScratchSplineSample();
const scratchWeatherSample = createScratchSplineSample();

const MAX_YAW_OFFSET_RAD = 0.55;
const PLATE_GRAVITY_MPS2 = 18.0;
const PLATE_GROUND_Y = 0.25;
const ESCORT_FIRE_RANGE_SQ = 40 * 40;
const INTERCEPTOR_FIRE_RANGE_SQ = 32 * 32;
const FRENZIED_BEAST_RANGE_SQ = 55 * 55;

function applyVehicleTransform(v: ConvoyVehicleState, yawOffsetRad: number): void {
  sampleHighwaySpline(v.splineS, scratchNextSample);
  const clampedOffset = clamp(yawOffsetRad, -MAX_YAW_OFFSET_RAD, MAX_YAW_OFFSET_RAD);
  const yaw = wrapAngleRad(scratchNextSample.yaw + clampedOffset);

  v.pos.x = scratchNextSample.pos.x + scratchNextSample.right.x * v.lateralOffsetM;
  v.pos.y = 0;
  v.pos.z = scratchNextSample.pos.z + scratchNextSample.right.z * v.lateralOffsetM;

  v.yaw = yaw;
  v.forward.x = Math.sin(yaw);
  v.forward.y = 0;
  v.forward.z = Math.cos(yaw);
  v.right.x = Math.cos(yaw);
  v.right.y = 0;
  v.right.z = -Math.sin(yaw);

  v.vel.x = scratchNextSample.tangent.x * v.speedMps;
  v.vel.y = 0;
  v.vel.z = scratchNextSample.tangent.z * v.speedMps;
}

function syncAttachedPlates(v: ConvoyVehicleState): void {
  const plates = v.plates;
  for (let i = 0; i < plates.length; i++) {
    const p = plates[i];
    if (p.detached) {
      continue;
    }
    p.worldPos.x = v.pos.x + v.right.x * p.localOffset.x + v.forward.x * p.localOffset.z;
    p.worldPos.y = v.pos.y + p.localOffset.y;
    p.worldPos.z = v.pos.z + v.right.z * p.localOffset.x + v.forward.z * p.localOffset.z;
    p.worldVel.x = v.vel.x;
    p.worldVel.y = v.vel.y;
    p.worldVel.z = v.vel.z;
  }
}

function integrateDetachedPlates(v: ConvoyVehicleState, dt: number): void {
  const plates = v.plates;
  const airDrag = Math.exp(-0.55 * dt);
  const groundFriction = Math.exp(-3.5 * dt);
  for (let i = 0; i < plates.length; i++) {
    const p = plates[i];
    if (!p.detached) {
      continue;
    }
    p.worldVel.y -= PLATE_GRAVITY_MPS2 * dt;
    p.worldPos.x += p.worldVel.x * dt;
    p.worldPos.y += p.worldVel.y * dt;
    p.worldPos.z += p.worldVel.z * dt;
    p.worldVel.x *= airDrag;
    p.worldVel.z *= airDrag;

    if (p.worldPos.y <= PLATE_GROUND_Y) {
      p.worldPos.y = PLATE_GROUND_Y;
      if (p.worldVel.y < -1.5) {
        p.worldVel.y = -p.worldVel.y * 0.32;
        p.worldVel.x *= 0.72;
        p.worldVel.z *= 0.72;
      } else {
        p.worldVel.y = 0;
        p.worldVel.x *= groundFriction;
        p.worldVel.z *= groundFriction;
      }
    }
  }
}

function makePlate(
  id: number,
  slot: ArmorPlateSlot,
  lx: number,
  ly: number,
  lz: number,
  breakForceN: number
): ArmorPlateState {
  return {
    id,
    slot,
    localOffset: { x: lx, y: ly, z: lz },
    worldPos: { x: 0, y: ly, z: 0 },
    worldVel: { x: 0, y: 0, z: 0 },
    breakForceN,
    armorIntegrity: 1,
    detached: false
  };
}

export function createInitialConvoyVehicles(): ConvoyVehicleState[] {
  const tanker: ConvoyVehicleState = {
    id: 0,
    role: 'ICHOR_TANKER',
    splineS: 1265,
    lateralOffsetM: 0,
    targetSpeedMps: 42,
    speedMps: 38,
    pos: { x: 0, y: 0, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    forward: { x: 0, y: 0, z: 1 },
    right: { x: 1, y: 0, z: 0 },
    yaw: 0,
    angularVelY: 0,
    hp: 600,
    maxHp: 600,
    deckHalfWidthM: 3.1,
    deckHalfLengthM: 9.2,
    deckHeightM: 3.5,
    frenziedTimerSec: 0,
    disabled: false,
    hijacked: false,
    fireCooldownSec: 0,
    plates: [
      makePlate(0, 'LEFT_VALVE', -3.2, 2.0, 2.2, 26000),
      makePlate(1, 'RIGHT_VALVE', 3.2, 2.0, 2.2, 26000),
      makePlate(2, 'CAB_SHIELD', 0.0, 2.0, 9.4, 30000),
      makePlate(3, 'REAR_COUPLING', 0.0, 2.0, -9.4, 26000)
    ]
  };

  const escortLeft: ConvoyVehicleState = {
    id: 1,
    role: 'CARTEL_ESCORT',
    splineS: 1295,
    lateralOffsetM: -8.5,
    targetSpeedMps: 43,
    speedMps: 38,
    pos: { x: 0, y: 0, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    forward: { x: 0, y: 0, z: 1 },
    right: { x: 1, y: 0, z: 0 },
    yaw: 0,
    angularVelY: 0,
    hp: 180,
    maxHp: 180,
    deckHalfWidthM: 1.3,
    deckHalfLengthM: 2.6,
    deckHeightM: 1.9,
    frenziedTimerSec: 0,
    disabled: false,
    hijacked: false,
    fireCooldownSec: 1.2,
    plates: []
  };

  const escortRight: ConvoyVehicleState = {
    id: 2,
    role: 'CARTEL_ESCORT',
    splineS: 1230,
    lateralOffsetM: 9.0,
    targetSpeedMps: 43,
    speedMps: 38,
    pos: { x: 0, y: 0, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    forward: { x: 0, y: 0, z: 1 },
    right: { x: 1, y: 0, z: 0 },
    yaw: 0,
    angularVelY: 0,
    hp: 180,
    maxHp: 180,
    deckHalfWidthM: 1.3,
    deckHalfLengthM: 2.6,
    deckHeightM: 1.9,
    frenziedTimerSec: 0,
    disabled: false,
    hijacked: false,
    fireCooldownSec: 2.0,
    plates: []
  };

  const interceptorA: ConvoyVehicleState = {
    id: 3,
    role: 'HEAT_INTERCEPTOR',
    splineS: 1185,
    lateralOffsetM: -10.5,
    targetSpeedMps: 48,
    speedMps: 0,
    pos: { x: 0, y: 0, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    forward: { x: 0, y: 0, z: 1 },
    right: { x: 1, y: 0, z: 0 },
    yaw: 0,
    angularVelY: 0,
    hp: 150,
    maxHp: 150,
    deckHalfWidthM: 1.2,
    deckHalfLengthM: 2.4,
    deckHeightM: 1.6,
    frenziedTimerSec: 0,
    disabled: true,
    hijacked: false,
    fireCooldownSec: 1.5,
    plates: []
  };

  const interceptorB: ConvoyVehicleState = {
    id: 4,
    role: 'HEAT_INTERCEPTOR',
    splineS: 1170,
    lateralOffsetM: 10.5,
    targetSpeedMps: 50,
    speedMps: 0,
    pos: { x: 0, y: 0, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    forward: { x: 0, y: 0, z: 1 },
    right: { x: 1, y: 0, z: 0 },
    yaw: 0,
    angularVelY: 0,
    hp: 150,
    maxHp: 150,
    deckHalfWidthM: 1.2,
    deckHalfLengthM: 2.4,
    deckHeightM: 1.6,
    frenziedTimerSec: 0,
    disabled: true,
    hijacked: false,
    fireCooldownSec: 2.2,
    plates: []
  };

  const vehicles: ConvoyVehicleState[] = [
    tanker,
    escortLeft,
    escortRight,
    interceptorA,
    interceptorB
  ];

  for (let i = 0; i < vehicles.length; i++) {
    applyVehicleTransform(vehicles[i], 0);
    syncAttachedPlates(vehicles[i]);
  }
  return vehicles;
}

export function createInitialPillars(): HighwayPillar[] {
  const pillars: HighwayPillar[] = [];
  for (let i = 0; i < 16; i++) {
    const s = 1200 + i * 200;
    const side = i % 2 === 0 ? -1 : 1;
    const lateralOffset = side * 21.5;
    sampleHighwaySpline(s, scratchNextSample);
    pillars.push({
      id: i,
      pos: {
        x: scratchNextSample.pos.x + scratchNextSample.right.x * lateralOffset,
        y: 0,
        z: scratchNextSample.pos.z + scratchNextSample.right.z * lateralOffset
      },
      radiusM: 1.8,
      heightM: 14
    });
  }
  return pillars;
}

export function createInitialSpoorNodes(): SpoorNode[] {
  const configs: ReadonlyArray<{
    id: number;
    s: number;
    lateralOffset: number;
    clueType: SpoorNode['clueType'];
    diagnosisLabel: string;
  }> = [
    {
      id: 0,
      s: 1120,
      lateralOffset: -5.5,
      clueType: 'ELECTRO_MUCUS',
      diagnosisLabel: 'Voltaic Kraken-Hound spoor: ionized brine mucus'
    },
    {
      id: 1,
      s: 1132,
      lateralOffset: 4.5,
      clueType: 'CARAPACE_GOUGE',
      diagnosisLabel: '4-claw trench gouge: vulnerable to Thermite Oil'
    },
    {
      id: 2,
      s: 1142,
      lateralOffset: -3.0,
      clueType: 'ICHOR_MANIFEST',
      diagnosisLabel: 'Convoy route manifest: Tanker entering Rift-Hurricane'
    }
  ];

  const nodes: SpoorNode[] = [];
  for (let i = 0; i < configs.length; i++) {
    const cfg = configs[i];
    sampleHighwaySpline(cfg.s, scratchNextSample);
    nodes.push({
      id: cfg.id,
      clueType: cfg.clueType,
      pos: {
        x: scratchNextSample.pos.x + scratchNextSample.right.x * cfg.lateralOffset,
        y: 0,
        z: scratchNextSample.pos.z + scratchNextSample.right.z * cfg.lateralOffset
      },
      inspected: false,
      diagnosisLabel: cfg.diagnosisLabel
    });
  }
  return nodes;
}

export function createInitialWeatherState(): WeatherState {
  return {
    biome: 'SEA_WALL_GATE',
    inHurricane: false,
    stormIntensity: 0.15,
    windVec: { x: 2.0, y: 0, z: -0.5 },
    lateralGripMult: 1.0,
    visibilityM: 600,
    lightningFlash: 0,
    lightningTimerSec: 2.5
  };
}

export function stepWeather(world: WorldState, ctx: FixedTickContext): void {
  const weather = world.weather;
  const dt = ctx.dt;
  const activeS = wrapSplineS(
    world.activeProtagonist === 'LUX'
      ? world.rig.splineS
      : world.convoy.length > 0
        ? world.convoy[0].splineS
        : world.rig.splineS
  );

  const inSeaWall = activeS >= 1060 && activeS < 1260;
  const inSaltTrench = activeS >= SEA_WALL_GATE_S && activeS < HURRICANE_END_S;
  if (inSaltTrench) {
    weather.inHurricane = true;
    weather.biome = inSeaWall ? 'SEA_WALL_GATE' : 'SALT_TRENCH';
    weather.stormIntensity = lerp(weather.stormIntensity, 1.0, 1 - Math.exp(-1.1 * dt));
    weather.lateralGripMult = lerp(1.0, world.tuning.hurricaneGripMult, weather.stormIntensity);
  } else {
    weather.inHurricane = false;
    weather.biome = inSeaWall ? 'SEA_WALL_GATE' : 'ISLA_VICE';
    weather.stormIntensity = lerp(weather.stormIntensity, 0.08, 1 - Math.exp(-1.2 * dt));
    weather.lateralGripMult = lerp(weather.lateralGripMult, 1.0, 1 - Math.exp(-2.0 * dt));
  }

  weather.visibilityM = lerp(600, 165, weather.stormIntensity);

  sampleHighwaySpline(activeS, scratchWeatherSample);
  const gust =
    (0.65 + 0.35 * Math.sin(ctx.elapsedSec * 1.15) + 0.2 * Math.sin(ctx.elapsedSec * 2.9)) *
    weather.stormIntensity;
  const crossWindSpeed = 24.0 * gust;
  const headWindSpeed = 6.0 * weather.stormIntensity;
  weather.windVec.x =
    scratchWeatherSample.right.x * crossWindSpeed - scratchWeatherSample.tangent.x * headWindSpeed;
  weather.windVec.y = 0;
  weather.windVec.z =
    scratchWeatherSample.right.z * crossWindSpeed - scratchWeatherSample.tangent.z * headWindSpeed;

  weather.lightningFlash = Math.max(0, weather.lightningFlash - dt * 4.5);
  if (weather.inHurricane) {
    weather.lightningTimerSec -= dt;
    if (weather.lightningTimerSec <= 0) {
      weather.lightningFlash = 1.0;
      const wave = 0.5 + 0.5 * Math.sin(ctx.elapsedSec * 7.13 + ctx.tick * 0.37);
      weather.lightningTimerSec = 2.8 + 2.4 * wave;
    }
  } else if (weather.lightningTimerSec < 2.0) {
    weather.lightningTimerSec = 2.0;
  }
}

function distSq3(ax: number, ay: number, az: number, bx: number, by: number, bz: number): number {
  const dx = ax - bx;
  const dy = ay - by;
  const dz = az - bz;
  return dx * dx + dy * dy + dz * dz;
}

function stepVehicleMotion(v: ConvoyVehicleState, dt: number, yawSpringRate: number): void {
  sampleHighwaySpline(v.splineS, scratchPrevSample);
  let yawOffset = wrapAngleRad(v.yaw - scratchPrevSample.yaw);

  v.splineS = wrapSplineS(v.splineS + v.speedMps * dt);
  v.angularVelY *= Math.exp(-3.5 * dt);
  yawOffset = clamp(yawOffset + v.angularVelY * dt, -MAX_YAW_OFFSET_RAD, MAX_YAW_OFFSET_RAD);
  yawOffset *= Math.exp(-yawSpringRate * dt);

  applyVehicleTransform(v, yawOffset);
}

function applyFrenziedChipDamage(v: ConvoyVehicleState, world: WorldState): void {
  const beast = world.beast;
  const tanker = world.convoy[0];
  if (
    beast.hp > 0 &&
    beast.state !== 'SLAIN_HARVESTABLE' &&
    beast.state !== 'DORMANT_SPOOR' &&
    distSq3(v.pos.x, v.pos.y, v.pos.z, beast.pos.x, beast.pos.y, beast.pos.z) <= FRENZIED_BEAST_RANGE_SQ
  ) {
    beast.hp = Math.max(1, beast.hp - 6);
  } else if (tanker && v.id !== 0 && !tanker.disabled) {
    tanker.hp = Math.max(0, tanker.hp - 6);
  }
  v.fireCooldownSec = 2.0;
}

export function stepConvoyVehicles(world: WorldState, ctx: FixedTickContext): void {
  const convoy = world.convoy;
  if (convoy.length === 0) {
    return;
  }
  const dt = ctx.dt;
  const tanker = convoy[0];
  const cooldownRate = world.rig.mountedTrophy === 'KRAKEN_HOUND_HEAD' ? 0.5 : 1.0;

  // Vehicle 0: lead ICHOR_TANKER
  if (tanker.hp <= 0) {
    tanker.hp = 0;
    tanker.disabled = true;
  }
  if (tanker.frenziedTimerSec > 0) {
    tanker.frenziedTimerSec = Math.max(0, tanker.frenziedTimerSec - dt);
  }
  if (tanker.fireCooldownSec > 0) {
    tanker.fireCooldownSec = Math.max(0, tanker.fireCooldownSec - dt * cooldownRate);
  }

  let tankerTargetSpeed: number;
  if (tanker.disabled) {
    tankerTargetSpeed = 0;
  } else if (tanker.hijacked) {
    tankerTargetSpeed = clamp(world.rig.speedMps, 0, 32);
  } else if (tanker.splineS >= SEA_WALL_GATE_S && tanker.splineS < HURRICANE_END_S) {
    const gap = signedSplineDelta(world.rig.splineS, tanker.splineS);
    tankerTargetSpeed =
      world.quest.phase === 'ACT2_HURRICANE_INTERCEPT' && gap > 85 ? 36.0 : 53.6;
  } else {
    tankerTargetSpeed = 42.0;
  }
  if (tanker.frenziedTimerSec > 0) {
    tankerTargetSpeed *= 0.85;
  }
  tanker.targetSpeedMps = tankerTargetSpeed;
  tanker.speedMps = lerp(tanker.speedMps, tanker.targetSpeedMps, 1 - Math.exp(-1.4 * dt));
  tanker.lateralOffsetM *= Math.exp(-0.45 * dt);

  stepVehicleMotion(tanker, dt, 1.4);
  syncAttachedPlates(tanker);
  integrateDetachedPlates(tanker, dt);

  // Remaining convoy vehicles: escorts & dynamic heat interceptors
  for (let i = 1; i < convoy.length; i++) {
    const v = convoy[i];

    if (v.role === 'CARTEL_ESCORT') {
      if (v.hp <= 0) {
        v.hp = 0;
        v.disabled = true;
      }
      if (v.disabled) {
        v.targetSpeedMps = 0;
        v.speedMps *= Math.exp(-2.5 * dt);
        stepVehicleMotion(v, dt, 2.2);
        syncAttachedPlates(v);
        integrateDetachedPlates(v, dt);
        continue;
      }

      const desiredOffsetS = v.id === 1 ? 30 : -35;
      const targetS = wrapSplineS(tanker.splineS + desiredOffsetS);
      const dS = signedSplineDelta(v.splineS, targetS);
      v.targetSpeedMps = clamp(tanker.speedMps + dS * 0.45, 0, 62);
      v.speedMps = lerp(v.speedMps, v.targetSpeedMps, 1 - Math.exp(-2.0 * dt));
      stepVehicleMotion(v, dt, 2.2);

      v.fireCooldownSec = Math.max(0, v.fireCooldownSec - dt * cooldownRate);
      if (v.frenziedTimerSec > 0) {
        v.frenziedTimerSec = Math.max(0, v.frenziedTimerSec - dt);
        if (v.fireCooldownSec <= 0) {
          applyFrenziedChipDamage(v, world);
        }
      } else if (
        v.fireCooldownSec <= 0 &&
        distSq3(v.pos.x, v.pos.y, v.pos.z, world.rig.pos.x, world.rig.pos.y, world.rig.pos.z) <=
          ESCORT_FIRE_RANGE_SQ
      ) {
        world.rig.chassisHp = Math.max(0, world.rig.chassisHp - 4);
        v.fireCooldownSec = 3.2;
      }
    } else if (v.role === 'HEAT_INTERCEPTOR') {
      const requiredStars = v.id === 3 ? 2 : 4;
      const shouldBeActive = v.hp > 0 && world.heat.stars >= requiredStars;
      if (!shouldBeActive) {
        v.disabled = true;
        v.speedMps = 0;
        continue;
      }

      if (v.disabled) {
        v.disabled = false;
        const spawnLagS = v.id === 3 ? 48 : 65;
        v.splineS = wrapSplineS(world.rig.splineS - spawnLagS);
        v.lateralOffsetM = v.id === 3 ? -10.5 : 10.5;
        v.speedMps = clamp(world.rig.speedMps * 0.9, 24, 52);
        v.angularVelY = 0;
        applyVehicleTransform(v, 0);
      }

      const desiredLagS = v.id === 3 ? -16 : -24;
      const targetS = wrapSplineS(world.rig.splineS + desiredLagS);
      const dS = signedSplineDelta(v.splineS, targetS);
      v.targetSpeedMps = clamp(world.rig.speedMps + dS * 0.65, 18, 64);
      v.speedMps = lerp(v.speedMps, v.targetSpeedMps, 1 - Math.exp(-2.4 * dt));
      stepVehicleMotion(v, dt, 2.6);

      v.fireCooldownSec = Math.max(0, v.fireCooldownSec - dt * cooldownRate);
      if (v.frenziedTimerSec > 0) {
        v.frenziedTimerSec = Math.max(0, v.frenziedTimerSec - dt);
        if (v.fireCooldownSec <= 0) {
          applyFrenziedChipDamage(v, world);
        }
      } else if (
        v.fireCooldownSec <= 0 &&
        distSq3(v.pos.x, v.pos.y, v.pos.z, world.rig.pos.x, world.rig.pos.y, world.rig.pos.z) <=
          INTERCEPTOR_FIRE_RANGE_SQ
      ) {
        world.rig.chassisHp = Math.max(0, world.rig.chassisHp - 3);
        v.fireCooldownSec = 2.8;
      }
    }

    syncAttachedPlates(v);
    integrateDetachedPlates(v, dt);
  }

  // Defensive wrap guard in case external scripts shift splineS past bounds.
  for (let i = 0; i < convoy.length; i++) {
    const s = convoy[i].splineS;
    if (s < 0 || s >= HIGHWAY_LOOP_LENGTH_M) {
      convoy[i].splineS = wrapSplineS(s);
    }
  }
}
