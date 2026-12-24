import {
  clamp,
  vec3AddScaled,
  vec3Copy,
  vec3Distance,
  vec3Len,
  vec3NormalizeSafe,
  vec3Set,
  vec3Sub
} from '../../contracts/math';
import { emitEvent } from '../../contracts/state';
import type { HarpoonState, WorldState } from '../../contracts/state';
import { RIG_YAW_INERTIA } from './vehiclePhysics';

const TURRET_HEIGHT_M = 1.4;
const LATCH_SNAP_DIST_M = 3.5;
const RETRACT_DONE_DIST_M = 2.5;
const MIN_REST_LENGTH_M = 4.0;
const MIN_REEL_LENGTH_M = 2.5;
const MAX_TENSION_N = 120000;
const TANKER_MASS_KG = 14000;
const ESCORT_MASS_KG = 2600;
const TANKER_YAW_INERTIA = 95000;
const ESCORT_YAW_INERTIA = 8500;
const RIG_WINCH_LEVER_M = 0.85;
const RIG_SLING_LEVER_M = 1.4;
const BEAST_MASS_KG = 5200;

// Module-level scratch vectors to eliminate per-tick heap allocations.
const scratchAnchor = { x: 0, y: 0, z: 0 };
const scratchTargetPos = { x: 0, y: 0, z: 0 };
const scratchDelta = { x: 0, y: 0, z: 0 };
const scratchDir = { x: 0, y: 0, z: 0 };
const scratchRelVel = { x: 0, y: 0, z: 0 };

export function createInitialHarpoonState(): HarpoonState {
  return {
    status: 'STOWED',
    tipPos: { x: 0, y: 0, z: 0 },
    tipVel: { x: 0, y: 0, z: 0 },
    restLengthM: 0,
    currentLengthM: 0,
    tensionN: 0,
    targetVehicleIdx: -1,
    targetPlateIdx: -1,
    targetPillarIdx: -1
  };
}

function updateAnchor(world: WorldState): void {
  const rig = world.rig;
  vec3AddScaled(scratchAnchor, rig.pos, rig.up, TURRET_HEIGHT_M);
}

function isBeastTargetable(world: WorldState): boolean {
  const beast = world.beast;
  return beast.state !== 'DORMANT_SPOOR' && beast.state !== 'SLAIN_HARVESTABLE' && beast.hp > 0;
}

function computePillarAnchor(world: WorldState, pillarIdx: number): void {
  const pillar = world.pillars[pillarIdx];
  const minY = pillar.pos.y;
  const maxY = pillar.pos.y + Math.max(0, pillar.heightM);
  vec3Set(scratchTargetPos, pillar.pos.x, clamp(scratchAnchor.y, minY, maxY), pillar.pos.z);
}

function beginRetract(harpoon: HarpoonState): void {
  harpoon.status = 'RETRACTING';
  harpoon.tensionN = 0;
  harpoon.targetVehicleIdx = -1;
  harpoon.targetPlateIdx = -1;
  harpoon.targetPillarIdx = -1;
}

function launchAtTarget(
  world: WorldState,
  tick: number,
  targetVIdx: number,
  targetPIdx: number,
  targetPillarIdx: number,
  code: string
): void {
  const harpoon = world.harpoon;
  const speed = world.tuning.harpoonProjectileSpeedMps;
  vec3Sub(scratchDelta, scratchTargetPos, scratchAnchor);
  const dist = vec3Len(scratchDelta);
  vec3NormalizeSafe(scratchDir, scratchDelta, world.rig.forward.x, world.rig.forward.y, world.rig.forward.z);

  harpoon.status = 'FLYING';
  vec3Copy(harpoon.tipPos, scratchAnchor);
  harpoon.tipVel.x = scratchDir.x * speed;
  harpoon.tipVel.y = scratchDir.y * speed;
  harpoon.tipVel.z = scratchDir.z * speed;
  harpoon.currentLengthM = 0;
  harpoon.restLengthM = Math.max(MIN_REST_LENGTH_M, dist);
  harpoon.tensionN = 0;
  harpoon.targetVehicleIdx = targetVIdx;
  harpoon.targetPlateIdx = targetPIdx;
  harpoon.targetPillarIdx = targetPillarIdx;

  const entityIdx = targetVIdx >= 0 ? targetVIdx : targetPillarIdx;
  emitEvent(world.events, 'HARPOON_FIRED', tick, dist, entityIdx, targetPIdx, code);
}

