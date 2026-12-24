import type { Quat, Vec3 } from './math';
import type { TuningConfig } from './tuning';

export const FIXED_HZ = 60;
export const FIXED_DT = 1 / FIXED_HZ;
export const FIXED_DT_MS = 1000 / FIXED_HZ;
export const HIGHWAY_LOOP_LENGTH_M = 4800;
export const SEA_WALL_GATE_S = 1200;
export const HURRICANE_END_S = 4400;

export const CollisionLayer = {
  NONE: 0,
  GROUND: 1 << 0,
  RIG: 1 << 1,
  CONVOY: 1 << 2,
  ARMOR_PLATE: 1 << 3,
  STALKER: 1 << 4,
  APEX_BEAST: 1 << 5,
  PILLAR: 1 << 6,
  PROJECTILE: 1 << 7,
  SPOOR: 1 << 8
} as const;

export type CollisionLayerMask = number;

export type ProtagonistId = 'VANE' | 'LUX';
export type BiomeId = 'ISLA_VICE' | 'SEA_WALL_GATE' | 'SALT_TRENCH';
export type RideMode = 'ASPHALT' | 'CORAL_DUNE';
export type TrophyId = 'NONE' | 'KRAKEN_HOUND_HEAD';
export type DecoctionId = 'NONE' | 'GROUNDING_DECOCTION' | 'ICHOR_FURY_DECOCTION';
export type OilId = 'NONE' | 'THERMITE_OIL' | 'VOLTAIC_BANE_OIL';
export type BioSignId = 'ARC_SNAP' | 'SLAG_FLARE' | 'KINETIC_WARD' | 'SIREN_HEX';
export type TotemId = 'KRAKEN_FANG' | 'SIREN_SCALE' | 'ABYSSAL_SKULL';

export interface InputActionState {
  throttle: number;
  brake: number;
  steer: number;
  handbrake: boolean;
  nitro: boolean;
  rideHeightTogglePressed: boolean;
  harpoonFirePressed: boolean;
  harpoonReelHeld: boolean;
  harpoonReleasePressed: boolean;
  hotSwapPressed: boolean;
  moveX: number;
  moveZ: number;
  sprint: boolean;
  lightAttackPressed: boolean;
  heavyAttackPressed: boolean;
  dodgePressed: boolean;
  parryPressed: boolean;
  witchSightTogglePressed: boolean;
  sign1Pressed: boolean;
  sign2Pressed: boolean;
  sign3Pressed: boolean;
  sign4Pressed: boolean;
  interactPressed: boolean;
  cameraYawDelta: number;
  cameraPitchDelta: number;
  aimWorldPoint: Vec3;
}

export interface FixedTickContext {
  tick: number;
  dt: number;
  dtMs: number;
  elapsedSec: number;
}

export interface WheelState {
  localOffset: Vec3;
  compression: number;
  compressionVel: number;
  suspForceN: number;
  slipAngleRad: number;
  lateralForceN: number;
  spinAngleRad: number;
  grounded: boolean;
}

export interface FuryRigState {
  pos: Vec3;
  vel: Vec3;
  forward: Vec3;
  right: Vec3;
  up: Vec3;
  yaw: number;
  angularVelY: number;
  pitch: number;
  roll: number;
  speedMps: number;
  speedMph: number;
  steerAngleRad: number;
  rideMode: RideMode;
  currentRideHeightM: number;
  nitroFuel: number;
  nitroActive: boolean;
  chassisHp: number;
  maxChassisHp: number;
  wheels: [WheelState, WheelState, WheelState, WheelState];
  mountedTrophy: TrophyId;
  thermiteOilActive: boolean;
  aiOverwatchActive: boolean;
  overwatchCooldownSec: number;
  overwatchFlashTimerSec: number;
  drifting: boolean;
  lateralSlipPeak: number;
  splineS: number;
}

export type HarpoonStatus =
  | 'STOWED'
  | 'FLYING'
  | 'LATCHED_PLATE'
  | 'LATCHED_BEAST'
  | 'LATCHED_PILLAR'
  | 'RETRACTING';

export interface HarpoonState {
  status: HarpoonStatus;
  tipPos: Vec3;
  tipVel: Vec3;
  restLengthM: number;
  currentLengthM: number;
  tensionN: number;
  targetVehicleIdx: number;
  targetPlateIdx: number;
  targetPillarIdx: number;
}

