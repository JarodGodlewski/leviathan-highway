import {
  clamp,
  emitEvent,
  type BioSignId,
  type DecoctionId,
  type FixedTickContext,
  type OilId,
  type StalkerState,
  type TuningConfig,
  type WorldState
} from '../../contracts/index';

const MAX_TOXICITY = 100;
const SIGN_FLASH_SEC = 0.8;
const ARC_SNAP_DAMAGE = 20;
const ARC_SNAP_STAGGER_MS = 1800;
const SLAG_FLARE_ARMOR_MULT = 1.4;
const SLAG_FLARE_MELT_SEC = 10;
const SLAG_FLARE_PLATE_DAMAGE = 0.4;
const SLAG_FLARE_RANGE_SQ = 32 * 32;
const ARC_SNAP_RANGE_SQ = 36 * 36;
const SIREN_HEX_RANGE_SQ = 65 * 65;
const KINETIC_WARD_CHARGES = 2;

function updateToxicityEffects(stalker: StalkerState, tuning: Readonly<TuningConfig>): void {
  const safeTox = clamp(stalker.toxicity, 0, MAX_TOXICITY);
  stalker.toxicity = safeTox;
  const threshold = tuning.toxicityBerserkThreshold;
  if (safeTox >= threshold) {
    stalker.berserkActive = true;
    const denom = Math.max(1, MAX_TOXICITY - threshold);
    stalker.hudWarpIntensity = clamp((safeTox - threshold) / denom, 0.2, 1.0);
  } else {
    stalker.berserkActive = false;
    stalker.hudWarpIntensity = 0;
  }
}

export function commitBeastDamage(
  world: WorldState,
  damage: number,
  tick: number,
  canDismember: boolean
): number {
  const beast = world.beast;
  if (beast.state === 'SLAIN_HARVESTABLE' || beast.state === 'DORMANT_SPOOR') {
    return 0;
  }
  const safeDamage = Number.isFinite(damage) && damage > 0 ? damage : 0;
  if (safeDamage <= 0) {
    return 0;
  }

  beast.hp = Math.max(0, beast.hp - safeDamage);
  const ratio = beast.maxHp > 0 ? beast.hp / beast.maxHp : 0;
  if (
    !beast.glandSevered &&
    ((canDismember && ratio <= world.tuning.dismemberThresholdRatio) || beast.hp <= 0)
  ) {
    beast.glandSevered = true;
    world.rig.mountedTrophy = 'KRAKEN_HOUND_HEAD';
    emitEvent(world.events, 'BEAST_DISMEMBERED', tick, beast.hp, 0, -1, 'KRAKEN_HOUND_HEAD');
  }

  if (beast.hp <= 0) {
    beast.hp = 0;
    beast.state = 'SLAIN_HARVESTABLE';
    beast.stateTimerMs = 0;
    beast.telegraphKind = 'NONE';
    beast.strikeAppliedInWindow = false;
    world.quest.beastSlain = true;
    emitEvent(world.events, 'BEAST_SLAIN', tick, 0, 0, -1, 'VOLTAIC_KRAKEN_HOUND');
  }

  return safeDamage;
}

export function brewDecoction(
  world: WorldState,
  decoction: DecoctionId,
  tick = 0
): boolean {
  const stalker = world.stalker;
  stalker.activeDecoction = decoction;
  stalker.toxicity = clamp(stalker.toxicity + world.tuning.toxicityPerDecoction, 0, MAX_TOXICITY);
  updateToxicityEffects(stalker, world.tuning);
  world.quest.decoctionBrewed = true;
  emitEvent(world.events, 'ALCHEMY_USED', tick, stalker.toxicity, 0, -1, decoction);
  return true;
}

export function applyOil(
  world: WorldState,
  oil: OilId,
  tick = 0
): boolean {
  world.stalker.activeBladeOil = oil;
  world.rig.thermiteOilActive = oil === 'THERMITE_OIL';
  world.quest.oilApplied = oil !== 'NONE';
  emitEvent(world.events, 'ALCHEMY_USED', tick, 1, 0, -1, oil);
  return true;
}

function beginCastAnimation(stalker: StalkerState, signId: BioSignId): void {
  stalker.lastCastSign = signId;
  stalker.lastCastSignTimerSec = SIGN_FLASH_SEC;
  if (stalker.action === 'IDLE') {
    stalker.action = 'CAST_SIGN';
    stalker.actionElapsedMs = 0;
    stalker.actionDurationMs = 220;
    stalker.attackHitApplied = false;
  }
}

