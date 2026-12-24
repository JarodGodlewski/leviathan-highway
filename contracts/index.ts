export * from './math';
export * from './tuning';
export * from './state';
export * from './mobile';

import type { Vec3 } from './math';
import type {
  ApexBeastState,
  ArmorPlateState,
  CameraRigState,
  CloutFeedState,
  ConvoyVehicleState,
  DamagePayload,
  DecoctionId,
  FixedTickContext,
  FuryRigState,
  HarpoonState,
  HeatDirectorState,
  HighwayPillar,
  LuxState,
  OilId,
  ReefBonesState,
  SpoorNode,
  StalkerState,
  TotemId,
  WeatherState,
  WorldState
} from './state';

export interface SplineSample {
  s: number;
  pos: Vec3;
  tangent: Vec3;
  right: Vec3;
  yaw: number;
  roadHalfWidthM: number;
}

// Frozen subsystem contract signatures for Wave 1 parallel workers
export type RigSystemCreate = () => FuryRigState;
export type HarpoonCreate = () => HarpoonState;
export type RigSystemStep = (world: WorldState, ctx: FixedTickContext) => void;
export type HarpoonFireFn = (world: WorldState, vehicleIdx?: number, plateIdx?: number, targetBeast?: boolean, pillarIdx?: number) => boolean;

export type StalkerSystemCreate = () => StalkerState;
export type LuxSystemCreate = () => LuxState;
export type CameraSystemCreate = () => CameraRigState;
export type StalkerSystemStep = (world: WorldState, ctx: FixedTickContext) => void;
export type HotSwapFn = (world: WorldState, tick?: number) => void;
export type ResolveDamageFn = (world: WorldState, payload: DamagePayload, tick?: number) => number;
export type BrewDecoctionFn = (world: WorldState, decoction: DecoctionId, tick?: number) => boolean;
export type ApplyOilFn = (world: WorldState, oil: OilId, tick?: number) => boolean;

export type ConvoyCreateFn = () => ConvoyVehicleState[];
export type PillarsCreateFn = () => HighwayPillar[];
export type SpoorCreateFn = () => SpoorNode[];
export type BeastCreateFn = () => ApexBeastState;
export type WeatherCreateFn = () => WeatherState;
export type ConvoyBeastStepFn = (world: WorldState, ctx: FixedTickContext) => void;

export type HeatCreateFn = () => HeatDirectorState;
export type CloutCreateFn = () => CloutFeedState;
export type ReefBonesCreateFn = () => ReefBonesState;
export type CloutHeatStepFn = (world: WorldState, ctx: FixedTickContext) => void;
export type ReefBonesRollFn = (world: WorldState, bet: number) => void;
export type ReefBonesTotemFn = (world: WorldState, totem: TotemId) => void;
export type ReefBonesSettleFn = (world: WorldState) => void;

export type PlateLookup = ArmorPlateState;