export type StalkerPosture = 'IN_RIG' | 'ON_FOOT' | 'VAULTING_TO_ROOF' | 'BOARDED_ROOF';
export type StalkerAction =
  | 'IDLE'
  | 'LIGHT_1'
  | 'LIGHT_2'
  | 'HEAVY_3'
  | 'DODGE_ROLL'
  | 'PARRY_STANCE'
  | 'CAST_SIGN'
  | 'STAGGERED';
export type BufferedAction = 'NONE' | 'LIGHT' | 'HEAVY' | 'DODGE' | 'PARRY';

export interface StalkerState {
  protagonist: 'VANE';
  pos: Vec3;
  vel: Vec3;
  yaw: number;
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  posture: StalkerPosture;
  boardedVehicleIdx: number;
  roofLocalPos: Vec3;
  vaultProgress: number;
  vaultStartPos: Vec3;
  action: StalkerAction;
  actionElapsedMs: number;
  actionDurationMs: number;
  attackHitApplied: boolean;
  comboStep: number;
  comboWindowMs: number;
  bufferedAction: BufferedAction;
  bufferRemainingMs: number;
  coyoteRemainingMs: number;
  witchSightActive: boolean;
  witchSightPulseTimer: number;
  toxicity: number;
  berserkActive: boolean;
  hudWarpIntensity: number;
  activeDecoction: DecoctionId;
  activeBladeOil: OilId;
  signCooldowns: Record<BioSignId, number>;
  lastCastSign: BioSignId | 'NONE';
  lastCastSignTimerSec: number;
  kineticWardCharges: number;
  aiControl: boolean;
}

export interface LuxState {
  protagonist: 'LUX';
  pos: Vec3;
  vel: Vec3;
  yaw: number;
  hp: number;
  maxHp: number;
  inRig: boolean;
  aiControl: boolean;
  sniperCooldownSec: number;
}

export type CameraMode = 'RIG_CHASE' | 'FOOT_COMBAT' | 'ROOF_DUEL';

export interface CameraRigState {
  pos: Vec3;
  target: Vec3;
  up: Vec3;
  quaternion: Quat;
  fovDeg: number;
  shakeIntensity: number;
  yaw: number;
  pitch: number;
  mode: CameraMode;
}

export type ArmorPlateSlot = 'LEFT_VALVE' | 'RIGHT_VALVE' | 'CAB_SHIELD' | 'REAR_COUPLING';

export interface ArmorPlateState {
  id: number;
  slot: ArmorPlateSlot;
  localOffset: Vec3;
  worldPos: Vec3;
  worldVel: Vec3;
  breakForceN: number;
  armorIntegrity: number;
  detached: boolean;
}

export type ConvoyVehicleRole = 'ICHOR_TANKER' | 'CARTEL_ESCORT' | 'HEAT_INTERCEPTOR';

export interface ConvoyVehicleState {
  id: number;
  role: ConvoyVehicleRole;
  splineS: number;
  lateralOffsetM: number;
  targetSpeedMps: number;
  speedMps: number;
  pos: Vec3;
  vel: Vec3;
  forward: Vec3;
  right: Vec3;
  yaw: number;
  angularVelY: number;
  hp: number;
  maxHp: number;
  deckHalfWidthM: number;
  deckHalfLengthM: number;
  deckHeightM: number;
  frenziedTimerSec: number;
  disabled: boolean;
  hijacked: boolean;
  fireCooldownSec: number;
  plates: ArmorPlateState[];
}

export interface HighwayPillar {
  id: number;
  pos: Vec3;
  radiusM: number;
  heightM: number;
}

export type SpoorClueType = 'ELECTRO_MUCUS' | 'CARAPACE_GOUGE' | 'ICHOR_MANIFEST';

export interface SpoorNode {
  id: number;
  clueType: SpoorClueType;
  pos: Vec3;
  inspected: boolean;
  diagnosisLabel: string;
}

export type ApexBeastPhase =
  | 'DORMANT_SPOOR'
  | 'STALKING_CONVOY'
  | 'ROOF_LATCHED'
  | 'TELEGRAPH_SLAM'
  | 'STRIKE_SLAM'
  | 'TELEGRAPH_VOLTAIC_ARC'
  | 'STRIKE_VOLTAIC_ARC'
  | 'RECOVER_VULNERABLE'
  | 'STAGGERED'
  | 'HARPOON_ANCHORED'
  | 'SLAIN_HARVESTABLE';