function isBeastWithinSq(world: WorldState, maxRangeSq: number): boolean {
  const beast = world.beast;
  if (beast.state === 'SLAIN_HARVESTABLE' || beast.state === 'DORMANT_SPOOR') {
    return false;
  }
  const dx = beast.pos.x - world.stalker.pos.x;
  const dy = beast.pos.y - world.stalker.pos.y;
  const dz = beast.pos.z - world.stalker.pos.z;
  return dx * dx + dy * dy + dz * dz <= maxRangeSq;
}

function castArcSnap(world: WorldState, tick: number): void {
  const stalker = world.stalker;
  const beast = world.beast;
  stalker.signCooldowns.ARC_SNAP = world.tuning.signCooldownArcSnapSec;
  beginCastAnimation(stalker, 'ARC_SNAP');

  let dealt = 0;
  if (isBeastWithinSq(world, ARC_SNAP_RANGE_SQ)) {
    if (
      beast.state === 'TELEGRAPH_SLAM' ||
      beast.state === 'STRIKE_SLAM' ||
      beast.state === 'TELEGRAPH_VOLTAIC_ARC' ||
      beast.state === 'STRIKE_VOLTAIC_ARC' ||
      beast.state === 'ROOF_LATCHED'
    ) {
      beast.state = 'STAGGERED';
      beast.stateTimerMs = ARC_SNAP_STAGGER_MS;
      beast.telegraphKind = 'NONE';
      beast.strikeAppliedInWindow = false;
    }
    dealt = commitBeastDamage(world, ARC_SNAP_DAMAGE, tick, false);
  }
  emitEvent(world.events, 'SIGN_CAST', tick, dealt, 0, -1, 'ARC_SNAP');
}

function castSlagFlare(world: WorldState, tick: number): void {
  const stalker = world.stalker;
  const beast = world.beast;
  stalker.signCooldowns.SLAG_FLARE = world.tuning.signCooldownSlagFlareSec;
  beginCastAnimation(stalker, 'SLAG_FLARE');

  if (isBeastWithinSq(world, SLAG_FLARE_RANGE_SQ)) {
    beast.armorMultiplier = SLAG_FLARE_ARMOR_MULT;
    beast.armorMeltTimerSec = SLAG_FLARE_MELT_SEC;
  }

  let bestVehicleIdx = -1;
  let bestPlateIdx = -1;
  let bestDistSq = Number.POSITIVE_INFINITY;

  for (let i = 0; i < world.convoy.length; i++) {
    const vehicle = world.convoy[i];
    if (vehicle.role !== 'ICHOR_TANKER') continue;
    const vdx = vehicle.pos.x - stalker.pos.x;
    const vdy = vehicle.pos.y - stalker.pos.y;
    const vdz = vehicle.pos.z - stalker.pos.z;
    const vDistSq = vdx * vdx + vdy * vdy + vdz * vdz;
    const isBoarded = stalker.boardedVehicleIdx === i;

    for (let p = 0; p < vehicle.plates.length; p++) {
      const plate = vehicle.plates[p];
      if (plate.detached) continue;
      const pdx = plate.worldPos.x - stalker.pos.x;
      const pdy = plate.worldPos.y - stalker.pos.y;
      const pdz = plate.worldPos.z - stalker.pos.z;
      const pDistSq = pdx * pdx + pdy * pdy + pdz * pdz;
      const candidateDistSq = pDistSq < vDistSq ? pDistSq : vDistSq;
      if ((isBoarded || candidateDistSq <= SLAG_FLARE_RANGE_SQ) && candidateDistSq < bestDistSq) {
        bestDistSq = candidateDistSq;
        bestVehicleIdx = i;
        bestPlateIdx = p;
      }
    }
  }

  if (bestVehicleIdx >= 0 && bestPlateIdx >= 0) {
    const plate = world.convoy[bestVehicleIdx].plates[bestPlateIdx];
    plate.armorIntegrity = Math.max(0, plate.armorIntegrity - SLAG_FLARE_PLATE_DAMAGE);
  }

  emitEvent(
    world.events,
    'SIGN_CAST',
    tick,
    SLAG_FLARE_ARMOR_MULT,
    bestVehicleIdx,
    bestPlateIdx,
    'SLAG_FLARE'
  );
}

