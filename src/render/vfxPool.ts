import * as THREE from 'three';
import type { HarpoonStatus, StalkerAction, WorldState } from '../../contracts';

export interface VfxPoolHandle {
  update: (world: WorldState, dt: number, elapsedSec: number, turretWorldPos: THREE.Vector3) => void;
  dispose: () => void;
}

const SMOKE_COUNT = 96;
const SPARK_COUNT = 64;
const RAIN_COUNT = 320;
const BOLT_POINTS = 13;
const BRANCH_POINTS = 5;
const MAX_TRACKED_PLATES = 16;

// Pre-allocated module-level math scratch objects (zero allocations in update)
const scratchPos = new THREE.Vector3();
const scratchScale = new THREE.Vector3();
const scratchDir = new THREE.Vector3();
const scratchQuat = new THREE.Quaternion();
const scratchMat4 = new THREE.Matrix4();
const scratchColor = new THREE.Color();
const scratchVecA = new THREE.Vector3();
const scratchVecB = new THREE.Vector3();
const AXIS_Y = new THREE.Vector3(0, 1, 0);
const AXIS_Z = new THREE.Vector3(0, 0, 1);

// Read-only palette constants (sparks calibrated for linear HDR bloom)
const COL_SMOKE_DARK = new THREE.Color('#475569');
const COL_SMOKE_SALT = new THREE.Color('#c2b28f');
const COL_SMOKE_NITRO = new THREE.Color('#67e8f9');
const COL_SPARK_AMBER = new THREE.Color('#fbbf24').multiplyScalar(2.6);
const COL_SPARK_CYAN = new THREE.Color('#38f9ff').multiplyScalar(2.5);
const COL_SPARK_CRIMSON = new THREE.Color('#fb7185').multiplyScalar(2.6);
const COL_CABLE_AMBER = new THREE.Color('#f59e0b');
const COL_CABLE_HOT = new THREE.Color('#ef4444');
const COL_CABLE_WHITE = new THREE.Color('#fff1e0');
const COL_RAIN_STORM = new THREE.Color('#a5f3fc');
const COL_RAIN_SALT = new THREE.Color('#e2d4b7');

function clampNum(v: number, min: number, max: number): number {
  if (v < min) return min;
  if (v > max) return max;
  return v;
}