function fireHarpoonInternal(
  world: WorldState,
  tick: number,
  vehicleIdx?: number,
  plateIdx?: number,
  targetBeast?: boolean,
  pillarIdx?: number
): boolean {
  const harpoon = world.harpoon;
  if (harpoon.status !== 'STOWED' && harpoon.status !== 'RETRACTING') {
    return false;
  }

  updateAnchor(world);
  const maxRange = world.tuning.harpoonMaxRangeM;

  // Explicit convoy armor plate target.
  if (vehicleIdx !== undefined || plateIdx !== undefined) {
    if (vehicleIdx === undefined || plateIdx === undefined) {
      return false;
    }
    if (vehicleIdx < 0 || vehicleIdx >= world.convoy.length) {
      return false;
    }
    const vehicle = world.convoy[vehicleIdx];
    if (plateIdx < 0 || plateIdx >= vehicle.plates.length) {
      return false;
    }
    const plate = vehicle.plates[plateIdx];
    if (plate.detached) {
      return false;
    }
    if (vec3Distance(scratchAnchor, plate.worldPos) > maxRange) {
      return false;
    }
    vec3Copy(scratchTargetPos, plate.worldPos);
    launchAtTarget(world, tick, vehicleIdx, plateIdx, -1, plate.slot);
    return true;
  }

  // Explicit apex beast target.
  if (targetBeast === true) {
    if (!isBeastTargetable(world)) {
      return false;
    }
    if (vec3Distance(scratchAnchor, world.beast.pos) > maxRange) {
      return false;
    }
    vec3Copy(scratchTargetPos, world.beast.pos);
    launchAtTarget(world, tick, -1, -1, -1, 'BEAST');
    return true;
  }

  // Explicit highway pillar target.
  if (pillarIdx !== undefined) {
    if (pillarIdx < 0 || pillarIdx >= world.pillars.length) {
      return false;
    }
    computePillarAnchor(world, pillarIdx);
    if (vec3Distance(scratchAnchor, scratchTargetPos) > maxRange) {
      return false;
    }
    launchAtTarget(world, tick, -1, -1, pillarIdx, 'PILLAR');
    return true;
  }

  // Auto-acquire priority: closest valid non-detached plate -> beast -> pillar.
  let bestDist = maxRange;
  let bestVehicleIdx = -1;
  let bestPlateIdx = -1;
  let bestSlot = '';

  for (let v = 0; v < world.convoy.length; v++) {
    const vehicle = world.convoy[v];
    if (vehicle.hijacked) {
      continue;
    }
    for (let p = 0; p < vehicle.plates.length; p++) {
      const plate = vehicle.plates[p];
      if (plate.detached) {
        continue;
      }
      const d = vec3Distance(scratchAnchor, plate.worldPos);
      if (d <= bestDist) {
        bestDist = d;
        bestVehicleIdx = v;
        bestPlateIdx = p;
        bestSlot = plate.slot;
      }
    }
  }

  if (bestVehicleIdx >= 0 && bestPlateIdx >= 0) {
    vec3Copy(scratchTargetPos, world.convoy[bestVehicleIdx].plates[bestPlateIdx].worldPos);
    launchAtTarget(world, tick, bestVehicleIdx, bestPlateIdx, -1, bestSlot);
    return true;
  }

  if (isBeastTargetable(world) && vec3Distance(scratchAnchor, world.beast.pos) <= maxRange) {
    vec3Copy(scratchTargetPos, world.beast.pos);
    launchAtTarget(world, tick, -1, -1, -1, 'BEAST');
    return true;
  }

  let bestPillarDist = maxRange;
  let bestPillarIdx = -1;
  for (let i = 0; i < world.pillars.length; i++) {
    computePillarAnchor(world, i);
    const d = vec3Distance(scratchAnchor, scratchTargetPos);
    if (d <= bestPillarDist) {
      bestPillarDist = d;
      bestPillarIdx = i;
    }
  }

  if (bestPillarIdx >= 0) {
    computePillarAnchor(world, bestPillarIdx);
    launchAtTarget(world, tick, -1, -1, bestPillarIdx, 'PILLAR');
    return true;
  }

  return false;
}

export function fireHarpoonAtTarget(
  world: WorldState,
  vehicleIdx?: number,
  plateIdx?: number,
  targetBeast?: boolean,
  pillarIdx?: number
): boolean {
  return fireHarpoonInternal(world, 0, vehicleIdx, plateIdx, targetBeast, pillarIdx);
}

