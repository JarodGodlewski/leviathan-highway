import { type FixedTickContext, type WorldState, clamp } from '../../contracts';

const DECK_MARGIN_X_M = 0.4;
const DECK_MARGIN_Z_M = 0.6;
const ANGULAR_SWAY_FACTOR = 0.25;

export function syncRoofBoarding(world: WorldState, ctx: FixedTickContext): void {
  const stalker = world.stalker;
  if (stalker.posture !== 'BOARDED_ROOF') {
    return;
  }
  const vehicleIdx = stalker.boardedVehicleIdx;
  if (vehicleIdx < 0 || vehicleIdx >= world.convoy.length) {
    return;
  }

  const vehicle = world.convoy[vehicleIdx];
  const dt = ctx.dt;

  if (!Number.isFinite(stalker.roofLocalPos.x)) stalker.roofLocalPos.x = 0;
  if (!Number.isFinite(stalker.roofLocalPos.z)) stalker.roofLocalPos.z = 0;

  // Subtle lateral deck sway induced by harpoon/convoy yaw rate.
  stalker.roofLocalPos.x += vehicle.angularVelY * ANGULAR_SWAY_FACTOR * dt;

  const minX = -vehicle.deckHalfWidthM + DECK_MARGIN_X_M;
  const maxX = vehicle.deckHalfWidthM - DECK_MARGIN_X_M;
  const minZ = -vehicle.deckHalfLengthM + DECK_MARGIN_Z_M;
  const maxZ = vehicle.deckHalfLengthM - DECK_MARGIN_Z_M;
  stalker.roofLocalPos.x = clamp(stalker.roofLocalPos.x, minX, maxX);
  stalker.roofLocalPos.z = clamp(stalker.roofLocalPos.z, minZ, maxZ);
  stalker.roofLocalPos.y = 0;

  stalker.pos.x =
    vehicle.pos.x +
    vehicle.right.x * stalker.roofLocalPos.x +
    vehicle.forward.x * stalker.roofLocalPos.z;
  stalker.pos.y = vehicle.pos.y + vehicle.deckHeightM + stalker.roofLocalPos.y;
  stalker.pos.z =
    vehicle.pos.z +
    vehicle.right.z * stalker.roofLocalPos.x +
    vehicle.forward.z * stalker.roofLocalPos.z;

  stalker.vel.x = vehicle.vel.x;
  stalker.vel.y = vehicle.vel.y;
  stalker.vel.z = vehicle.vel.z;
}