export function createVfxPool(
  scene: THREE.Scene,
  glowSpriteMap: THREE.Texture
): VfxPoolHandle {
  const ownedGeometries: THREE.BufferGeometry[] = [];
  const ownedMaterials: THREE.Material[] = [];
  const ownedRoots: THREE.Object3D[] = [];

  function trackGeo<T extends THREE.BufferGeometry>(g: T): T {
    ownedGeometries.push(g);
    return g;
  }

  function trackMat<T extends THREE.Material>(m: T): T {
    ownedMaterials.push(m);
    return m;
  }

  function addRoot<T extends THREE.Object3D>(obj: T): T {
    scene.add(obj);
    ownedRoots.push(obj);
    return obj;
  }

  // Deterministic inline XorShift32 PRNG (zero allocations)
  let rngSeed = 0x51c9b2e7;
  function rand01(): number {
    let x = rngSeed | 0;
    if (x === 0) x = 0x6d2b79f5;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    rngSeed = x;
    return ((x >>> 0) & 0x0fffffff) / 0x10000000;
  }

  // =========================================================================
  // 1. INSTANCED TIRE SMOKE & SALT DUST PLUMES (96 pooled lit spheres)
  // =========================================================================
  const smokeGeo = trackGeo(new THREE.IcosahedronGeometry(0.55, 1));
  const smokeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.85,
      transparent: true,
      opacity: 0.48,
      depthWrite: false
    })
  );
  const smokeMesh = addRoot(new THREE.InstancedMesh(smokeGeo, smokeMat, SMOKE_COUNT));
  smokeMesh.frustumCulled = false;
  smokeMesh.castShadow = false;
  smokeMesh.receiveShadow = false;

  const smokePos = new Float32Array(SMOKE_COUNT * 3);
  const smokeVel = new Float32Array(SMOKE_COUNT * 3);
  const smokeLife = new Float32Array(SMOKE_COUNT);
  const smokeMaxLife = new Float32Array(SMOKE_COUNT);
  const smokeBaseSize = new Float32Array(SMOKE_COUNT);
  let smokeCursor = 0;

  scratchScale.set(0, 0, 0);
  scratchQuat.identity();
  scratchPos.set(0, -999, 0);
  scratchMat4.compose(scratchPos, scratchQuat, scratchScale);
  for (let i = 0; i < SMOKE_COUNT; i++) {
    smokeMesh.setMatrixAt(i, scratchMat4);
    smokeMesh.setColorAt(i, COL_SMOKE_DARK);
  }
  smokeMesh.instanceMatrix.needsUpdate = true;
  if (smokeMesh.instanceColor) {
    smokeMesh.instanceColor.needsUpdate = true;
  }

  function spawnSmoke(
    px: number,
    py: number,
    pz: number,
    vx: number,
    vy: number,
    vz: number,
    size: number,
    lifeSec: number,
    kind: number
  ): void {
    const idx = smokeCursor;
    smokeCursor = (smokeCursor + 1) % SMOKE_COUNT;
    const o = idx * 3;
    smokePos[o] = px;
    smokePos[o + 1] = py;
    smokePos[o + 2] = pz;
    smokeVel[o] = vx;
    smokeVel[o + 1] = vy;
    smokeVel[o + 2] = vz;
    smokeLife[idx] = lifeSec;
    smokeMaxLife[idx] = lifeSec;
    smokeBaseSize[idx] = size;

    if (kind === 1) {
      smokeMesh.setColorAt(idx, COL_SMOKE_SALT);
    } else if (kind === 2) {
      smokeMesh.setColorAt(idx, COL_SMOKE_NITRO);
    } else {
      smokeMesh.setColorAt(idx, COL_SMOKE_DARK);
    }
    if (smokeMesh.instanceColor) {
      smokeMesh.instanceColor.needsUpdate = true;
    }
  }

  // =========================================================================
  // 2. INSTANCED METALLIC SPARKS (64 pooled HDR stretched boxes)
  // =========================================================================
  const sparkGeo = trackGeo(new THREE.BoxGeometry(0.065, 0.065, 0.72));
  const sparkMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const sparkMesh = addRoot(new THREE.InstancedMesh(sparkGeo, sparkMat, SPARK_COUNT));
  sparkMesh.frustumCulled = false;

  const sparkPos = new Float32Array(SPARK_COUNT * 3);
  const sparkVel = new Float32Array(SPARK_COUNT * 3);
  const sparkLife = new Float32Array(SPARK_COUNT);
  const sparkMaxLife = new Float32Array(SPARK_COUNT);
  let sparkCursor = 0;

  for (let i = 0; i < SPARK_COUNT; i++) {
    sparkMesh.setMatrixAt(i, scratchMat4);
    sparkMesh.setColorAt(i, COL_SPARK_AMBER);
  }
  sparkMesh.instanceMatrix.needsUpdate = true;
  if (sparkMesh.instanceColor) {
    sparkMesh.instanceColor.needsUpdate = true;
  }

  function spawnSparkBurst(
    px: number,
    py: number,
    pz: number,
    count: number,
    speed: number,
    kind: number
  ): void {
    const col = kind === 1 ? COL_SPARK_CYAN : kind === 2 ? COL_SPARK_CRIMSON : COL_SPARK_AMBER;
    for (let i = 0; i < count; i++) {
      const idx = sparkCursor;
      sparkCursor = (sparkCursor + 1) % SPARK_COUNT;
      const o = idx * 3;
      const theta = rand01() * Math.PI * 2;
      const elev = 0.2 + rand01() * 0.9;
      const spd = speed * (0.45 + rand01() * 0.75);
      sparkPos[o] = px + (rand01() - 0.5) * 0.35;
      sparkPos[o + 1] = py + (rand01() - 0.5) * 0.35;
      sparkPos[o + 2] = pz + (rand01() - 0.5) * 0.35;
      sparkVel[o] = Math.cos(theta) * spd;
      sparkVel[o + 1] = elev * spd * 0.75;
      sparkVel[o + 2] = Math.sin(theta) * spd;
      const life = 0.20 + rand01() * 0.28;
      sparkLife[idx] = life;
      sparkMaxLife[idx] = life;
      sparkMesh.setColorAt(idx, col);
    }
    if (sparkMesh.instanceColor) {
      sparkMesh.instanceColor.needsUpdate = true;
    }
  }

  // =========================================================================
  // 3. RIFT-HURRICANE RAIN / SALT STREAKS (320 pooled line segments)
  // =========================================================================
  const rainPositions = new Float32Array(RAIN_COUNT * 6);
  for (let i = 0; i < RAIN_COUNT; i++) {
    const rx = (rand01() - 0.5) * 92;
    const ry = rand01() * 38;
    const rz = (rand01() - 0.5) * 92;
    const o = i * 6;
    rainPositions[o] = rx;
    rainPositions[o + 1] = ry;
    rainPositions[o + 2] = rz;
    rainPositions[o + 3] = rx;
    rainPositions[o + 4] = ry - 2.8;
    rainPositions[o + 5] = rz;
  }
  const rainGeo = trackGeo(new THREE.BufferGeometry());
  const rainAttr = new THREE.BufferAttribute(rainPositions, 3);
  rainGeo.setAttribute('position', rainAttr);
  const rainMat = trackMat(
    new THREE.LineBasicMaterial({
      color: '#a5f3fc',
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    })
  );
  const rainLines = addRoot(new THREE.LineSegments(rainGeo, rainMat));
  rainLines.frustumCulled = false;

  // =========================================================================
  // 4. 3D JAGGED LIGHTNING BOLT (main bolt + secondary branch + strike glow)
  // =========================================================================
  const boltVerts = new Float32Array(BOLT_POINTS * 3);
  const boltGeo = trackGeo(new THREE.BufferGeometry());
  const boltAttr = new THREE.BufferAttribute(boltVerts, 3);
  boltGeo.setAttribute('position', boltAttr);
  const boltMat = trackMat(
    new THREE.LineBasicMaterial({
      color: new THREE.Color('#e0f2fe').multiplyScalar(3.2),
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const boltLine = addRoot(new THREE.Line(boltGeo, boltMat));
  boltLine.frustumCulled = false;
  boltLine.visible = false;

  const branchVerts = new Float32Array(BRANCH_POINTS * 3);
  const branchGeo = trackGeo(new THREE.BufferGeometry());
  const branchAttr = new THREE.BufferAttribute(branchVerts, 3);
  branchGeo.setAttribute('position', branchAttr);
  const branchMat = trackMat(
    new THREE.LineBasicMaterial({
      color: new THREE.Color('#38f9ff').multiplyScalar(2.4),
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const branchLine = addRoot(new THREE.Line(branchGeo, branchMat));
  branchLine.frustumCulled = false;
  branchLine.visible = false;

  const strikeGlowGeo = trackGeo(new THREE.PlaneGeometry(18, 18));
  const strikeGlowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: glowSpriteMap,
      color: new THREE.Color('#bae6fd').multiplyScalar(1.95),
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false
    })
  );
  const strikeGlow = addRoot(new THREE.Mesh(strikeGlowGeo, strikeGlowMat));
  strikeGlow.visible = false;

  let lightningAnchorX = 0;
  let lightningAnchorZ = 0;
  let lightningRegenTimer = 0;

  function buildLightningBolt(centerX: number, centerZ: number): void {
    const topY = 148;
    const baseOffsetX = centerX;
    const baseOffsetZ = centerZ;
    for (let i = 0; i < BOLT_POINTS; i++) {
      const t = i / (BOLT_POINTS - 1);
      const y = topY * (1 - t);
      const jitter = i === 0 || i === BOLT_POINTS - 1 ? 0 : 14.0 * (1 - t * 0.45);
      const o = i * 3;
      boltVerts[o] = baseOffsetX + (rand01() - 0.5) * jitter;
      boltVerts[o + 1] = y;
      boltVerts[o + 2] = baseOffsetZ + (rand01() - 0.5) * jitter;
    }
    boltAttr.needsUpdate = true;

    const forkIdx = 4;
    const fx = boltVerts[forkIdx * 3];
    const fy = boltVerts[forkIdx * 3 + 1];
    const fz = boltVerts[forkIdx * 3 + 2];
    const dirX = rand01() > 0.5 ? 1 : -1;
    const dirZ = (rand01() - 0.5) * 1.4;
    for (let i = 0; i < BRANCH_POINTS; i++) {
      const t = i / (BRANCH_POINTS - 1);
      const o = i * 3;
      branchVerts[o] = fx + dirX * t * 24 + (i === 0 ? 0 : (rand01() - 0.5) * 7);
      branchVerts[o + 1] = fy - t * 44;
      branchVerts[o + 2] = fz + dirZ * t * 18 + (i === 0 ? 0 : (rand01() - 0.5) * 7);
    }
    branchAttr.needsUpdate = true;
    strikeGlow.position.set(baseOffsetX, 4.5, baseOffsetZ);
  }

  // =========================================================================
  // 5. DYNAMIC TENSION-COLORED HARPOON CABLE & TIP
  // =========================================================================
  const cableGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 1.0, 6));
  const cableMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f59e0b').multiplyScalar(2.0),
      toneMapped: false
    })
  );
  const cableMesh = addRoot(new THREE.Mesh(cableGeo, cableMat));
  cableMesh.frustumCulled = false;
  cableMesh.visible = false;

  const cableCoreGeo = trackGeo(new THREE.BufferGeometry());
  const cableVerts = new Float32Array(6);
  const cableCoreAttr = new THREE.BufferAttribute(cableVerts, 3);
  cableCoreGeo.setAttribute('position', cableCoreAttr);
  const cableLineMat = trackMat(
    new THREE.LineBasicMaterial({
      color: new THREE.Color('#fff1e0').multiplyScalar(2.3),
      transparent: true,
      opacity: 0.78,
      toneMapped: false
    })
  );
  const cableLine = addRoot(new THREE.Line(cableCoreGeo, cableLineMat));
  cableLine.frustumCulled = false;
  cableLine.visible = false;

  const harpoonTipGroup = addRoot(new THREE.Group());
  const spearMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f59e0b').multiplyScalar(2.0),
      toneMapped: false
    })
  );
  const spearBody = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.24, 1.35, 6)).rotateX(Math.PI * 0.5), spearMat);
  harpoonTipGroup.add(spearBody);
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3;
    const barb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.42, 0.14)), spearMat);
    barb.position.set(Math.cos(angle) * 0.18, Math.sin(angle) * 0.18, -0.35);
    barb.rotation.z = angle + Math.PI * 0.5;
    barb.rotation.x = -0.55;
    harpoonTipGroup.add(barb);
  }
  const tipGlowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: glowSpriteMap,
      color: new THREE.Color('#fbbf24').multiplyScalar(2.0),
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false
    })
  );
  const tipGlow = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.5, 1.5)), tipGlowMat);
  harpoonTipGroup.add(tipGlow);
  harpoonTipGroup.visible = false;

  // Transition trackers (zero allocations)
  let smokeEmitTimer = 0;
  let tensionSparkTimer = 0;
  let beastSparkTimer = 0;
  let prevHarpoonStatus: HarpoonStatus = 'STOWED';
  let prevStalkerAction: StalkerAction = 'IDLE';
  let prevAttackHit = false;
  let prevOverwatchFlash = 0;
  let prevLightningFlash = 0;
  const prevPlateDetached = new Uint8Array(MAX_TRACKED_PLATES);

  function update(w: WorldState, dt: number, elapsedSec: number, turretWorldPos: THREE.Vector3): void {
    const safeDt = clampNum(dt, 0, 0.1);
    const rig = w.rig;
    const hp = w.harpoon;
    const st = w.stalker;
    const b = w.beast;

    // -----------------------------------------------------------------------
    // 1. EMIT & UPDATE TIRE SMOKE / SALT DUST PLUMES
    // -----------------------------------------------------------------------
    const inSalt = w.weather.biome === 'SALT_TRENCH' && rig.speedMps > 8;
    const emitSmoke = rig.drifting || rig.nitroActive || inSalt;
    if (emitSmoke) {
      smokeEmitTimer -= safeDt;
      if (smokeEmitTimer <= 0) {
        smokeEmitTimer = rig.drifting ? 0.028 : rig.nitroActive ? 0.036 : 0.065;
        const kind = rig.nitroActive && !rig.drifting ? 2 : inSalt && !rig.drifting ? 1 : 0;
        const sinY = Math.sin(rig.yaw);
        const cosY = Math.cos(rig.yaw);
        const rightX = cosY;
        const rightZ = -sinY;
        for (let wi = 2; wi <= 3; wi++) {
          const wOff = rig.wheels[wi].localOffset;
          const wx = rig.pos.x + rightX * wOff.x + sinY * (wOff.z - 0.35);
          const wz = rig.pos.z + rightZ * wOff.x + cosY * (wOff.z - 0.35);
          spawnSmoke(
            wx + (rand01() - 0.5) * 0.45,
            0.35 + rand01() * 0.25,
            wz + (rand01() - 0.5) * 0.45,
            -rig.vel.x * 0.08 + (rand01() - 0.5) * 1.8,
            1.2 + rand01() * 1.6,
            -rig.vel.z * 0.08 + (rand01() - 0.5) * 1.8,
            rig.drifting ? 1.15 : 0.85,
            0.55 + rand01() * 0.35,
            kind
          );
        }
      }
    }

    let smokeDirty = false;
    for (let i = 0; i < SMOKE_COUNT; i++) {
      const rem = smokeLife[i];
      if (rem <= 0) continue;
      smokeDirty = true;
      const nextRem = rem - safeDt;
      smokeLife[i] = nextRem;
      if (nextRem <= 0) {
        scratchScale.set(0, 0, 0);
        scratchPos.set(0, -999, 0);
        scratchQuat.identity();
        scratchMat4.compose(scratchPos, scratchQuat, scratchScale);
        smokeMesh.setMatrixAt(i, scratchMat4);
        continue;
      }
      const o = i * 3;
      const drag = Math.exp(-1.8 * safeDt);
      smokeVel[o] *= drag;
      smokeVel[o + 2] *= drag;
      smokePos[o] += smokeVel[o] * safeDt;
      smokePos[o + 1] += smokeVel[o + 1] * safeDt;
      smokePos[o + 2] += smokeVel[o + 2] * safeDt;

      const t = 1 - nextRem / Math.max(0.001, smokeMaxLife[i]);
      const sz = smokeBaseSize[i] * (0.65 + t * 2.15) * (1 - t * 0.45);
      scratchPos.set(smokePos[o], smokePos[o + 1], smokePos[o + 2]);
      scratchScale.set(sz, sz * 0.82, sz);
      scratchQuat.identity();
      scratchMat4.compose(scratchPos, scratchQuat, scratchScale);
      smokeMesh.setMatrixAt(i, scratchMat4);
    }
    if (smokeDirty) {
      smokeMesh.instanceMatrix.needsUpdate = true;
    }

    // -----------------------------------------------------------------------
    // 2. DETECT STATE TRANSITIONS & EMIT METALLIC SPARKS
    // -----------------------------------------------------------------------
    const isLatched =
      hp.status === 'LATCHED_PLATE' ||
      hp.status === 'LATCHED_BEAST' ||
      hp.status === 'LATCHED_PILLAR';

    if (hp.status !== prevHarpoonStatus && isLatched) {
      spawnSparkBurst(hp.tipPos.x, hp.tipPos.y, hp.tipPos.z, 14, 15, hp.status === 'LATCHED_BEAST' ? 1 : 0);
    }
    prevHarpoonStatus = hp.status;

    if (isLatched && hp.tensionN > 10000) {
      tensionSparkTimer -= safeDt;
      if (tensionSparkTimer <= 0) {
        tensionSparkTimer = 0.06;
        spawnSparkBurst(hp.tipPos.x, hp.tipPos.y, hp.tipPos.z, 3, 12, 0);
      }
    }

    if (rig.overwatchFlashTimerSec > 0 && prevOverwatchFlash <= 0) {
      spawnSparkBurst(turretWorldPos.x, turretWorldPos.y, turretWorldPos.z, 10, 14, 0);
    }
    prevOverwatchFlash = rig.overwatchFlashTimerSec;

    // Plate rip burst detection
    let plateIdxCounter = 0;
    for (let i = 0; i < w.convoy.length; i++) {
      const v = w.convoy[i];
      for (let p = 0; p < v.plates.length && plateIdxCounter < MAX_TRACKED_PLATES; p++) {
        const detached = v.plates[p].detached ? 1 : 0;
        if (detached === 1 && prevPlateDetached[plateIdxCounter] === 0) {
          const wp = v.plates[p].worldPos;
          spawnSparkBurst(wp.x, wp.y, wp.z, 22, 18, 0);
        }
        prevPlateDetached[plateIdxCounter] = detached;
        plateIdxCounter++;
      }
    }

    // Melee hit & parry spark burst
    if (st.posture !== 'IN_RIG') {
      if (st.attackHitApplied && !prevAttackHit) {
        const sinSt = Math.sin(st.yaw);
        const cosSt = Math.cos(st.yaw);
        const sparkKind = st.activeBladeOil === 'VOLTAIC_BANE_OIL' ? 1 : 0;
        spawnSparkBurst(st.pos.x + sinSt * 1.4, st.pos.y + 1.15, st.pos.z + cosSt * 1.4, 14, 13, sparkKind);
      }
      if (st.action === 'PARRY_STANCE' && prevStalkerAction !== 'PARRY_STANCE') {
        const sinSt = Math.sin(st.yaw);
        const cosSt = Math.cos(st.yaw);
        spawnSparkBurst(st.pos.x + sinSt * 0.9, st.pos.y + 1.2, st.pos.z + cosSt * 0.9, 8, 10, 1);
      }
    }
    prevAttackHit = st.attackHitApplied;
    prevStalkerAction = st.action;

    // Beast telegraph sparks
    if (b.telegraphKind !== 'NONE' && b.state !== 'DORMANT_SPOOR' && b.state !== 'SLAIN_HARVESTABLE') {
      beastSparkTimer -= safeDt;
      if (beastSparkTimer <= 0) {
        beastSparkTimer = 0.08;
        const kind = b.telegraphKind === 'VOLTAIC_ARC' ? 1 : 2;
        spawnSparkBurst(b.pos.x, b.pos.y + 1.85, b.pos.z, 4, 11, kind);
      }
    }

    let sparksDirty = false;
    for (let i = 0; i < SPARK_COUNT; i++) {
      const rem = sparkLife[i];
      if (rem <= 0) continue;
      sparksDirty = true;
      const nextRem = rem - safeDt;
      sparkLife[i] = nextRem;
      if (nextRem <= 0) {
        scratchScale.set(0, 0, 0);
        scratchPos.set(0, -999, 0);
        scratchQuat.identity();
        scratchMat4.compose(scratchPos, scratchQuat, scratchScale);
        sparkMesh.setMatrixAt(i, scratchMat4);
        continue;
      }
      const o = i * 3;
      sparkVel[o + 1] -= 28.0 * safeDt;
      sparkPos[o] += sparkVel[o] * safeDt;
      sparkPos[o + 1] += sparkVel[o + 1] * safeDt;
      sparkPos[o + 2] += sparkVel[o + 2] * safeDt;
      if (sparkPos[o + 1] < 0.05) {
        sparkPos[o + 1] = 0.05;
        sparkVel[o + 1] = Math.abs(sparkVel[o + 1]) * 0.35;
      }

      scratchDir.set(sparkVel[o], sparkVel[o + 1], sparkVel[o + 2]);
      const spd = scratchDir.length();
      if (spd > 0.001) {
        scratchDir.multiplyScalar(1 / spd);
        scratchQuat.setFromUnitVectors(AXIS_Z, scratchDir);
      } else {
        scratchQuat.identity();
      }
      const fade = clampNum(nextRem / Math.max(0.001, sparkMaxLife[i]), 0, 1);
      scratchPos.set(sparkPos[o], sparkPos[o + 1], sparkPos[o + 2]);
      scratchScale.set(fade, fade, clampNum(spd * 0.08, 0.35, 1.8) * fade);
      scratchMat4.compose(scratchPos, scratchQuat, scratchScale);
      sparkMesh.setMatrixAt(i, scratchMat4);
    }
    if (sparksDirty) {
      sparkMesh.instanceMatrix.needsUpdate = true;
    }

    // -----------------------------------------------------------------------
    // 3. 320-STREAK RIFT-HURRICANE RAIN / SALT LINES
    // -----------------------------------------------------------------------
    const storm = w.weather.stormIntensity;
    rainLines.visible = storm > 0.12 || w.weather.biome === 'SALT_TRENCH';
    if (rainLines.visible) {
      const saltBlend = w.weather.biome === 'SALT_TRENCH' ? 0.35 * (1 - storm * 0.5) : 0;
      rainMat.color.copy(COL_RAIN_STORM).lerp(COL_RAIN_SALT, saltBlend);
      rainMat.opacity = clampNum(0.16 + storm * 0.46, 0.16, 0.65);

      const windX = w.weather.windVec.x;
      const windZ = w.weather.windVec.z;
      const dx = windX * safeDt;
      const dz = windZ * safeDt;
      const dy = (28 + storm * 14) * safeDt;
      const tx = w.camera.target.x;
      const tz = w.camera.target.z;
      const slantX = windX * 0.10;
      const slantZ = windZ * 0.10;
      const streakY = 2.4 + storm * 1.4;

      for (let i = 0; i < RAIN_COUNT; i++) {
        const o = i * 6;
        let rx = rainPositions[o] + dx;
        let ry = rainPositions[o + 1] - dy;
        let rz = rainPositions[o + 2] + dz;
        if (ry < 0) ry += 38;
        if (rx - tx > 46) rx -= 92;
        else if (rx - tx < -46) rx += 92;
        if (rz - tz > 46) rz -= 92;
        else if (rz - tz < -46) rz += 92;
        rainPositions[o] = rx;
        rainPositions[o + 1] = ry;
        rainPositions[o + 2] = rz;
        rainPositions[o + 3] = rx - slantX;
        rainPositions[o + 4] = ry - streakY;
        rainPositions[o + 5] = rz - slantZ;
      }
      rainAttr.needsUpdate = true;
    }

    // -----------------------------------------------------------------------
    // 4. 3D JAGGED LIGHTNING BOLT
    // -----------------------------------------------------------------------
    const flash = w.weather.lightningFlash;
    if (flash > 0.4) {
      boltLine.visible = true;
      branchLine.visible = true;
      strikeGlow.visible = true;
      lightningRegenTimer -= safeDt;
      if (prevLightningFlash <= 0.4 || lightningRegenTimer <= 0) {
        lightningRegenTimer = 0.08;
        if (prevLightningFlash <= 0.4) {
          const anchor = w.convoy.length > 0 ? w.convoy[0].pos : rig.pos;
          const side = rand01() > 0.5 ? 1 : -1;
          lightningAnchorX = anchor.x + side * (55 + rand01() * 55);
          lightningAnchorZ = anchor.z + (rand01() - 0.35) * 90;
        }
        buildLightningBolt(lightningAnchorX, lightningAnchorZ);
      }
      const bAlpha = clampNum((flash - 0.35) / 0.65, 0, 1);
      boltMat.opacity = 0.45 + bAlpha * 0.55;
      branchMat.opacity = 0.3 + bAlpha * 0.55;
      strikeGlowMat.opacity = bAlpha * 0.65;
      const gScale = 0.85 + bAlpha * 0.55;
      strikeGlow.scale.set(gScale, gScale, 1);
    } else {
      boltLine.visible = false;
      branchLine.visible = false;
      strikeGlow.visible = false;
    }
    prevLightningFlash = flash;

    // -----------------------------------------------------------------------
    // 5. DYNAMIC TENSION-COLORED HARPOON CABLE & TIP
    // -----------------------------------------------------------------------
    const hpVisible = hp.status !== 'STOWED';
    cableMesh.visible = hpVisible;
    cableLine.visible = hpVisible;
    harpoonTipGroup.visible = hpVisible;

    if (hpVisible) {
      scratchVecA.set(turretWorldPos.x, turretWorldPos.y, turretWorldPos.z);
      scratchVecB.set(hp.tipPos.x, hp.tipPos.y, hp.tipPos.z);
      scratchDir.subVectors(scratchVecB, scratchVecA);
      const len = scratchDir.length();

      const breakForce = Math.max(1000, w.tuning.armorPlateBreakForceN);
      const tNorm = clampNum(hp.tensionN / breakForce, 0, 1);
      if (tNorm < 0.72) {
        scratchColor.copy(COL_CABLE_AMBER).lerp(COL_CABLE_HOT, tNorm / 0.72);
      } else {
        scratchColor.copy(COL_CABLE_HOT).lerp(COL_CABLE_WHITE, (tNorm - 0.72) / 0.28);
      }
      const cableHdr = 1.9 + tNorm * 1.5;
      cableMat.color.copy(scratchColor).multiplyScalar(cableHdr);
      spearMat.color.copy(scratchColor).multiplyScalar(cableHdr * 0.95);
      cableLineMat.color.copy(COL_CABLE_WHITE).multiplyScalar(2.1 + tNorm * 1.2);
      tipGlowMat.color.copy(scratchColor).multiplyScalar(1.9 + tNorm * 0.9);
      tipGlowMat.opacity = 0.36 + tNorm * 0.44;
      const tipGlowScale = 0.75 + tNorm * 0.95;
      tipGlow.scale.set(tipGlowScale, tipGlowScale, 1);

      if (len > 0.05) {
        const vib = tNorm > 0.35 ? Math.sin(elapsedSec * 90.0) * 0.045 * tNorm : 0;
        cableMesh.position.set(
          (scratchVecA.x + scratchVecB.x) * 0.5 + vib,
          (scratchVecA.y + scratchVecB.y) * 0.5 + vib * 0.5,
          (scratchVecA.z + scratchVecB.z) * 0.5
        );
        scratchDir.multiplyScalar(1 / len);
        scratchQuat.setFromUnitVectors(AXIS_Y, scratchDir);
        cableMesh.quaternion.copy(scratchQuat);
        const thickness = 0.85 + tNorm * 0.65;
        cableMesh.scale.set(thickness, len, thickness);

        // Align tip spear along cable direction (or tip velocity when flying)
        if (hp.status === 'FLYING') {
          scratchPos.set(hp.tipVel.x, hp.tipVel.y, hp.tipVel.z);
          if (scratchPos.lengthSq() > 1) {
            scratchPos.normalize();
            scratchQuat.setFromUnitVectors(AXIS_Z, scratchPos);
          } else {
            scratchQuat.setFromUnitVectors(AXIS_Z, scratchDir);
          }
        } else {
          scratchQuat.setFromUnitVectors(AXIS_Z, scratchDir);
        }
        harpoonTipGroup.position.copy(scratchVecB);
        harpoonTipGroup.quaternion.copy(scratchQuat);
      }

      cableVerts[0] = scratchVecA.x;
      cableVerts[1] = scratchVecA.y;
      cableVerts[2] = scratchVecA.z;
      cableVerts[3] = scratchVecB.x;
      cableVerts[4] = scratchVecB.y;
      cableVerts[5] = scratchVecB.z;
      cableCoreAttr.needsUpdate = true;
    }
  }

  function dispose(): void {
    for (let i = 0; i < ownedRoots.length; i++) {
      scene.remove(ownedRoots[i]);
    }
    for (let i = 0; i < ownedGeometries.length; i++) {
      ownedGeometries[i].dispose();
    }
    for (let i = 0; i < ownedMaterials.length; i++) {
      ownedMaterials[i].dispose();
    }
  }

  return {
    update,
    dispose
  };
}
