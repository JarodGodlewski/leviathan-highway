import type { FixedTickContext, WorldState } from '../../contracts/index';
import { applyOil, brewDecoction, stepAlchemyAndSigns } from './alchemySigns';
import {
  createInitialLuxState,
  createInitialStalkerState,
  resolveIncomingDamageToStalker,
  stepCombatController
} from './combatController';
import { createInitialCameraState, stepHotSwapCamera, triggerHotSwap } from './hotSwapCamera';

export {
  createInitialStalkerState,
  createInitialLuxState,
  createInitialCameraState,
  brewDecoction,
  applyOil,
  resolveIncomingDamageToStalker,
  triggerHotSwap
};

export function stepStalkerSystem(world: WorldState, ctx: FixedTickContext): void {
  if (world.input.hotSwapPressed) {
    triggerHotSwap(world, ctx.tick);
  }

  if (world.hitstopFramesRemaining > 0) {
    stepHotSwapCamera(world, ctx);
    return;
  }

  stepAlchemyAndSigns(world, ctx);
  stepCombatController(world, ctx);
  stepHotSwapCamera(world, ctx);
}
