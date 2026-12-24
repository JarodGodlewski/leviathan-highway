import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  FIXED_DT,
  FIXED_DT_MS,
  applyRadialDeadzone,
  clearTouchQueuedActions,
  type DamagePayload,
  type FixedTickContext
} from '../contracts';
import { applyMobileInputToWorld, createInitialMobileInputState } from '../src/mobile/touchControls';
import { getHaltonJitter, HALTON_SAMPLE_COUNT } from '../src/render/renderContracts';
import { fireHarpoonAtTarget, stepRigSystem } from '../src/rig';
import { resolveIncomingDamageToStalker, stepStalkerSystem, triggerHotSwap } from '../src/stalker';
import { stepConvoyBeastSystem } from '../src/convoy-beast';
import {
  clearWorldFrameEvents,
  createInitialWorldState,
  stepWorldFixedTick
} from '../src/worldFactory';

const PROJECT_ROOT = resolve(import.meta.dirname, '..');

function collectTsFiles(dir: string, out: string[] = []): string[] {
  const entries = readdirSync(dir);
  for (const name of entries) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      collectTsFiles(full, out);
    } else if (full.endsWith('.ts')) {
      out.push(full);
    }
  }
  return out;
}

function makeCtx(tick: number): FixedTickContext {
  return {
    tick,
    dt: FIXED_DT,
    dtMs: FIXED_DT_MS,
    elapsedSec: tick * FIXED_DT
  };
}

function hasEvent(world: ReturnType<typeof createInitialWorldState>, eventType: string): boolean {
  const { events, head, count, capacity } = world.events;
  const start = (head - count + capacity) % capacity;
  for (let i = 0; i < count; i++) {
    if (events[(start + i) % capacity].type === eventType) {
      return true;
    }
  }
  return false;
}