export interface ApexBeastState {
  species: 'VOLTAIC_KRAKEN_HOUND';
  state: ApexBeastPhase;
  stateTimerMs: number;
  strikeAppliedInWindow: boolean;
  pos: Vec3;
  vel: Vec3;
  roofLocalPos: Vec3;
  onTankerRoof: boolean;
  yaw: number;
  hp: number;
  maxHp: number;
  glandSevered: boolean;
  armorMultiplier: number;
  armorMeltTimerSec: number;
  frenziedTimerSec: number;
  anchoredTimerSec: number;
  telegraphKind: 'NONE' | 'SLAM' | 'VOLTAIC_ARC';
  attackCycleIdx: number;
}

export type DamageTargetKind = 'STALKER' | 'RIG' | 'BEAST' | 'CONVOY';
export type DamageType = 'PHYSICAL' | 'VOLTAIC' | 'THERMAL' | 'RAM';

export interface DamagePayload {
  sourceId: number;
  targetKind: DamageTargetKind;
  targetIdx: number;
  rawDamage: number;
  damageType: DamageType;
  canDismember: boolean;
}

export type GameEventType =
  | 'NONE'
  | 'HARPOON_FIRED'
  | 'HARPOON_LATCHED'
  | 'ARMOR_PLATE_RIPPED'
  | 'PERFECT_DODGE'
  | 'PARRY_SUCCESS'
  | 'MELEE_HIT'
  | 'SIGN_CAST'
  | 'BEAST_DISMEMBERED'
  | 'BEAST_SLAIN'
  | 'BEAST_STRIKE_STALKER'
  | 'HOT_SWAP'
  | 'CLOUT_SPIKE'
  | 'HEAT_STAR_CHANGED'
  | 'SPOOR_INSPECTED'
  | 'ALCHEMY_USED'
  | 'TANKER_HIJACKED'
  | 'OVERWATCH_SHOT'
  | 'CONSEQUENCE_COMMITTED';

export interface GameEvent {
  type: GameEventType;
  tick: number;
  value: number;
  entityIdx: number;
  secondaryIdx: number;
  code: string;
}

export interface EventBusRingBuffer {
  readonly capacity: number;
  events: GameEvent[];
  head: number;
  count: number;
}

export function createEventBus(capacity = 64): EventBusRingBuffer {
  const events: GameEvent[] = [];
  for (let i = 0; i < capacity; i++) {
    events.push({
      type: 'NONE',
      tick: 0,
      value: 0,
      entityIdx: -1,
      secondaryIdx: -1,
      code: ''
    });
  }
  return { capacity, events, head: 0, count: 0 };
}

export function emitEvent(
  bus: EventBusRingBuffer,
  type: GameEventType,
  tick: number,
  value = 0,
  entityIdx = -1,
  secondaryIdx = -1,
  code = ''
): void {
  const slot = bus.events[bus.head];
  slot.type = type;
  slot.tick = tick;
  slot.value = value;
  slot.entityIdx = entityIdx;
  slot.secondaryIdx = secondaryIdx;
  slot.code = code;
  bus.head = (bus.head + 1) % bus.capacity;
  if (bus.count < bus.capacity) {
    bus.count++;
  }
}

export function clearEventBusFrame(bus: EventBusRingBuffer): void {
  bus.count = 0;
  bus.head = 0;
}

export interface CloutEvent {
  handle: string;
  caption: string;
  viewers: number;
  heatDelta: number;
  ageSec: number;
  active: boolean;
}

export interface CloutFeedState {
  readonly capacity: number;
  items: CloutEvent[];
  head: number;
  count: number;
  totalViewers: number;
  postCooldownSec: number;
}

export type HeatStar = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface HeatDirectorState {
  stars: HeatStar;
  heatScore: number;
  notoriety: number;
  tierLabel: string;
  seaWallLockdown: boolean;
  activeUnitsCount: number;
  witnessCountNearby: number;
}