function computeTetherTension(
  world: WorldState,
  dt: number,
  targetVx: number,
  targetVy: number,
  targetVz: number
): number {
  const harpoon = world.harpoon;
  const tuning = world.tuning;
  const reelHeld = world.input.harpoonReelHeld;

  if (reelHeld) {
    harpoon.restLengthM = Math.max(MIN_REEL_LENGTH_M, harpoon.restLengthM - tuning.harpoonReelSpeedMps * dt);
  }

  if (harpoon.currentLengthM <= harpoon.restLengthM && !reelHeld) {
    harpoon.tensionN = 0;
    return 0;
  }

  scratchRelVel.x = targetVx - world.rig.vel.x;
  scratchRelVel.y = targetVy - world.rig.vel.y;
  scratchRelVel.z = targetVz - world.rig.vel.z;
  const relVelAlongDir =
    scratchRelVel.x * scratchDir.x +
    scratchRelVel.y * scratchDir.y +
    scratchRelVel.z * scratchDir.z;

  const stretch = Math.max(0, harpoon.currentLengthM - harpoon.restLengthM);
  const reelForce = reelHeld ? tuning.harpoonReelForceN * 0.55 : 0;
  const rawTension = tuning.harpoonSpringK * stretch + tuning.harpoonDamperC * relVelAlongDir + reelForce;
  const tensionN = clamp(rawTension, 0, MAX_TENSION_N);
  harpoon.tensionN = tensionN;
  return tensionN;
}

function applyRigTetherForce(world: WorldState, dt: number, tensionN: number, leverArmM: number): void {
  const rig = world.rig;
  const rigMass = Math.max(world.tuning.rigMassKg, 400);
  const fx = scratchDir.x * tensionN;
  const fz = scratchDir.z * tensionN;

  rig.vel.x += (fx / rigMass) * dt;
  rig.vel.z += (fz / rigMass) * dt;

  // Right-handed Y-up yaw torque: tau.y = r.z * F.x - r.x * F.z.
  const rx = rig.forward.x * leverArmM;
  const rz = rig.forward.z * leverArmM;
  const tauY = rz * fx - rx * fz;
  rig.angularVelY = clamp(rig.angularVelY + (tauY / RIG_YAW_INERTIA) * dt, -4.2, 4.2);
}