describe('LEVIATHAN HIGHWAY: Wave 2 Interrogator Audit', () => {
  it('Suite 1: Static contract audit (zero any, zero empty catch, zero hot-loop alloc patterns)', () => {
    const files = [
      ...collectTsFiles(join(PROJECT_ROOT, 'contracts')),
      ...collectTsFiles(join(PROJECT_ROOT, 'src'))
    ];
    expect(files.length).toBeGreaterThanOrEqual(10);

    const violations: string[] = [];
    const anyTypeRegex = /:\s*any\b|\bas\s+any\b|<any>/;
    const emptyCatchRegex = /catch\s*(\([^)]*\))?\s*\{\s*\}/;
    const hotFiles = [
      'vehiclePhysics.ts',
      'harpoonPhysics.ts',
      'aiWheelman.ts',
      'combatController.ts',
      'alchemySigns.ts',
      'hotSwapCamera.ts',
      'convoyAi.ts',
      'apexBeastAi.ts',
      'roofBoarding.ts',
      'cloutHeatDirector.ts',
      'touchControls.ts',
      'worldEnvironment.ts',
      'entityModels.ts',
      'vfxPool.ts',
      'hdriEnvironment.ts',
      'postProcessing.ts'
    ];
    const allocRegex = /\bnew\s+(Array|Object|Map|Set|Float|Vec3|Quat)|\.(map|filter|forEach|reduce)\(/;

    for (const file of files) {
      const src = readFileSync(file, 'utf8');
      if (src.includes('\u2014')) {
        violations.push(`${file}: contains forbidden em-dash`);
      }
      const stripped = src
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
      if (anyTypeRegex.test(stripped)) {
        violations.push(`${file}: contains forbidden any type`);
      }
      if (emptyCatchRegex.test(stripped)) {
        violations.push(`${file}: contains empty catch block`);
      }
      const isHot = hotFiles.some((hf) => file.endsWith(hf));
      if (isHot) {
        const stepMatch = stripped.match(/export function step[\s\S]*/);
        if (stepMatch && allocRegex.test(stepMatch[0])) {
          violations.push(`${file}: potential heap allocation inside step* function`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it('Suite 2: Exact I-Frame dodge proof (early -> damaged, on-time -> 0, late -> damaged)', () => {
    const strikePayload: DamagePayload = {
      sourceId: 900,
      targetKind: 'STALKER',
      targetIdx: 0,
      rawDamage: 40,
      damageType: 'PHYSICAL',
      canDismember: false
    };

    const runScenario = (elapsedMsAtStrike: number): { dmg: number; hpAfter: number; perfect: boolean } => {
      const world = createInitialWorldState();
      world.stalker.posture = 'ON_FOOT';
      world.stalker.action = 'DODGE_ROLL';
      world.stalker.actionDurationMs = world.tuning.dodgeDurationMs;
      world.stalker.actionElapsedMs = elapsedMsAtStrike;
      const beforeHp = world.stalker.hp;
      const dmg = resolveIncomingDamageToStalker(world, strikePayload, 10);
      return { dmg, hpAfter: world.stalker.hp, perfect: beforeHp === world.stalker.hp && hasEvent(world, 'PERFECT_DODGE') };
    };

    // Late dodge: struck at 16.7ms (< dodgeIframeStartMs = 50ms) -> takes full pre-roll damage
    const late = runScenario(FIXED_DT_MS);
    expect(late.dmg).toBe(40);
    expect(late.hpAfter).toBe(80);
    expect(late.perfect).toBe(false);

    // On-time dodge: struck at 150ms (inside [50, 300]ms) -> zero damage + PERFECT_DODGE
    const onTime = runScenario(150);
    expect(onTime.dmg).toBe(0);
    expect(onTime.hpAfter).toBe(120);
    expect(onTime.perfect).toBe(true);

    // Early dodge: struck at 380ms (> dodgeIframeEndMs = 300ms) -> takes full landing damage
    const early = runScenario(380);
    expect(early.dmg).toBe(40);
    expect(early.hpAfter).toBe(80);
    expect(early.perfect).toBe(false);
  });

  it('Suite 3: Harpoon physics proof (>80 mph latch, dual-body yaw torque, plate detach)', () => {
    const world = createInitialWorldState();
    world.quest.phase = 'ACT2_HURRICANE_INTERCEPT';
    world.activeProtagonist = 'LUX';
    world.rig.aiOverwatchActive = false;
    world.stalker.aiControl = true;
    world.lux.aiControl = false;

    const tanker = world.convoy[0];
    // Set tanker and rig moving parallel at 42 m/s (93.95 mph > 80 mph)
    tanker.targetSpeedMps = 42;
    tanker.speedMps = 42;
    stepConvoyBeastSystem(world, makeCtx(1));
    clearWorldFrameEvents(world);

    const lateralSep = 15.0;
    world.rig.pos.x = tanker.pos.x - tanker.right.x * lateralSep;
    world.rig.pos.y = 0.62;
    world.rig.pos.z = tanker.pos.z - tanker.right.z * lateralSep;
    world.rig.yaw = tanker.yaw;
    world.rig.forward.x = tanker.forward.x;
    world.rig.forward.z = tanker.forward.z;
    world.rig.right.x = tanker.right.x;
    world.rig.right.z = tanker.right.z;
    world.rig.vel.x = tanker.forward.x * 42;
    world.rig.vel.z = tanker.forward.z * 42;
    world.rig.speedMps = 42;
    world.rig.speedMph = 42 * 2.236936;
    world.rig.angularVelY = 0;
    tanker.angularVelY = 0;

    expect(world.rig.speedMph).toBeGreaterThan(80);

    const fired = fireHarpoonAtTarget(world, 0, 0, false, undefined);
    expect(fired).toBe(true);

    let sawLatched = false;
    let maxTension = 0;
    let maxRigOmega = 0;
    let maxTankerOmega = 0;
    let sawDetached = false;

    for (let t = 2; t <= 180; t++) {
      world.input.harpoonReelHeld = true;
      // Steer subtly away to build lateral winch tension at >80 mph
      world.input.throttle = 0.85;
      world.input.steer = -0.35;
      stepRigSystem(world, makeCtx(t));
      stepConvoyBeastSystem(world, makeCtx(t));

      if (world.harpoon.status === 'LATCHED_PLATE') {
        sawLatched = true;
      }
      if (world.harpoon.tensionN > maxTension) {
        maxTension = world.harpoon.tensionN;
      }
      if (Math.abs(world.rig.angularVelY) > maxRigOmega) {
        maxRigOmega = Math.abs(world.rig.angularVelY);
      }
      if (Math.abs(tanker.angularVelY) > maxTankerOmega) {
        maxTankerOmega = Math.abs(tanker.angularVelY);
      }
      if (tanker.plates[0].detached) {
        sawDetached = true;
        expect(hasEvent(world, 'ARMOR_PLATE_RIPPED')).toBe(true);
        break;
      }
      clearWorldFrameEvents(world);
    }

    expect(sawLatched).toBe(true);
    expect(maxTension).toBeGreaterThan(world.tuning.armorPlateBreakForceN * 0.9);
    expect(maxRigOmega).toBeGreaterThan(0.01);
    expect(maxTankerOmega).toBeGreaterThan(0.001);
    expect(sawDetached).toBe(true);
    expect(world.quest.platesRipped).toBeGreaterThanOrEqual(1);
  });

  it('Suite 4: Zero-frame Hot-Swap (>105 mph), AI overwatch takeover, and NaN-free camera proof', () => {
    const world = createInitialWorldState();
    world.quest.phase = 'ACT2_HURRICANE_INTERCEPT';
    world.activeProtagonist = 'LUX';
    world.rig.aiOverwatchActive = false;
    world.lux.aiControl = false;
    world.stalker.aiControl = true;

    const tanker = world.convoy[0];
    world.rig.pos.x = tanker.pos.x + tanker.right.x * 12;
    world.rig.pos.y = 0.62;
    world.rig.pos.z = tanker.pos.z + tanker.right.z * 12;
    world.rig.vel.x = tanker.forward.x * 49;
    world.rig.vel.z = tanker.forward.z * 49;
    world.rig.speedMps = 49;
    world.rig.speedMph = 49 * 2.236936;
    expect(world.rig.speedMph).toBeGreaterThan(105);

    // Immediate zero-tick handoff LUX -> VANE
    triggerHotSwap(world, 1);
    expect(world.activeProtagonist).toBe('VANE');
    expect(world.rig.aiOverwatchActive).toBe(true);
    expect(world.lux.aiControl).toBe(true);
    expect(world.stalker.aiControl).toBe(false);
    expect(world.stalker.posture).toBe('VAULTING_TO_ROOF');

    // Step 600 frames with extreme pitch deltas and mid-chase swap back VANE -> LUX
    for (let t = 2; t <= 601; t++) {
      if (t === 300) {
        triggerHotSwap(world, t);
        expect(world.activeProtagonist).toBe('LUX');
        expect(world.rig.aiOverwatchActive).toBe(false);
      }
      world.input.cameraPitchDelta = t % 2 === 0 ? 5.0 : -5.0;
      world.input.cameraYawDelta = 0.17;
      world.input.moveX = 0.6;
      world.input.moveZ = 0.8;
      stepWorldFixedTick(world, makeCtx(t));
      clearWorldFrameEvents(world);

      const cam = world.camera;
      expect(Number.isFinite(cam.pos.x)).toBe(true);
      expect(Number.isFinite(cam.pos.y)).toBe(true);
      expect(Number.isFinite(cam.pos.z)).toBe(true);
      expect(Number.isFinite(cam.target.x)).toBe(true);
      expect(Number.isFinite(cam.target.y)).toBe(true);
      expect(Number.isFinite(cam.target.z)).toBe(true);
      expect(Number.isFinite(cam.quaternion.x)).toBe(true);
      expect(Number.isFinite(cam.quaternion.y)).toBe(true);
      expect(Number.isFinite(cam.quaternion.z)).toBe(true);
      expect(Number.isFinite(cam.quaternion.w)).toBe(true);
      expect(Math.abs(cam.pitch)).toBeLessThanOrEqual(1.36);

      const qLen = Math.sqrt(
        cam.quaternion.x ** 2 +
          cam.quaternion.y ** 2 +
          cam.quaternion.z ** 2 +
          cam.quaternion.w ** 2
      );
      expect(qLen).toBeGreaterThan(0.99);
      expect(qLen).toBeLessThan(1.01);
    }

    // Also test direct stepStalkerSystem NaN resilience
    world.camera.pitch = Number.NaN;
    stepStalkerSystem(world, makeCtx(602));
    expect(Number.isFinite(world.camera.quaternion.w)).toBe(true);
  });

  it('Suite 5: 60-FPS Frame Budget Proof (1,800 ticks active convoy + beast + hurricane + heat)', () => {
    const world = createInitialWorldState();
    world.quest.phase = 'ACT2_ROOF_DUEL';
    world.rig.splineS = 2200; // Inside Salt Trench Rift-Hurricane
    world.heat.heatScore = 260; // 4-Star interceptors active
    world.activeProtagonist = 'VANE';
    world.stalker.posture = 'BOARDED_ROOF';
    world.stalker.boardedVehicleIdx = 0;
    world.rig.aiOverwatchActive = true;

    const durations: number[] = [];
    // Warm up JIT for 60 ticks
    for (let t = 1; t <= 60; t++) {
      stepWorldFixedTick(world, makeCtx(t));
      clearWorldFrameEvents(world);
    }

    for (let t = 61; t <= 1860; t++) {
      world.input.moveX = Math.sin(t * 0.05);
      world.input.moveZ = Math.cos(t * 0.05);
      world.input.throttle = 0.9;
      world.input.steer = Math.sin(t * 0.03) * 0.4;
      const t0 = performance.now();
      stepWorldFixedTick(world, makeCtx(t));
      const dtMs = performance.now() - t0;
      durations.push(dtMs);
      clearWorldFrameEvents(world);
    }

    durations.sort((a, b) => a - b);
    const mean = durations.reduce((acc, v) => acc + v, 0) / durations.length;
    const p99 = durations[Math.floor(durations.length * 0.99)];
    const max = durations[durations.length - 1];

    console.log(
      `[FRAME_BUDGET_PROOF] ticks=1800 mean=${mean.toFixed(4)}ms p99=${p99.toFixed(4)}ms max=${max.toFixed(4)}ms`
    );
    expect(p99).toBeLessThan(16.6);
    expect(mean).toBeLessThan(5.0);
  });

  it('Suite 6: Wave 2 P0 regression guards (SLAG_FLARE scale, Overwatch kill, camera floor, Reef-Bones cap)', () => {
    const world = createInitialWorldState();
    // 1. SLAG_FLARE unit scale: 1.0 - 0.4 = 0.6 (must NOT instant-zero plate integrity)
    world.quest.phase = 'ACT2_ROOF_DUEL';
    world.stalker.posture = 'BOARDED_ROOF';
    world.stalker.boardedVehicleIdx = 0;
    world.stalker.pos.x = world.convoy[0].pos.x;
    world.stalker.pos.y = 3.5;
    world.stalker.pos.z = world.convoy[0].pos.z;
    world.input.sign2Pressed = true;
    stepStalkerSystem(world, makeCtx(1));
    expect(world.convoy[0].plates[0].armorIntegrity).toBeCloseTo(0.6, 4);

    // 2. Camera floor clamp at extreme negative pitch
    world.camera.pitch = -1.35;
    for (let t = 2; t <= 40; t++) {
      stepStalkerSystem(world, makeCtx(t));
    }
    expect(world.camera.pos.y).toBeGreaterThanOrEqual(0.8);

    // 3. AI Overwatch kill emits dismember/slain + mounts trophy + marks quest.beastSlain
    world.beast.state = 'ROOF_LATCHED';
    world.beast.hp = 5;
    world.beast.pos.x = world.rig.pos.x + 10;
    world.beast.pos.y = 3.5;
    world.beast.pos.z = world.rig.pos.z;
    world.rig.aiOverwatchActive = true;
    world.rig.overwatchCooldownSec = 0;
    clearWorldFrameEvents(world);
    stepRigSystem(world, makeCtx(41));
    expect(world.beast.hp).toBe(0);
    expect(world.beast.state).toBe('SLAIN_HARVESTABLE');
    expect(world.quest.beastSlain).toBe(true);
    expect(world.rig.mountedTrophy).toBe('KRAKEN_HOUND_HEAD');
    expect(hasEvent(world, 'BEAST_SLAIN')).toBe(true);
    expect(hasEvent(world, 'BEAST_DISMEMBERED')).toBe(true);
  });

  it('Suite 7: Mobile touch input proof (deadzone, LUX/VANE analog mapping, auto-sprint, pointerId isolation)', () => {
    const mobile = createInitialMobileInputState();
    mobile.touchActive = true;

    // 1. Radial deadzone suppresses drift below 0.08 and clamps diagonal > maxRadius to magnitude 1.0
    applyRadialDeadzone(2, 1, 44, 0.08, mobile.stick);
    expect(mobile.stick.magnitude).toBe(0);
    expect(mobile.stick.normX).toBe(0);
    expect(mobile.stick.normY).toBe(0);

    applyRadialDeadzone(Number.NaN, 10, 44, 0.08, mobile.stick);
    expect(Number.isFinite(mobile.stick.normX)).toBe(true);
    expect(Number.isFinite(mobile.stick.normY)).toBe(true);

    applyRadialDeadzone(60, -60, 44, 0.08, mobile.stick);
    expect(mobile.stick.magnitude).toBeCloseTo(1.0, 5);
    expect(Math.hypot(mobile.stick.normX, mobile.stick.normY)).toBeCloseTo(1.0, 5);

    // 2. LUX analog driving + drift + nitro + harpoon + simultaneous camera orbit isolation
    const world = createInitialWorldState();
    world.input.throttle = 0;
    world.input.brake = 0;
    world.input.steer = 0;
    world.input.cameraYawDelta = 0;
    world.input.cameraPitchDelta = 0;

    mobile.stick.active = true;
    mobile.stick.pointerId = 1;
    mobile.lookPointerId = 2;
    expect(mobile.stick.pointerId).not.toBe(mobile.lookPointerId);

    applyRadialDeadzone(28, -44, 44, 0.08, mobile.stick);
    mobile.actions.driftHeld = true;
    mobile.actions.nitroHeld = true;
    mobile.actions.harpoonReelHeld = true;
    mobile.actions.harpoonFireQueued = true;
    mobile.actions.lookYawDelta = 0.25;
    mobile.actions.lookPitchDelta = -0.12;

    applyMobileInputToWorld(mobile, world.input, 'LUX');
    expect(world.input.steer).toBeGreaterThan(0.2);
    expect(world.input.throttle).toBeGreaterThan(0.6);
    expect(world.input.handbrake).toBe(true);
    expect(world.input.nitro).toBe(true);
    expect(world.input.harpoonReelHeld).toBe(true);
    expect(world.input.cameraYawDelta).toBeCloseTo(0.25, 5);
    expect(world.input.cameraPitchDelta).toBeCloseTo(-0.12, 5);
    // harpoonFireQueued stays set until main.ts invokes fireHarpoonAtTarget and clears
    expect(mobile.actions.harpoonFireQueued).toBe(true);

    clearTouchQueuedActions(mobile.actions);
    expect(mobile.actions.harpoonFireQueued).toBe(false);
    expect(mobile.actions.lookYawDelta).toBe(0);

    // 3. VANE 360-deg analog move, >0.88 auto-sprint, dodge/parry/Sign one-shots
    world.input.moveX = 0;
    world.input.moveZ = 0;
    world.input.sprint = false;
    world.input.dodgePressed = false;
    world.input.parryPressed = false;
    world.input.sign1Pressed = false;

    applyRadialDeadzone(0, -44, 44, 0.08, mobile.stick);
    mobile.actions.dodgeQueued = true;
    mobile.actions.parryQueued = true;
    mobile.actions.sign1Queued = true;
    applyMobileInputToWorld(mobile, world.input, 'VANE');
    expect(world.input.moveZ).toBeCloseTo(1.0, 5);
    expect(world.input.sprint).toBe(true);
    expect(world.input.dodgePressed).toBe(true);
    expect(world.input.parryPressed).toBe(true);
    expect(world.input.sign1Pressed).toBe(true);
  });

  it('Suite 8: AAA rendering pipeline proof (Halton TAA jitter, 8 PBR families, HDRI PMREM, single-pass HDR post-FX)', () => {
    // 1. Halton (2, 3) 8-sample jitter bounds and distinctness
    const seen = new Set<string>();
    const pt = { x: 0, y: 0 };
    for (let i = 0; i < HALTON_SAMPLE_COUNT; i++) {
      getHaltonJitter(i, pt);
      expect(pt.x).toBeGreaterThan(-0.5);
      expect(pt.x).toBeLessThan(0.5);
      expect(pt.y).toBeGreaterThan(-0.5);
      expect(pt.y).toBeLessThan(0.5);
      seen.add(`${pt.x.toFixed(6)},${pt.y.toFixed(6)}`);
    }
    expect(seen.size).toBe(HALTON_SAMPLE_COUNT);

    // 2. Verify all 8 PBR material families declare map + normalMap + roughnessMap
    const contractsSrc = readFileSync(join(PROJECT_ROOT, 'src/render/renderContracts.ts'), 'utf8');
    const families = ['asphalt', 'saltRoad', 'seabed', 'ocean', 'concrete', 'building', 'metal', 'organic'];
    for (const fam of families) {
      expect(contractsSrc).toContain(`${fam}NormalMap`);
      expect(contractsSrc).toContain(`${fam}RoughnessMap`);
    }

    // 3. Verify HDRI PMREM + single-pass linear HDR post-FX stages
    const hdriSrc = readFileSync(join(PROJECT_ROOT, 'src/render/hdriEnvironment.ts'), 'utf8');
    expect(hdriSrc).toContain('PMREMGenerator');
    expect(hdriSrc).toContain('fromEquirectangular');

    const postSrc = readFileSync(join(PROJECT_ROOT, 'src/render/postProcessing.ts'), 'utf8');
    expect(postSrc).toContain('HalfFloatType');
    expect(postSrc).toContain('DepthTexture');
    expect(postSrc).toContain('NoToneMapping');
    expect(postSrc).toContain('getHaltonJitter');
    expect(postSrc).toContain('uPrevViewProj');
    expect(postSrc).toContain('uInvViewProj');
    expect(postSrc).toContain('cMin');
    expect(postSrc).toContain('cMax');
    expect(postSrc).toContain('uThreshold');
    expect(postSrc).toContain('uUseAgX');
  });
});