function castKineticWard(world: WorldState, tick: number): void {
  const stalker = world.stalker;
  stalker.signCooldowns.KINETIC_WARD = world.tuning.signCooldownKineticWardSec;
  stalker.kineticWardCharges = KINETIC_WARD_CHARGES;
  beginCastAnimation(stalker, 'KINETIC_WARD');
  emitEvent(world.events, 'SIGN_CAST', tick, KINETIC_WARD_CHARGES, -1, -1, 'KINETIC_WARD');
}

function castSirenHex(world: WorldState, tick: number): void {
  const stalker = world.stalker;
  const duration = world.tuning.sirenHexDurationSec;
  stalker.signCooldowns.SIREN_HEX = world.tuning.signCooldownSirenHexSec;
  beginCastAnimation(stalker, 'SIREN_HEX');

  if (isBeastWithinSq(world, SIREN_HEX_RANGE_SQ)) {
    world.beast.frenziedTimerSec = duration;
  }

  let affectedEscorts = 0;
  for (let i = 0; i < world.convoy.length; i++) {
    const vehicle = world.convoy[i];
    if (vehicle.role !== 'CARTEL_ESCORT' || vehicle.disabled) continue;
    const dx = vehicle.pos.x - stalker.pos.x;
    const dy = vehicle.pos.y - stalker.pos.y;
    const dz = vehicle.pos.z - stalker.pos.z;
    if (dx * dx + dy * dy + dz * dz <= SIREN_HEX_RANGE_SQ) {
      vehicle.frenziedTimerSec = duration;
      affectedEscorts++;
    }
  }

  emitEvent(world.events, 'SIGN_CAST', tick, duration, affectedEscorts, -1, 'SIREN_HEX');
}

export function stepAlchemyAndSigns(world: WorldState, ctx: FixedTickContext): void {
  const stalker = world.stalker;
  const tuning = world.tuning;
  const input = world.input;

  // Toxicity decay and berserk state
  const safeTox = Number.isFinite(stalker.toxicity) ? stalker.toxicity : 0;
  stalker.toxicity = Math.max(0, safeTox - tuning.toxicityDecayPerSec * ctx.dt);
  updateToxicityEffects(stalker, tuning);
  if (stalker.berserkActive && stalker.hp > 1) {
    stalker.hp = Math.max(1, stalker.hp - tuning.toxicityBleedHpPerSec * ctx.dt);
  }

  // Cooldowns & sign indicator decay
  stalker.signCooldowns.ARC_SNAP = Math.max(0, stalker.signCooldowns.ARC_SNAP - ctx.dt);
  stalker.signCooldowns.SLAG_FLARE = Math.max(0, stalker.signCooldowns.SLAG_FLARE - ctx.dt);
  stalker.signCooldowns.KINETIC_WARD = Math.max(0, stalker.signCooldowns.KINETIC_WARD - ctx.dt);
  stalker.signCooldowns.SIREN_HEX = Math.max(0, stalker.signCooldowns.SIREN_HEX - ctx.dt);

  if (stalker.lastCastSignTimerSec > 0) {
    stalker.lastCastSignTimerSec = Math.max(0, stalker.lastCastSignTimerSec - ctx.dt);
    if (stalker.lastCastSignTimerSec === 0) {
      stalker.lastCastSign = 'NONE';
    }
  }

  // Witch-Sight toggle and pulse timer
  if (stalker.witchSightPulseTimer > 0) {
    stalker.witchSightPulseTimer = Math.max(0, stalker.witchSightPulseTimer - ctx.dt);
  }
  if (input.witchSightTogglePressed) {
    stalker.witchSightActive = !stalker.witchSightActive;
    stalker.witchSightPulseTimer = stalker.witchSightActive ? 1.0 : 0;
  }

  // Cast Bio-Signs when Vane is player-controlled and not staggered
  if (
    world.activeProtagonist !== 'VANE' ||
    stalker.aiControl ||
    stalker.hp <= 0 ||
    stalker.action === 'STAGGERED'
  ) {
    return;
  }

  if (input.sign1Pressed && stalker.signCooldowns.ARC_SNAP <= 0) {
    castArcSnap(world, ctx.tick);
  }
  if (input.sign2Pressed && stalker.signCooldowns.SLAG_FLARE <= 0) {
    castSlagFlare(world, ctx.tick);
  }
  if (input.sign3Pressed && stalker.signCooldowns.KINETIC_WARD <= 0) {
    castKineticWard(world, ctx.tick);
  }
  if (input.sign4Pressed && stalker.signCooldowns.SIREN_HEX <= 0) {
    castSirenHex(world, ctx.tick);
  }
}
