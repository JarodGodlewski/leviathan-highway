import type { FixedTickContext, WorldState } from '../../contracts';
import { createInitialBeastState, stepApexBeast } from './apexBeastAi';
import {
  createInitialConvoyVehicles,
  createInitialPillars,
  createInitialSpoorNodes,
  createInitialWeatherState,
  stepConvoyVehicles,
  stepWeather
} from './convoyAi';
import { findClosestSplineS, sampleHighwaySpline } from './highwaySpline';
import { syncRoofBoarding } from './roofBoarding';

export {
  sampleHighwaySpline,
  createInitialConvoyVehicles,
  createInitialPillars,
  createInitialSpoorNodes,
  createInitialBeastState,
  createInitialWeatherState
};

export function stepConvoyBeastSystem(world: WorldState, ctx: FixedTickContext): void {
  world.rig.splineS = findClosestSplineS(world.rig.pos, world.rig.splineS);
  stepWeather(world, ctx);
  stepConvoyVehicles(world, ctx);
  stepApexBeast(world, ctx);
  syncRoofBoarding(world, ctx);
}