export function stepHarpoonPhysics(world: WorldState, dt: number, tick: number): void {
  const harpoon = world.harpoon;
  const rig = world.rig;
  updateAnchor(world);

  if (world.input.harpoonReleasePressed && harpoon.status !== 'STOWED') {
    beginRetract(harpoon);
  }

  if (world.input.harpoonFirePressed) {
    fireHarpoonInternal(world, tick);
  }

  if (harpoon.status === 'STOWED') {
    vec3Copy(harpoon.tipPos, scratchAnchor);
    vec3Set(harpoon.tipVel, 0, 0, 0);
    harpoon.currentLengthM = 0;
    harpoon.restLengthM = 0;
    harpoon.tensionN = 0;
    return;
  }

  if (harpoon.status === 'RETRACTING') {
    vec3Sub(scratchDelta, scratchAnchor, harpoon.tipPos);
    const dist = vec3Len(scratchDelta);
    const retractSpeed = world.tuning.harpoonProjectileSpeedMps * 1.35;
    const step = retractSpeed * dt;
    if (dist <= RETRACT_DONE_DIST_M || dist <= step) {
      harpoon.status = 'STOWED';
      vec3Copy(harpoon.tipPos, scratchAnchor);
      vec3Set(harpoon.tipVel, 0, 0, 0);
      harpoon.currentLengthM = 0;
      harpoon.restLengthM = 0;
      harpoon.tensionN = 0;
      harpoon.targetVehicleIdx = -1;
      harpoon.targetPlateIdx = -1;
      harpoon.targetPillarIdx = -1;
      return;
    }
    vec3NormalizeSafe(scratchDir, scratchDelta, 0, 0, -1);
    vec3AddScaled(harpoon.tipPos, harpoon.tipPos, scratchDir, step);
    harpoon.tipVel.x = scratchDir.x * retractSpeed;
    harpoon.tipVel.y = scratchDir.y * retractSpeed;
    harpoon.tipVel.z = scratchDir.z * retractSpeed;
    harpoon.currentLengthM = vec3Distance(scratchAnchor, harpoon.tipPos);
    harpoon.tensionN = 0;
    return;
  }

  if (harpoon.status === 'FLYING') {
    let validTarget = false;
    let code = '';
    let nextStatus: 'LATCHED_PLATE' | 'LATCHED_BEAST' | 'LATCHED_PILLAR' = 'LATCHED_BEAST';

    if (harpoon.targetVehicleIdx >= 0 && harpoon.targetPlateIdx >= 0) {
      if (harpoon.targetVehicleIdx < world.convoy.length) {
        const vehicle = world.convoy[harpoon.targetVehicleIdx];
        if (harpoon.targetPlateIdx < vehicle.plates.length) {
          const plate = vehicle.plates[harpoon.targetPlateIdx];
          if (!plate.detached) {
            vec3Copy(scratchTargetPos, plate.worldPos);
            validTarget = true;
            nextStatus = 'LATCHED_PLATE';
            code = plate.slot;
          }
        }
      }
    } else if (harpoon.targetPillarIdx >= 0) {
      if (harpoon.targetPillarIdx < world.pillars.length) {
        computePillarAnchor(world, harpoon.targetPillarIdx);
        validTarget = true;
        nextStatus = 'LATCHED_PILLAR';
        code = 'PILLAR';
      }
    } else if (isBeastTargetable(world)) {
      vec3Copy(scratchTargetPos, world.beast.pos);
      validTarget = true;
      nextStatus = 'LATCHED_BEAST';
      code = 'BEAST';
    }

    if (!validTarget) {
      beginRetract(harpoon);
      return;
    }

    vec3Sub(scratchDelta, scratchTargetPos, harpoon.tipPos);
    const distToTarget = vec3Len(scratchDelta);
    const speed = world.tuning.harpoonProjectileSpeedMps;
    const step = speed * dt;

    if (distToTarget <= LATCH_SNAP_DIST_M || distToTarget <= step) {
      vec3Copy(harpoon.tipPos, scratchTargetPos);
      vec3Set(harpoon.tipVel, 0, 0, 0);
      const latchLen = vec3Distance(scratchAnchor, scratchTargetPos);
      harpoon.currentLengthM = latchLen;
      harpoon.restLengthM = Math.max(MIN_REST_LENGTH_M, latchLen);
      harpoon.status = nextStatus;
      if (nextStatus === 'LATCHED_BEAST') {
        world.beast.anchoredTimerSec = Math.max(world.beast.anchoredTimerSec, 3.0);
      }
      const entityIdx = harpoon.targetVehicleIdx >= 0 ? harpoon.targetVehicleIdx : harpoon.targetPillarIdx;
      emitEvent(world.events, 'HARPOON_LATCHED', tick, latchLen, entityIdx, harpoon.targetPlateIdx, code);
      return;
    }

    vec3NormalizeSafe(scratchDir, scratchDelta, rig.forward.x, rig.forward.y, rig.forward.z);
    vec3AddScaled(harpoon.tipPos, harpoon.tipPos, scratchDir, step);
    harpoon.tipVel.x = scratchDir.x * speed;
    harpoon.tipVel.y = scratchDir.y * speed;
    harpoon.tipVel.z = scratchDir.z * speed;
    harpoon.currentLengthM = vec3Distance(scratchAnchor, harpoon.tipPos);

    if (harpoon.currentLengthM > world.tuning.harpoonMaxRangeM + 10) {
      beginRetract(harpoon);
    }
    return;
  }

  if (harpoon.status === 'LATCHED_PLATE') {
    const vIdx = harpoon.targetVehicleIdx;
    const pIdx = harpoon.targetPlateIdx;
    if (vIdx < 0 || vIdx >= world.convoy.length) {
      beginRetract(harpoon);
      return;
    }
    const vehicle = world.convoy[vIdx];
    if (pIdx < 0 || pIdx >= vehicle.plates.length) {
      beginRetract(harpoon);
      return;
    }
    const plate = vehicle.plates[pIdx];
    if (plate.detached || vehicle.hijacked) {
      beginRetract(harpoon);
      return;
    }

    vec3Copy(harpoon.tipPos, plate.worldPos);
    vec3Copy(harpoon.tipVel, vehicle.vel);
    vec3Sub(scratchDelta, plate.worldPos, scratchAnchor);
    const len = vec3Len(scratchDelta);
    harpoon.currentLengthM = len;
    vec3NormalizeSafe(scratchDir, scratchDelta, rig.right.x, 0, rig.right.z);

    const tensionN = computeTetherTension(world, dt, vehicle.vel.x, vehicle.vel.y, vehicle.vel.z);
    if (tensionN > 0) {
      applyRigTetherForce(world, dt, tensionN, RIG_WINCH_LEVER_M);

      // Opposing lateral pull (yanks vehicle lane offset) and right-handed yaw torque.
      const isTanker = vehicle.role === 'ICHOR_TANKER';
      const vehicleMass = isTanker ? TANKER_MASS_KG : ESCORT_MASS_KG;
      const vehicleInertia = isTanker ? TANKER_YAW_INERTIA : ESCORT_YAW_INERTIA;
      const oppFx = -scratchDir.x * tensionN;
      const oppFz = -scratchDir.z * tensionN;
      vehicle.vel.x += (oppFx / vehicleMass) * dt;
      vehicle.vel.z += (oppFz / vehicleMass) * dt;

      const latPull = oppFx * vehicle.right.x + oppFz * vehicle.right.z;
      vehicle.lateralOffsetM = clamp(
        vehicle.lateralOffsetM + (latPull / vehicleMass) * dt * 2.2,
        -12,
        12
      );

      const plateOffX = plate.worldPos.x - vehicle.pos.x;
      const plateOffZ = plate.worldPos.z - vehicle.pos.z;
      const tankerTauY = plateOffZ * oppFx - plateOffX * oppFz;
      vehicle.angularVelY = clamp(vehicle.angularVelY + (tankerTauY / vehicleInertia) * dt, -2.5, 2.5);
    }

    const tuningScale = Math.max(0.2, world.tuning.armorPlateBreakForceN / 26000);
    const effectiveBreakForceN =
      plate.breakForceN * tuningScale * (rig.thermiteOilActive ? world.tuning.thermiteBreakMult : 1.0);
    if (tensionN >= effectiveBreakForceN || plate.armorIntegrity <= 0) {
      plate.detached = true;
      plate.worldVel.x = vehicle.vel.x - scratchDir.x * 16;
      plate.worldVel.y = 7.5;
      plate.worldVel.z = vehicle.vel.z - scratchDir.z * 16;
      world.quest.platesRipped++;
      world.hitstopFramesRemaining = Math.max(world.hitstopFramesRemaining, 4);
      emitEvent(world.events, 'ARMOR_PLATE_RIPPED', tick, tensionN, vIdx, pIdx, plate.slot);
      beginRetract(harpoon);
    }
    return;
  }

  if (harpoon.status === 'LATCHED_BEAST') {
    const beast = world.beast;
    if (!isBeastTargetable(world)) {
      beginRetract(harpoon);
      return;
    }

    vec3Copy(harpoon.tipPos, beast.pos);
    vec3Copy(harpoon.tipVel, beast.vel);
    vec3Sub(scratchDelta, beast.pos, scratchAnchor);
    harpoon.currentLengthM = vec3Len(scratchDelta);
    vec3NormalizeSafe(scratchDir, scratchDelta, rig.forward.x, 0, rig.forward.z);

    beast.anchoredTimerSec = Math.max(beast.anchoredTimerSec, 3.0);

    const tensionN = computeTetherTension(world, dt, beast.vel.x, beast.vel.y, beast.vel.z);
    if (tensionN > 0) {
      applyRigTetherForce(world, dt, tensionN, RIG_WINCH_LEVER_M);
      if (!beast.onTankerRoof) {
        beast.vel.x -= ((scratchDir.x * tensionN) / BEAST_MASS_KG) * dt;
        beast.vel.z -= ((scratchDir.z * tensionN) / BEAST_MASS_KG) * dt;
      }
    }
    return;
  }

  if (harpoon.status === 'LATCHED_PILLAR') {
    const pIdx = harpoon.targetPillarIdx;
    if (pIdx < 0 || pIdx >= world.pillars.length) {
      beginRetract(harpoon);
      return;
    }

    computePillarAnchor(world, pIdx);
    vec3Copy(harpoon.tipPos, scratchTargetPos);
    vec3Set(harpoon.tipVel, 0, 0, 0);
    vec3Sub(scratchDelta, scratchTargetPos, scratchAnchor);
    harpoon.currentLengthM = vec3Len(scratchDelta);
    vec3NormalizeSafe(scratchDir, scratchDelta, rig.right.x, 0, rig.right.z);

    const tensionN = computeTetherTension(world, dt, 0, 0, 0);
    if (tensionN > 0) {
      applyRigTetherForce(world, dt, tensionN, RIG_SLING_LEVER_M);
    }
  }
}