export interface WeatherState {
  biome: BiomeId;
  inHurricane: boolean;
  stormIntensity: number;
  windVec: Vec3;
  lateralGripMult: number;
  visibilityM: number;
  lightningFlash: number;
  lightningTimerSec: number;
}

export type CausewayOutcome = 'PENDING' | 'CARTEL_SYNDICATE' | 'REFUGEE_COMMUNE' | 'VICE_NIGHTCLUB';

export interface WorldConsequenceLedger {
  causewayJobOutcome: CausewayOutcome;
  cartelPower: number;
  communeStability: number;
  nightclubCashChips: number;
  ordnancePriceMult: number;
  cloutHeatMult: number;
  monsterMigrationInward: boolean;
  entries: string[];
}

export type QuestPhase =
  | 'ACT1_FORENSIC_PREP'
  | 'ACT2_HURRICANE_INTERCEPT'
  | 'ACT2_ROOF_DUEL'
  | 'ACT3_CLOUT_GETAWAY'
  | 'ACT3_MORAL_CHOICE'
  | 'COMPLETE_FREE_ROAM';

export interface QuestSliceState {
  phase: QuestPhase;
  cluesInspected: number;
  decoctionBrewed: boolean;
  oilApplied: boolean;
  platesRipped: number;
  beastSlain: boolean;
  tankerHijacked: boolean;
  objectiveText: string;
  subObjectiveText: string;
  bannerTimerSec: number;
  bannerText: string;
}

export type ReefBonesRoundStatus = 'BETTING' | 'ROLLED' | 'PLAYER_WIN' | 'HOUSE_WIN' | 'PUSH';

export interface ReefBonesState {
  open: boolean;
  playerChips: number;
  houseChips: number;
  currentBet: number;
  playerDice: [number, number, number];
  houseDice: [number, number, number];
  availableTotems: Record<TotemId, boolean>;
  usedTotemThisRound: boolean;
  roundStatus: ReefBonesRoundStatus;
  statusMessage: string;
}

export interface WorldState {
  activeProtagonist: ProtagonistId;
  hitstopFramesRemaining: number;
  tuning: TuningConfig;
  rngSeed: number;
  rig: FuryRigState;
  harpoon: HarpoonState;
  stalker: StalkerState;
  lux: LuxState;
  camera: CameraRigState;
  convoy: ConvoyVehicleState[];
  pillars: HighwayPillar[];
  spoorNodes: SpoorNode[];
  beast: ApexBeastState;
  weather: WeatherState;
  clout: CloutFeedState;
  heat: HeatDirectorState;
  ledger: WorldConsequenceLedger;
  quest: QuestSliceState;
  reefBones: ReefBonesState;
  events: EventBusRingBuffer;
  input: InputActionState;
  perfFps: number;
  perfFrameMs: number;
  perfFixedTickMs: number;
  moralChoiceOpen: boolean;
}

export function createDefaultInputState(): InputActionState {
  return {
    throttle: 0,
    brake: 0,
    steer: 0,
    handbrake: false,
    nitro: false,
    rideHeightTogglePressed: false,
    harpoonFirePressed: false,
    harpoonReelHeld: false,
    harpoonReleasePressed: false,
    hotSwapPressed: false,
    moveX: 0,
    moveZ: 0,
    sprint: false,
    lightAttackPressed: false,
    heavyAttackPressed: false,
    dodgePressed: false,
    parryPressed: false,
    witchSightTogglePressed: false,
    sign1Pressed: false,
    sign2Pressed: false,
    sign3Pressed: false,
    sign4Pressed: false,
    interactPressed: false,
    cameraYawDelta: 0,
    cameraPitchDelta: 0,
    aimWorldPoint: { x: 0, y: 0, z: 0 }
  };
}

export function clearInputOneShots(input: InputActionState): void {
  input.rideHeightTogglePressed = false;
  input.harpoonFirePressed = false;
  input.harpoonReleasePressed = false;
  input.hotSwapPressed = false;
  input.lightAttackPressed = false;
  input.heavyAttackPressed = false;
  input.dodgePressed = false;
  input.parryPressed = false;
  input.witchSightTogglePressed = false;
  input.sign1Pressed = false;
  input.sign2Pressed = false;
  input.sign3Pressed = false;
  input.sign4Pressed = false;
  input.interactPressed = false;
  input.cameraYawDelta = 0;
  input.cameraPitchDelta = 0;
}
