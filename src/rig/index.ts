import { clamp, vec3Len } from '../../contracts/math';
import type { FixedTickContext, FuryRigState, HarpoonState, WorldState } from '../../contracts/state';
import { stepAiWheelman } from './aiWheelman';
import { createInitialHarpoonState, fireHarpoonAtTarget, stepHarpoonPhysics } from './harpoonPhysics';
import {
  createInitialRigState,
  MPS_TO_MPH,
  stepVehiclePhysics,
  updateRigBasis
} from './vehiclePhysics';
import type { DriveControls } from './vehiclePhysics';

// Module-level scratch drive state to keep stepRigSystem allocation-free.
const activeDrive: DriveControls = {
  throttle: 0,
  brake: 0,
  steer: 0,
  handbrake: false,
  nitro: false
};

export { createInitialRigState, createInitialHarpoonState, fireHarpoonAtTarget };

function sanitizeRigNumbers(rig: FuryRigState): void {
  if (!Number.isFinite(rig.pos.x)) rig.pos.x = 0;
  if (!Number.isFinite(rig.pos.y)) rig.pos.y = rig.currentRideHeightM;
  if (!Number.isFinite(rig.pos.z)) rig.pos.z = 0;
  if (!Number.isFinite(rig.vel.x)) rig.vel.x = 0;
  if (!Number.isFinite(rig.vel.y)) rig.vel.y = 0;
  if (!Number.isFinite(rig.vel.z)) rig.vel.z = 0;
  if (!Number.isFinite(rig.yaw)) rig.yaw = 0;
  if (!Number.isFinite(rig.angularVelY)) rig.angularVelY = 0;
  if (!Number.isFinite(rig.pitch)) rig.pitch = 0;
  if (!Number.isFinite(rig.roll)) rig.roll = 0;
  if (!Number.isFinite(rig.steerAngleRad)) rig.steerAngleRad = 0;
  if (!Number.isFinite(rig.currentRideHeightM)) rig.currentRideHeightM = 0.62;
  if (!Number.isFinite(rig.nitroFuel)) rig.nitroFuel = 0;
  if (!Number.isFinite(rig.speedMps)) rig.speedMps = 0;
  if (!Number.isFinite(rig.speedMph)) rig.speedMph = 0;
}

function sanitizeHarpoonNumbers(harpoon: HarpoonState): void {
  if (!Number.isFinite(harpoon.tipPos.x)) harpoon.tipPos.x = 0;
  if (!Number.isFinite(harpoon.tipPos.y)) harpoon.tipPos.y = 0;
  if (!Number.isFinite(harpoon.tipPos.z)) harpoon.tipPos.z = 0;
  if (!Number.isFinite(harpoon.tipVel.x)) harpoon.tipVel.x = 0;
  if (!Number.isFinite(harpoon.tipVel.y)) harpoon.tipVel.y = 0;
  if (!Number.isFinite(harpoon.tipVel.z)) harpoon.tipVel.z = 0;
  if (!Number.isFinite(harpoon.restLengthM)) harpoon.restLengthM = 0;
  if (!Number.isFinite(harpoon.currentLengthM)) harpoon.currentLengthM = 0;
  if (!Number.isFinite(harpoon.tensionN)) harpoon.tensionN = 0;
}

export function stepRigSystem(world: WorldState, ctx: FixedTickContext): void {
  const dt = clamp(ctx.dt, 0, 0.05);
  if (dt <= 0) {
    return;
  }

  const rig = world.rig;
  if (world.input.rideHeightTogglePressed) {
    rig.rideMode = rig.rideMode === 'ASPHALT' ? 'CORAL_DUNE' : 'ASPHALT';
  }

  if (rig.overwatchFlashTimerSec > 0) {
    rig.overwatchFlashTimerSec = Math.max(0, rig.overwatchFlashTimerSec - dt);
  }

  if (rig.aiOverwatchActive) {
    stepAiWheelman(world, dt, ctx.tick, activeDrive);
  } else {
    activeDrive.throttle = world.input.throttle;
    activeDrive.brake = world.input.brake;
    activeDrive.steer = world.input.steer;
    activeDrive.handbrake = world.input.handbrake;
    activeDrive.nitro = world.input.nitro;
  }

  stepVehiclePhysics(world, dt, activeDrive);
  stepHarpoonPhysics(world, dt, ctx.tick);

  // Keep derived ground speed and basis consistent after harpoon impulse and torque.
  updateRigBasis(rig);
  rig.speedMps = Math.hypot(rig.vel.x, rig.vel.z);
  rig.speedMph = rig.speedMps * MPS_TO_MPH;

  sanitizeRigNumbers(rig);
  sanitizeHarpoonNumbers(world.harpoon);
}
