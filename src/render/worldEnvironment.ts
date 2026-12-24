import * as THREE from 'three';
import {
  HIGHWAY_LOOP_LENGTH_M,
  HURRICANE_END_S,
  SEA_WALL_GATE_S,
  type SplineSample,
  type WorldState
} from '../../contracts';
import { sampleHighwaySpline } from '../convoy-beast/highwaySpline';
import type { ProceduralTexturePack } from './proceduralTextures';

export interface WorldEnvironmentHandle {
  update: (world: WorldState, dt: number, elapsedSec: number) => void;
  dispose: () => void;
}

interface Disposable {
  dispose: () => void;
}

interface SpoorVisual {
  column: THREE.Mesh;
  columnMat: THREE.MeshBasicMaterial;
  ring: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
  core: THREE.Mesh;
  coreMat: THREE.MeshBasicMaterial;
  glow: THREE.Sprite;
  glowMat: THREE.SpriteMaterial;
  baseX: number;
  baseZ: number;
  phase: number;
}

interface WitnessFlash {
  sprite: THREE.Sprite;
  phase: number;
  baseScale: number;
}

const ROAD_HALF_WIDTH = 20;
const VICE_START_S = HURRICANE_END_S; // 4400 -> wraps seamlessly through 4800/0 -> 1200
const VICE_END_S = HIGHWAY_LOOP_LENGTH_M + SEA_WALL_GATE_S; // 6000
const VICE_LENGTH_M = VICE_END_S - VICE_START_S; // 1600
const SALT_START_S = SEA_WALL_GATE_S; // 1200
const SALT_END_S = HURRICANE_END_S; // 4400
const SALT_LENGTH_M = SALT_END_S - SALT_START_S; // 3200
const ROAD_UV_TILE_M = 32;

const DROP_ZONE_ARCH_S = 350;
const SKY_DOME_VICE_RADIUS = 1400;
const SKY_DOME_STORM_RADIUS = 1388;

const COLOR_WHITE = new THREE.Color('#ffffff');
const COLOR_FLASH_TINT = new THREE.Color('#d2f6ff');
const COLOR_SPOOR_IDLE = new THREE.Color('#22d3ee');
const COLOR_SPOOR_WITCH = new THREE.Color('#7df9ff');
const COLOR_SPOOR_DONE = new THREE.Color('#10b981');
const COLOR_PILLAR_AMBER = new THREE.Color('#f59e0b');
const COLOR_PILLAR_HOT = new THREE.Color('#fde68a');
const COLOR_HAZARD_AMBER = new THREE.Color('#f59e0b');
const COLOR_HAZARD_GLOW = new THREE.Color('#fcd34d');
const scratchColor = new THREE.Color();

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  if (v < 0) return 0;
  if (v > 1) return 1;
  return v;
}

function createRng(seed: number): () => number {
  let state = seed | 0;
  if (state === 0) state = 0x6d2b79f5;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return ((state >>> 0) & 0x0fffffff) / 0x10000000;
  };
}

function wrappedDeltaS(a: number, b: number): number {
  let d = (a - b) % HIGHWAY_LOOP_LENGTH_M;
  if (d > HIGHWAY_LOOP_LENGTH_M * 0.5) d -= HIGHWAY_LOOP_LENGTH_M;
  if (d < -HIGHWAY_LOOP_LENGTH_M * 0.5) d += HIGHWAY_LOOP_LENGTH_M;
  return d;
}

function createScratchSample(): SplineSample {
  return {
    s: 0,
    pos: { x: 0, y: 0, z: 0 },
    tangent: { x: 0, y: 0, z: 1 },
    right: { x: 1, y: 0, z: 0 },
    yaw: 0,
    roadHalfWidthM: ROAD_HALF_WIDTH
  };
}

function buildRoadRibbonGeometry(
  startS: number,
  endS: number,
  segments: number,
  uvLengthM: number,
  sample: SplineSample
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const s = startS + t * (endS - startS);
    sampleHighwaySpline(s, sample);
    const hw = sample.roadHalfWidthM;
    const lx = sample.pos.x - sample.right.x * hw;
    const lz = sample.pos.z - sample.right.z * hw;
    const rx = sample.pos.x + sample.right.x * hw;
    const rz = sample.pos.z + sample.right.z * hw;
    const v = (s - startS) / uvLengthM;

    positions.push(lx, 0, lz, rx, 0, rz);
    uvs.push(0, v, 1, v);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

interface ProfilePoint {
  x: number;
  y: number;
}

function buildClosedViaductBarrierGeometry(segments: number, sample: SplineSample): THREE.BufferGeometry {
  // Ordered along cross-section so forward x (B - A) points outward for every segment
  const segs: ReadonlyArray<readonly [ProfilePoint, ProfilePoint]> = [
    // Left guardrail outer face, top, inner Jersey slope
    [{ x: -21.38, y: -0.95 }, { x: -21.38, y: 1.18 }],
    [{ x: -21.38, y: 1.18 }, { x: -20.42, y: 1.18 }],
    [{ x: -20.42, y: 1.18 }, { x: -20.02, y: 0.0 }],
    // Right guardrail inner Jersey slope, top, outer face
    [{ x: 20.02, y: 0.0 }, { x: 20.42, y: 1.18 }],
    [{ x: 20.42, y: 1.18 }, { x: 21.38, y: 1.18 }],
    [{ x: 21.38, y: 1.18 }, { x: 21.38, y: -0.95 }],
    // Solid underside deck soffit bridging left and right edges
    [{ x: 21.38, y: -0.95 }, { x: -21.38, y: -0.95 }]
  ];

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  let vOffset = 0;
  for (let f = 0; f < segs.length; f++) {
    const a = segs[f][0];
    const b = segs[f][1];
    const faceBase = positions.length / 3;
    const widthU = Math.hypot(b.x - a.x, b.y - a.y) * 0.25;

    for (let i = 0; i <= segments; i++) {
      const s = (i / segments) * HIGHWAY_LOOP_LENGTH_M;
      sampleHighwaySpline(s, sample);
      const ax = sample.pos.x + sample.right.x * a.x;
      const az = sample.pos.z + sample.right.z * a.x;
      const bx = sample.pos.x + sample.right.x * b.x;
      const bz = sample.pos.z + sample.right.z * b.x;
      const v = s / 24;

      positions.push(ax, a.y, az, bx, b.y, bz);
      uvs.push(vOffset, v, vOffset + widthU, v);

      if (i < segments) {
        const base = faceBase + i * 2;
        indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
      }
    }
    vOffset += widthU;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function buildWorldEnvironment(
  scene: THREE.Scene,
  world: WorldState,
  textures: ProceduralTexturePack
): WorldEnvironmentHandle {
  const disposables: Disposable[] = [];
  const track = <T extends Disposable>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();
  root.name = 'leviathan-world-environment';
  scene.add(root);

  const sample = createScratchSample();
  const dummy = new THREE.Object3D();
  const colorTmp = new THREE.Color();
  const rng = createRng(0x51a7beef);

  // 1. 360-deg Dual-Biome Sky Dome
  const viceSkyGeo = track(new THREE.SphereGeometry(SKY_DOME_VICE_RADIUS, 24, 14));
  const viceSkyMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.skyViceMap,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      color: '#ffffff'
    })
  );
  const viceSkyMesh = new THREE.Mesh(viceSkyGeo, viceSkyMat);
  viceSkyMesh.renderOrder = -10;
  viceSkyMesh.frustumCulled = false;
  root.add(viceSkyMesh);

  const stormSkyGeo = track(new THREE.SphereGeometry(SKY_DOME_STORM_RADIUS, 24, 14));
  const stormSkyMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.skyStormMap,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      transparent: true,
      opacity: clamp01(world.weather.stormIntensity),
      color: '#ffffff'
    })
  );
  const stormSkyMesh = new THREE.Mesh(stormSkyGeo, stormSkyMat);
  stormSkyMesh.renderOrder = -9;
  stormSkyMesh.frustumCulled = false;
  root.add(stormSkyMesh);

  // 2. Ground Seabed & Animated Bioluminescent Gulf Ocean
  const seabedGeo = track(new THREE.PlaneGeometry(5400, 5400));
  seabedGeo.rotateX(-Math.PI / 2);
  const seabedMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.seabedCoralMap,
      color: '#bfd0ca',
      roughness: 0.94,
      metalness: 0.04
    })
  );
  const seabedMesh = new THREE.Mesh(seabedGeo, seabedMat);
  seabedMesh.position.y = -1.6;
  root.add(seabedMesh);

  const oceanGeo = track(new THREE.PlaneGeometry(5400, 5400));
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.oceanWaterMap,
      emissiveMap: textures.oceanWaterMap,
      emissive: '#14b8c8',
      emissiveIntensity: 0.34,
      roughness: 0.22,
      metalness: 0.36,
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    })
  );
  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
  oceanMesh.position.y = -1.2;
  root.add(oceanMesh);

  // 3. 4800m Seamless Elevated Viaduct Highway
  const viceRoadGeo = track(
    buildRoadRibbonGeometry(VICE_START_S, VICE_END_S, 160, ROAD_UV_TILE_M, sample)
  );
  const viceRoadMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.asphaltMap,
      roughnessMap: textures.asphaltRoughnessMap,
      roughness: 0.95,
      metalness: 0.14
    })
  );
  root.add(new THREE.Mesh(viceRoadGeo, viceRoadMat));

  const saltRoadGeo = track(
    buildRoadRibbonGeometry(SALT_START_S, SALT_END_S, 320, ROAD_UV_TILE_M, sample)
  );
  const saltRoadMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.saltRoadMap,
      roughness: 0.9,
      metalness: 0.08
    })
  );
  root.add(new THREE.Mesh(saltRoadGeo, saltRoadMat));

  const barrierGeo = track(buildClosedViaductBarrierGeometry(320, sample));
  const barrierMat = track(
    new THREE.MeshStandardMaterial({
      color: '#46515e',
      roughness: 0.88,
      metalness: 0.08
    })
  );
  root.add(new THREE.Mesh(barrierGeo, barrierMat));

  // Emissive chevron marker posts (amber in Isla Vice, cyan in Salt Trench)
  const vicePostStations = Math.floor(VICE_LENGTH_M / 30);
  const saltPostStations = Math.floor(SALT_LENGTH_M / 30);
  const viceMarkerCount = vicePostStations * 2;
  const saltMarkerCount = saltPostStations * 2;
  const totalPostCount = viceMarkerCount + saltMarkerCount;

  const postStemGeo = track(new THREE.BoxGeometry(0.18, 0.72, 0.22));
  const postStemMat = track(
    new THREE.MeshStandardMaterial({ color: '#1f2937', roughness: 0.65, metalness: 0.5 })
  );
  const postStems = track(new THREE.InstancedMesh(postStemGeo, postStemMat, totalPostCount));

  const chevronGeo = track(new THREE.BoxGeometry(0.24, 0.58, 0.78));
  const viceChevronMat = track(
    new THREE.MeshBasicMaterial({ color: '#f59e0b' })
  );
  const saltChevronMat = track(
    new THREE.MeshBasicMaterial({ color: '#22d3ee' })
  );
  const viceChevrons = track(new THREE.InstancedMesh(chevronGeo, viceChevronMat, viceMarkerCount));
  const saltChevrons = track(new THREE.InstancedMesh(chevronGeo, saltChevronMat, saltMarkerCount));

  let stemIdx = 0;
  let vIdx = 0;
  for (let i = 0; i < vicePostStations; i++) {
    const s = VICE_START_S + 15 + i * 30;
    sampleHighwaySpline(s, sample);
    for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
      const side = sideIdx === 0 ? -1 : 1;
      const px = sample.pos.x + sample.right.x * side * 20.9;
      const pz = sample.pos.z + sample.right.z * side * 20.9;

      dummy.position.set(px, 1.48, pz);
      dummy.rotation.set(0, sample.yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postStems.setMatrixAt(stemIdx++, dummy.matrix);

      dummy.position.set(px - sample.right.x * side * 0.08, 1.88, pz - sample.right.z * side * 0.08);
      dummy.rotation.set(0, sample.yaw + side * 0.2, 0);
      dummy.updateMatrix();
      viceChevrons.setMatrixAt(vIdx++, dummy.matrix);
    }
  }

  let sIdx = 0;
  for (let i = 0; i < saltPostStations; i++) {
    const s = SALT_START_S + 15 + i * 30;
    sampleHighwaySpline(s, sample);
    for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
      const side = sideIdx === 0 ? -1 : 1;
      const px = sample.pos.x + sample.right.x * side * 20.9;
      const pz = sample.pos.z + sample.right.z * side * 20.9;

      dummy.position.set(px, 1.48, pz);
      dummy.rotation.set(0, sample.yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postStems.setMatrixAt(stemIdx++, dummy.matrix);

      dummy.position.set(px - sample.right.x * side * 0.08, 1.88, pz - sample.right.z * side * 0.08);
      dummy.rotation.set(0, sample.yaw + side * 0.2, 0);
      dummy.updateMatrix();
      saltChevrons.setMatrixAt(sIdx++, dummy.matrix);
    }
  }
  postStems.instanceMatrix.needsUpdate = true;
  viceChevrons.instanceMatrix.needsUpdate = true;
  saltChevrons.instanceMatrix.needsUpdate = true;
  root.add(postStems, viceChevrons, saltChevrons);

  // Viaduct support piers every 120m along highway corridor
  const pierStationCount = Math.floor(HIGHWAY_LOOP_LENGTH_M / 120); // 40
  const pierColumnGeo = track(new THREE.CylinderGeometry(1.55, 1.95, 4.2, 8));
  const pierMat = track(
    new THREE.MeshStandardMaterial({ color: '#39434f', roughness: 0.9, metalness: 0.12 })
  );
  const pierColumns = track(new THREE.InstancedMesh(pierColumnGeo, pierMat, pierStationCount * 2));
  const pierCollarGeo = track(new THREE.CylinderGeometry(2.3, 2.6, 0.72, 8));
  const pierCollars = track(new THREE.InstancedMesh(pierCollarGeo, pierMat, pierStationCount * 2));
  const pierCapGeo = track(new THREE.BoxGeometry(43.2, 0.92, 3.3));
  const pierCaps = track(new THREE.InstancedMesh(pierCapGeo, pierMat, pierStationCount));

  for (let i = 0; i < pierStationCount; i++) {
    const s = i * 120;
    sampleHighwaySpline(s, sample);

    dummy.position.set(sample.pos.x, -1.25, sample.pos.z);
    dummy.rotation.set(0, sample.yaw, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    pierCaps.setMatrixAt(i, dummy.matrix);

    for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
      const side = sideIdx === 0 ? -1 : 1;
      const lat = side * 16.5;
      const cx = sample.pos.x + sample.right.x * lat;
      const cz = sample.pos.z + sample.right.z * lat;
      const inst = i * 2 + sideIdx;

      dummy.position.set(cx, -2.55, cz);
      dummy.rotation.set(0, sample.yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      pierColumns.setMatrixAt(inst, dummy.matrix);

      dummy.position.set(cx, -1.28, cz);
      dummy.updateMatrix();
      pierCollars.setMatrixAt(inst, dummy.matrix);
    }
  }
  pierColumns.instanceMatrix.needsUpdate = true;
  pierCollars.instanceMatrix.needsUpdate = true;
  pierCaps.instanceMatrix.needsUpdate = true;
  root.add(pierColumns, pierCollars, pierCaps);

  // 4. Monumental Sea-Wall Harpoon Gate (s = 1200)
  const gateGroup = new THREE.Group();
  sampleHighwaySpline(SEA_WALL_GATE_S, sample);
  gateGroup.position.set(sample.pos.x, 0, sample.pos.z);
  gateGroup.rotation.y = sample.yaw;

  const gateConcreteMat = track(
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.78, metalness: 0.22 })
  );
  const gateSteelMat = track(
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.52, metalness: 0.68 })
  );
  const gateHazardMat = track(new THREE.MeshBasicMaterial({ color: '#f59e0b' }));
  const gateLensMat = track(new THREE.MeshBasicMaterial({ color: '#fff7d6' }));
  const gateBeamMat = track(
    new THREE.MeshBasicMaterial({
      color: '#fde68a',
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
  );

  // Positioned at +-28.5 to stay clear of sling-pillar #0 at +-21.5 (radius 1.8)
  const pylonGeo = track(new THREE.BoxGeometry(9.0, 44, 14));
  const pylonTopGeo = track(new THREE.BoxGeometry(10.8, 4.2, 16.2));
  const buttressGeo = track(new THREE.BoxGeometry(3.2, 24, 19));
  const wingGeo = track(new THREE.BoxGeometry(64, 22, 10));
  const wingCapGeo = track(new THREE.BoxGeometry(66, 2.2, 12));

  for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
    const side = sideIdx === 0 ? -1 : 1;
    const pylon = new THREE.Mesh(pylonGeo, gateConcreteMat);
    pylon.position.set(side * 28.5, 20.5, 0);
    const pylonTop = new THREE.Mesh(pylonTopGeo, gateSteelMat);
    pylonTop.position.set(side * 28.5, 42.5, 0);
    const buttress = new THREE.Mesh(buttressGeo, gateConcreteMat);
    buttress.position.set(side * 33.0, 10.5, 0);
    const wing = new THREE.Mesh(wingGeo, gateConcreteMat);
    wing.position.set(side * 64.5, 9.5, 0);
    const wingCap = new THREE.Mesh(wingCapGeo, gateSteelMat);
    wingCap.position.set(side * 64.5, 21.4, 0);

    const towerGlow = new THREE.Sprite(
      track(
        new THREE.SpriteMaterial({
          map: textures.glowSpriteMap,
          color: '#f59e0b',
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      )
    );
    towerGlow.position.set(side * 28.5, 46.8, 0);
    towerGlow.scale.set(11, 11, 1);

    gateGroup.add(pylon, pylonTop, buttress, wing, wingCap, towerGlow);
  }

  // Heavy steel truss span across gate opening
  const chordGeo = track(new THREE.BoxGeometry(60, 1.8, 9.6));
  const bottomChord = new THREE.Mesh(chordGeo, gateSteelMat);
  bottomChord.position.set(0, 30.2, 0);
  const topChord = new THREE.Mesh(chordGeo, gateSteelMat);
  topChord.position.set(0, 37.8, 0);
  const midBackPlate = new THREE.Mesh(track(new THREE.BoxGeometry(58, 3.0, 4.4)), gateConcreteMat);
  midBackPlate.position.set(0, 34.0, 0);

  const vertStrutGeo = track(new THREE.BoxGeometry(1.1, 7.6, 8.8));
  const diagLen = Math.hypot(8.5, 7.0);
  const diagStrutGeo = track(new THREE.BoxGeometry(diagLen, 0.72, 0.78));
  const diagAngle = Math.atan2(7.0, 8.5);
  for (let b = -3; b <= 3; b++) {
    const bx = b * 8.5;
    const vs = new THREE.Mesh(vertStrutGeo, gateSteelMat);
    vs.position.set(bx, 34.0, 0);
    gateGroup.add(vs);
    if (b < 3) {
      const cx = bx + 4.25;
      for (let zSide = -1; zSide <= 1; zSide += 2) {
        const dA = new THREE.Mesh(diagStrutGeo, gateSteelMat);
        dA.position.set(cx, 34.0, zSide * 4.1);
        dA.rotation.z = diagAngle;
        const dB = new THREE.Mesh(diagStrutGeo, gateSteelMat);
        dB.position.set(cx, 34.0, zSide * 4.1);
        dB.rotation.z = -diagAngle;
        gateGroup.add(dA, dB);
      }
    }
  }

  // Glowing amber hazard strips on both faces
  const hazardStripGeo = track(new THREE.BoxGeometry(46, 1.9, 10.6));
  const hazardStrip = new THREE.Mesh(hazardStripGeo, gateHazardMat);
  hazardStrip.position.set(0, 28.6, 0);

  // Two rotating searchlight beacon arms
  const beaconArmLeft = new THREE.Group();
  beaconArmLeft.position.set(-22.5, 40.5, 0);
  const beaconArmRight = new THREE.Group();
  beaconArmRight.position.set(22.5, 40.5, 0);

  const housingGeo = track(new THREE.CylinderGeometry(1.15, 1.65, 3.6, 10));
  housingGeo.rotateX(Math.PI / 2);
  const lensGeo = track(new THREE.CircleGeometry(1.3, 12));
  const coneGeo = track(new THREE.ConeGeometry(7.2, 74, 14, 1, true));
  // Align cone apex at origin pointing toward +Z
  coneGeo.rotateX(-Math.PI / 2);
  coneGeo.translate(0, 0, 37);

  const beaconArms: THREE.Group[] = [beaconArmLeft, beaconArmRight];
  for (let i = 0; i < beaconArms.length; i++) {
    const arm = beaconArms[i];
    arm.rotation.order = 'YXZ';
    const housing = new THREE.Mesh(housingGeo, gateSteelMat);
    const lens = new THREE.Mesh(lensGeo, gateLensMat);
    lens.position.set(0, 0, 1.85);
    const beam = new THREE.Mesh(coneGeo, gateBeamMat);
    beam.position.set(0, 0, 1.85);
    arm.add(housing, lens, beam);
    gateGroup.add(arm);
  }

  gateGroup.add(bottomChord, topChord, midBackPlate, hazardStrip);
  root.add(gateGroup);

  // 5. Isla Vice Drop-Zone Neon Arch (s = 350)
  const dropGroup = new THREE.Group();
  sampleHighwaySpline(DROP_ZONE_ARCH_S, sample);
  dropGroup.position.set(sample.pos.x, 0, sample.pos.z);
  dropGroup.rotation.y = sample.yaw;

  const archCyanMat = track(
    new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.9 })
  );
  const archAmberMat = track(
    new THREE.MeshBasicMaterial({ color: '#f59e0b', transparent: true, opacity: 0.88 })
  );
  const outerTorusGeo = track(new THREE.TorusGeometry(23.8, 0.72, 10, 42, Math.PI));
  const innerTorusGeo = track(new THREE.TorusGeometry(21.4, 0.46, 10, 42, Math.PI));
  const outerArch = new THREE.Mesh(outerTorusGeo, archCyanMat);
  outerArch.position.set(0, 0.8, 1.6);
  const innerArch = new THREE.Mesh(innerTorusGeo, archAmberMat);
  innerArch.position.set(0, 0.8, -1.6);
  dropGroup.add(outerArch, innerArch);

  const archTieGeo = track(new THREE.BoxGeometry(0.65, 2.2, 3.8));
  for (let i = 1; i < 8; i++) {
    const theta = (i / 8) * Math.PI;
    const tie = new THREE.Mesh(archTieGeo, gateSteelMat);
    tie.position.set(Math.cos(theta) * 22.6, Math.sin(theta) * 22.6 + 0.8, 0);
    tie.rotation.z = theta - Math.PI * 0.5;
    dropGroup.add(tie);
  }

  // Vertical light pillars flanking the drop-zone portal
  const archPillarBaseGeo = track(new THREE.BoxGeometry(2.6, 4.0, 4.8));
  const archPillarLightGeo = track(new THREE.BoxGeometry(0.95, 19.0, 1.2));
  const archGlowMat = track(
    new THREE.SpriteMaterial({
      map: textures.glowSpriteMap,
      color: '#22d3ee',
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
    const side = sideIdx === 0 ? -1 : 1;
    const base = new THREE.Mesh(archPillarBaseGeo, gateSteelMat);
    base.position.set(side * 23.2, 1.6, 0);
    const lightCol = new THREE.Mesh(archPillarLightGeo, side === -1 ? archCyanMat : archAmberMat);
    lightCol.position.set(side * 23.2, 12.2, 0);
    const flare = new THREE.Sprite(archGlowMat);
    flare.position.set(side * 23.2, 22.5, 0);
    flare.scale.set(10, 10, 1);
    dropGroup.add(base, lightCol, flare);
  }
  root.add(dropGroup);

  // 6. Isla Vice Neon Hotel Skyline (44 towers) & 32 Bioluminescent Mangroves
  const TOWER_COUNT = 44;
  const towerGeo = track(new THREE.BoxGeometry(1, 1, 1));
  const towerMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.buildingWindowMap,
      emissiveMap: textures.buildingWindowMap,
      emissive: '#ffffff',
      emissiveIntensity: 0.92,
      roughness: 0.36,
      metalness: 0.42
    })
  );
  const towerMesh = track(new THREE.InstancedMesh(towerGeo, towerMat, TOWER_COUNT));

  const penthouseGeo = track(new THREE.BoxGeometry(1, 1, 1));
  const penthouseMat = track(
    new THREE.MeshStandardMaterial({ color: '#132132', roughness: 0.45, metalness: 0.55 })
  );
  const penthouseMesh = track(new THREE.InstancedMesh(penthouseGeo, penthouseMat, TOWER_COUNT));

  const crownTrimGeo = track(new THREE.BoxGeometry(1, 1, 1));
  const crownTrimMat = track(new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  const crownMesh = track(new THREE.InstancedMesh(crownTrimGeo, crownTrimMat, TOWER_COUNT));

  const neonPalette = ['#22d3ee', '#f59e0b', '#fb7185', '#38bdf8'];
  for (let i = 0; i < TOWER_COUNT; i++) {
    let s = VICE_START_S + 45 + (i / TOWER_COUNT) * (VICE_LENGTH_M - 105);
    if (Math.abs(wrappedDeltaS(s, DROP_ZONE_ARCH_S)) < 42) {
      s += 48;
    }
    sampleHighwaySpline(s, sample);
    const side = i % 2 === 0 ? -1 : 1;
    const dist = 48 + (i % 5) * 20 + rng() * 14;
    const w = 15 + rng() * 14;
    const d = 15 + rng() * 15;
    const h = 34 + rng() * 94;
    const cx = sample.pos.x + sample.right.x * side * dist;
    const cz = sample.pos.z + sample.right.z * side * dist;
    const rotY = sample.yaw + (rng() - 0.5) * 0.25;

    dummy.position.set(cx, h * 0.5 - 1.6, cz);
    dummy.rotation.set(0, rotY, 0);
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    towerMesh.setMatrixAt(i, dummy.matrix);

    const ph = 5 + rng() * 8;
    dummy.position.set(cx, h - 1.6 + ph * 0.5, cz);
    dummy.scale.set(w * 0.64, ph, d * 0.64);
    dummy.updateMatrix();
    penthouseMesh.setMatrixAt(i, dummy.matrix);

    dummy.position.set(cx, h - 1.6 + 0.6, cz);
    dummy.scale.set(w + 0.9, 1.3, d + 0.9);
    dummy.updateMatrix();
    crownMesh.setMatrixAt(i, dummy.matrix);

    colorTmp.set(neonPalette[i % neonPalette.length]);
    crownMesh.setColorAt(i, colorTmp);
  }
  towerMesh.instanceMatrix.needsUpdate = true;
  penthouseMesh.instanceMatrix.needsUpdate = true;
  crownMesh.instanceMatrix.needsUpdate = true;
  if (crownMesh.instanceColor) crownMesh.instanceColor.needsUpdate = true;
  root.add(towerMesh, penthouseMesh, crownMesh);

  // 32 bioluminescent mangrove canopy trees
  const MANGROVE_COUNT = 32;
  const trunkGeo = track(new THREE.CylinderGeometry(0.45, 1.15, 1, 7));
  const trunkMat = track(
    new THREE.MeshStandardMaterial({ color: '#3b2e26', roughness: 0.92, metalness: 0.04 })
  );
  const trunks = track(new THREE.InstancedMesh(trunkGeo, trunkMat, MANGROVE_COUNT));

  const canopyGeo = track(new THREE.DodecahedronGeometry(1, 0));
  const canopyMat = track(
    new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#0891b2',
      emissiveIntensity: 0.58,
      roughness: 0.52,
      metalness: 0.08
    })
  );
  const canopies = track(new THREE.InstancedMesh(canopyGeo, canopyMat, MANGROVE_COUNT));
  const canopyPalette = ['#10b981', '#06b6d4', '#2dd4bf', '#22d3ee'];

  for (let i = 0; i < MANGROVE_COUNT; i++) {
    let s = VICE_START_S + 30 + (i / MANGROVE_COUNT) * (VICE_LENGTH_M - 75);
    if (Math.abs(wrappedDeltaS(s, DROP_ZONE_ARCH_S)) < 26) {
      s += 30;
    }
    sampleHighwaySpline(s, sample);
    const side = i % 2 === 0 ? -1 : 1;
    const dist = 28 + rng() * 14;
    const tx = sample.pos.x + sample.right.x * side * dist;
    const tz = sample.pos.z + sample.right.z * side * dist;
    const th = 7.5 + rng() * 6.5;

    dummy.position.set(tx, th * 0.5 - 1.6, tz);
    dummy.rotation.set((rng() - 0.5) * 0.16, rng() * Math.PI * 2, (rng() - 0.5) * 0.16);
    dummy.scale.set(1.0 + rng() * 0.45, th, 1.0 + rng() * 0.45);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    const cr = 3.8 + rng() * 2.8;
    dummy.position.set(tx, th - 1.8, tz);
    dummy.rotation.set(0, rng() * Math.PI * 2, 0);
    dummy.scale.set(cr, cr * 0.52, cr * (0.85 + rng() * 0.35));
    dummy.updateMatrix();
    canopies.setMatrixAt(i, dummy.matrix);

    colorTmp.set(canopyPalette[i % canopyPalette.length]);
    canopies.setColorAt(i, colorTmp);
  }
  trunks.instanceMatrix.needsUpdate = true;
  canopies.instanceMatrix.needsUpdate = true;
  if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
  root.add(trunks, canopies);

  // 7. Salt Trench Supertanker Graveyard (18 arches) & 72 Coral Spires
  const RIB_COUNT = 18;
  // Wide arch radius >= 34m keeps highway deck, guardrails, and sling-pillars fully clear
  const ribGeo = track(new THREE.TorusGeometry(36, 1.45, 6, 22, Math.PI * 0.94));
  const ribMat = track(
    new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.86,
      metalness: 0.56
    })
  );
  const ribMesh = track(new THREE.InstancedMesh(ribGeo, ribMat, RIB_COUNT));
  const rustPalette = ['#5e3427', '#53433b', '#4d2f24', '#463a37'];

  for (let i = 0; i < RIB_COUNT; i++) {
    const s = SALT_START_S + 140 + (i / (RIB_COUNT - 1)) * (SALT_LENGTH_M - 280);
    sampleHighwaySpline(s, sample);
    const shift = (rng() - 0.5) * 9.0;
    const scaleR = 0.96 + rng() * 0.28;

    dummy.position.set(
      sample.pos.x + sample.right.x * shift,
      -2.6,
      sample.pos.z + sample.right.z * shift
    );
    dummy.rotation.set(
      (rng() - 0.5) * 0.22,
      sample.yaw + (rng() - 0.5) * 0.26,
      (rng() - 0.5) * 0.14
    );
    dummy.scale.set(scaleR, scaleR * (0.95 + rng() * 0.22), 1.0 + rng() * 0.55);
    dummy.updateMatrix();
    ribMesh.setMatrixAt(i, dummy.matrix);

    colorTmp.set(rustPalette[i % rustPalette.length]);
    ribMesh.setColorAt(i, colorTmp);
  }
  ribMesh.instanceMatrix.needsUpdate = true;
  if (ribMesh.instanceColor) ribMesh.instanceColor.needsUpdate = true;
  root.add(ribMesh);

  const SPIRE_COUNT = 72;
  const spireGeo = track(new THREE.CylinderGeometry(0.16, 1.0, 1.0, 7));
  const spireMat = track(
    new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.92,
      metalness: 0.04
    })
  );
  const spireMesh = track(new THREE.InstancedMesh(spireGeo, spireMat, SPIRE_COUNT));
  const coralPalette = ['#aba08d', '#918878', '#b8ae99', '#777e78', '#9f9482'];

  for (let i = 0; i < SPIRE_COUNT; i++) {
    const s = SALT_START_S + 85 + (i / SPIRE_COUNT) * (SALT_LENGTH_M - 165);
    sampleHighwaySpline(s, sample);
    const side = i % 2 === 0 ? -1 : 1;
    const dist = 35 + (i % 6) * 19 + rng() * 12;
    const h = 15 + rng() * 44;
    const rad = 4.2 + rng() * 6.5;

    dummy.position.set(
      sample.pos.x + sample.right.x * side * dist,
      h * 0.44 - 1.6,
      sample.pos.z + sample.right.z * side * dist
    );
    dummy.rotation.set((rng() - 0.5) * 0.34, rng() * Math.PI * 2, (rng() - 0.5) * 0.34);
    dummy.scale.set(rad, h, rad * (0.72 + rng() * 0.56));
    dummy.updateMatrix();
    spireMesh.setMatrixAt(i, dummy.matrix);

    colorTmp.set(coralPalette[i % coralPalette.length]);
    spireMesh.setColorAt(i, colorTmp);
  }
  spireMesh.instanceMatrix.needsUpdate = true;
  if (spireMesh.instanceColor) spireMesh.instanceColor.needsUpdate = true;
  root.add(spireMesh);

  // 8. 16 Highway Sling-Pillars from world.pillars
  const pillarCount = world.pillars.length;
  const pillarShaftGeo = track(new THREE.CylinderGeometry(1.48, 1.82, 1.0, 10));
  const pillarSteelMat = track(
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.62, metalness: 0.48 })
  );
  const pillarBaseGeo = track(new THREE.CylinderGeometry(2.05, 2.35, 1.25, 10));
  const pillarCapGeo = track(new THREE.CylinderGeometry(2.1, 1.75, 0.9, 10));
  const pillarRingGeo = track(new THREE.TorusGeometry(2.12, 0.24, 8, 20));
  pillarRingGeo.rotateX(Math.PI / 2);
  const pillarRingMat = track(
    new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      emissive: '#f59e0b',
      emissiveIntensity: 1.45,
      roughness: 0.28,
      metalness: 0.2
    })
  );
  const pillarGlowMat = track(
    new THREE.SpriteMaterial({
      map: textures.glowSpriteMap,
      color: '#f59e0b',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );

  if (pillarCount > 0) {
    const shafts = track(new THREE.InstancedMesh(pillarShaftGeo, pillarSteelMat, pillarCount));
    const bases = track(new THREE.InstancedMesh(pillarBaseGeo, gateConcreteMat, pillarCount));
    const caps = track(new THREE.InstancedMesh(pillarCapGeo, gateSteelMat, pillarCount));
    const rings = track(new THREE.InstancedMesh(pillarRingGeo, pillarRingMat, pillarCount * 2));

    for (let i = 0; i < pillarCount; i++) {
      const p = world.pillars[i];
      const radScale = p.radiusM / 1.8;

      dummy.position.set(p.pos.x, p.heightM * 0.5 - 0.6, p.pos.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(radScale, p.heightM + 1.2, radScale);
      dummy.updateMatrix();
      shafts.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.pos.x, 0.35, p.pos.z);
      dummy.scale.set(radScale, 1, radScale);
      dummy.updateMatrix();
      bases.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.pos.x, p.heightM + 0.1, p.pos.z);
      dummy.scale.set(radScale, 1, radScale);
      dummy.updateMatrix();
      caps.setMatrixAt(i, dummy.matrix);

      // Lower and upper glowing harpoon-anchor rings
      dummy.position.set(p.pos.x, 4.6, p.pos.z);
      dummy.scale.set(radScale, 1, radScale);
      dummy.updateMatrix();
      rings.setMatrixAt(i * 2, dummy.matrix);

      dummy.position.set(p.pos.x, Math.min(p.heightM - 2.2, 9.4), p.pos.z);
      dummy.updateMatrix();
      rings.setMatrixAt(i * 2 + 1, dummy.matrix);

      const topGlow = new THREE.Sprite(pillarGlowMat);
      topGlow.position.set(p.pos.x, p.heightM + 0.9, p.pos.z);
      topGlow.scale.set(6.5, 6.5, 1);
      root.add(topGlow);
    }
    shafts.instanceMatrix.needsUpdate = true;
    bases.instanceMatrix.needsUpdate = true;
    caps.instanceMatrix.needsUpdate = true;
    rings.instanceMatrix.needsUpdate = true;
    root.add(shafts, bases, caps, rings);
  }

  // 9. CloutBleed Roadside Witnesses (28 clusters) & Act I Spoor Beacons (3 columns)
  const WITNESS_CLUSTER_COUNT = 28;
  const FIGURES_PER_CLUSTER = 3;
  const totalWitnessFigs = WITNESS_CLUSTER_COUNT * FIGURES_PER_CLUSTER;

  const witnessBodyGeo = track(new THREE.CylinderGeometry(0.24, 0.32, 1.5, 6));
  const witnessHeadGeo = track(new THREE.SphereGeometry(0.22, 6, 6));
  const witnessBodyMat = track(
    new THREE.MeshStandardMaterial({ color: '#141c26', roughness: 0.72, metalness: 0.18 })
  );
  const witnessShadowGeo = track(new THREE.PlaneGeometry(3.4, 0.88));
  witnessShadowGeo.rotateX(-Math.PI / 2);
  const witnessShadowMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    })
  );

  const witnessBodies = track(
    new THREE.InstancedMesh(witnessBodyGeo, witnessBodyMat, totalWitnessFigs)
  );
  const witnessHeads = track(
    new THREE.InstancedMesh(witnessHeadGeo, witnessBodyMat, totalWitnessFigs)
  );
  const witnessShadows = track(
    new THREE.InstancedMesh(witnessShadowGeo, witnessShadowMat, WITNESS_CLUSTER_COUNT)
  );
  const witnessFlashes: WitnessFlash[] = [];
  const flashMatPool: THREE.SpriteMaterial[] = [];
  for (let m = 0; m < 4; m++) {
    flashMatPool.push(
      track(
        new THREE.SpriteMaterial({
          map: textures.glowSpriteMap,
          color: '#22d3ee',
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      )
    );
  }

  let wfIdx = 0;
  for (let i = 0; i < WITNESS_CLUSTER_COUNT; i++) {
    const s = VICE_START_S + 35 + (i / WITNESS_CLUSTER_COUNT) * (VICE_LENGTH_M - 85);
    sampleHighwaySpline(s, sample);
    const side = i % 2 === 0 ? -1 : 1;
    const baseDist = 20.85;
    const cx = sample.pos.x + sample.right.x * side * baseDist;
    const cz = sample.pos.z + sample.right.z * side * baseDist;

    dummy.position.set(cx, 1.21, cz);
    dummy.rotation.set(0, sample.yaw + Math.PI * 0.5, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    witnessShadows.setMatrixAt(i, dummy.matrix);

    for (let k = 0; k < FIGURES_PER_CLUSTER; k++) {
      const along = (k - 1) * 0.85 + (rng() - 0.5) * 0.2;
      const lat = (rng() - 0.5) * 0.24;
      const hScale = 0.88 + rng() * 0.26;
      const fx = cx + sample.tangent.x * along + sample.right.x * lat;
      const fz = cz + sample.tangent.z * along + sample.right.z * lat;

      dummy.position.set(fx, 1.18 + 0.75 * hScale, fz);
      dummy.rotation.set(0, sample.yaw, 0);
      dummy.scale.set(1, hScale, 1);
      dummy.updateMatrix();
      witnessBodies.setMatrixAt(wfIdx, dummy.matrix);

      dummy.position.set(fx, 1.18 + 1.68 * hScale, fz);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      witnessHeads.setMatrixAt(wfIdx, dummy.matrix);
      wfIdx++;
    }

    const flashSprite = new THREE.Sprite(flashMatPool[i & 3]);
    flashSprite.position.set(
      cx - sample.right.x * side * 0.28,
      2.62,
      cz - sample.right.z * side * 0.28
    );
    const baseScale = 2.4 + rng() * 1.1;
    flashSprite.scale.set(baseScale, baseScale, 1);
    root.add(flashSprite);
    witnessFlashes.push({
      sprite: flashSprite,
      phase: i * 1.73,
      baseScale
    });
  }
  witnessBodies.instanceMatrix.needsUpdate = true;
  witnessHeads.instanceMatrix.needsUpdate = true;
  witnessShadows.instanceMatrix.needsUpdate = true;
  root.add(witnessShadows, witnessBodies, witnessHeads);

  // Act I Spoor Clue Columns from world.spoorNodes
  const spoorColGeo = track(new THREE.CylinderGeometry(0.18, 0.92, 18, 12, 1, true));
  const spoorRingGeo = track(new THREE.RingGeometry(0.75, 1.95, 24));
  spoorRingGeo.rotateX(-Math.PI / 2);
  const spoorCoreGeo = track(new THREE.OctahedronGeometry(0.55, 0));

  const spoorVisuals: SpoorVisual[] = [];
  for (let i = 0; i < world.spoorNodes.length; i++) {
    const node = world.spoorNodes[i];
    const columnMat = track(
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    const column = new THREE.Mesh(spoorColGeo, columnMat);
    column.position.set(node.pos.x, 9.0, node.pos.z);

    const ringMat = track(
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0.52,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    const ring = new THREE.Mesh(spoorRingGeo, ringMat);
    ring.position.set(node.pos.x, 0.09, node.pos.z);

    const coreMat = track(
      new THREE.MeshBasicMaterial({
        color: '#7df9ff',
        transparent: true,
        opacity: 0.88
      })
    );
    const core = new THREE.Mesh(spoorCoreGeo, coreMat);
    core.position.set(node.pos.x, 2.0, node.pos.z);

    const glowMat = track(
      new THREE.SpriteMaterial({
        map: textures.glowSpriteMap,
        color: '#22d3ee',
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    const glow = new THREE.Sprite(glowMat);
    glow.position.set(node.pos.x, 2.0, node.pos.z);
    glow.scale.set(5.5, 5.5, 1);

    root.add(column, ring, core, glow);
    spoorVisuals.push({
      column,
      columnMat,
      ring,
      ringMat,
      core,
      coreMat,
      glow,
      glowMat,
      baseX: node.pos.x,
      baseZ: node.pos.z,
      phase: i * 2.1
    });
  }

  let witchBlend = world.stalker.witchSightActive ? 1 : 0;

  function update(curWorld: WorldState, dt: number, elapsedSec: number): void {
    const storm = clamp01(curWorld.weather.stormIntensity);
    const flash = clamp01(curWorld.weather.lightningFlash);

    // 1. Sky Dome recenter, cross-fade, lightning brighten
    const camX = curWorld.camera.pos.x;
    const camZ = curWorld.camera.pos.z;
    viceSkyMesh.position.x = camX;
    viceSkyMesh.position.z = camZ;
    stormSkyMesh.position.x = camX;
    stormSkyMesh.position.z = camZ;
    stormSkyMesh.rotation.y = elapsedSec * 0.0055;
    stormSkyMat.opacity = storm;

    scratchColor.copy(COLOR_WHITE).lerp(COLOR_FLASH_TINT, flash * 0.82);
    // Boost brightness slightly during lightning strike without heap allocs
    const flashBoost = 1 + flash * 0.55;
    viceSkyMat.color.setRGB(
      scratchColor.r * flashBoost,
      scratchColor.g * flashBoost,
      scratchColor.b * flashBoost
    );
    stormSkyMat.color.setRGB(
      scratchColor.r * (1 + flash * 0.85),
      scratchColor.g * (1 + flash * 0.85),
      scratchColor.b * (1 + flash * 0.85)
    );

    // 2. Ocean UV scroll + bioluminescence shimmer
    textures.oceanWaterMap.offset.x = (elapsedSec * 0.018) % 1;
    textures.oceanWaterMap.offset.y = (elapsedSec * 0.011) % 1;
    oceanMat.emissiveIntensity = 0.28 + 0.09 * Math.sin(elapsedSec * 1.45) + flash * 0.42;

    // 3. Subtle wet-road roughness drop in hurricane
    viceRoadMat.roughness = 0.96 - storm * 0.26;
    saltRoadMat.roughness = 0.92 - storm * 0.2;

    // 4. Sea-Wall Harpoon Gate rotating searchlight beacon arms
    beaconArmLeft.rotation.y = Math.sin(elapsedSec * 0.62) * 0.95;
    beaconArmLeft.rotation.x = 0.36 + 0.14 * Math.cos(elapsedSec * 0.44);
    beaconArmRight.rotation.y = Math.PI - Math.sin(elapsedSec * 0.62 + 0.7) * 0.95;
    beaconArmRight.rotation.x = 0.36 + 0.14 * Math.sin(elapsedSec * 0.44);
    gateBeamMat.opacity = 0.1 + storm * 0.08 + 0.025 * Math.sin(elapsedSec * 2.1);
    const hazPulse = 0.5 + 0.5 * Math.sin(elapsedSec * 3.8);
    gateHazardMat.color.copy(COLOR_HAZARD_AMBER).lerp(COLOR_HAZARD_GLOW, hazPulse * 0.55);

    // 5. Drop-Zone Neon Arch breathing glow
    archCyanMat.opacity = 0.78 + 0.18 * Math.sin(elapsedSec * 2.4);
    archAmberMat.opacity = 0.76 + 0.18 * Math.cos(elapsedSec * 2.4);

    // 6. Sling-pillar harpoon-anchor rings pulse
    const ringPulse = 0.5 + 0.5 * Math.sin(elapsedSec * 3.1);
    pillarRingMat.emissiveIntensity = 1.05 + ringPulse * 0.95;
    pillarRingMat.color.copy(COLOR_PILLAR_AMBER).lerp(COLOR_PILLAR_HOT, ringPulse * 0.45);
    pillarGlowMat.opacity = 0.52 + ringPulse * 0.35;

    // 7. CloutBleed Witness paparazzi camera-flash strobes
    for (let m = 0; m < 4; m++) {
      const wave = Math.sin(elapsedSec * 5.2 + m * 1.57);
      const spike = wave > 0.76 ? (wave - 0.76) / 0.24 : 0;
      flashMatPool[m].opacity = 0.24 + spike * 0.74;
    }
    for (let i = 0; i < witnessFlashes.length; i++) {
      const wf = witnessFlashes[i];
      const pulse = 0.85 + 0.45 * Math.max(0, Math.sin(elapsedSec * 4.4 + wf.phase));
      const s = wf.baseScale * pulse;
      wf.sprite.scale.set(s, s, 1);
    }

    // 8. Act I Spoor clue columns (intensify under Witch-Sight)
    const targetWitch = curWorld.stalker.witchSightActive ? 1 : 0;
    const step = dt > 0 ? Math.min(1, dt * 6) : 0.1;
    witchBlend += (targetWitch - witchBlend) * step;

    for (let i = 0; i < spoorVisuals.length; i++) {
      const sv = spoorVisuals[i];
      const node = curWorld.spoorNodes[i];
      const inspected = node ? node.inspected : false;
      const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * (2.6 + witchBlend * 3.0) + sv.phase);

      if (inspected) {
        sv.columnMat.color.copy(COLOR_SPOOR_DONE);
        sv.ringMat.color.copy(COLOR_SPOOR_DONE);
        sv.coreMat.color.copy(COLOR_SPOOR_DONE);
        sv.glowMat.color.copy(COLOR_SPOOR_DONE);
        sv.columnMat.opacity = 0.11 + pulse * 0.05;
        sv.ringMat.opacity = 0.24;
        sv.coreMat.opacity = 0.45;
        sv.glowMat.opacity = 0.22;
        sv.column.scale.set(0.65, 0.45, 0.65);
        sv.column.position.y = 4.05;
      } else {
        scratchColor.copy(COLOR_SPOOR_IDLE).lerp(COLOR_SPOOR_WITCH, witchBlend);
        sv.columnMat.color.copy(scratchColor);
        sv.ringMat.color.copy(scratchColor);
        sv.coreMat.color.copy(scratchColor);
        sv.glowMat.color.copy(scratchColor);

        const colScaleY = 0.88 + witchBlend * 0.68 + pulse * 0.18;
        const colScaleXZ = 0.92 + witchBlend * 0.48 + pulse * 0.12;
        sv.column.scale.set(colScaleXZ, colScaleY, colScaleXZ);
        sv.column.position.y = 9.0 * colScaleY;
        sv.columnMat.opacity = 0.28 + witchBlend * 0.46 + pulse * 0.12;

        const rScale = 0.9 + witchBlend * 0.45 + pulse * 0.28;
        sv.ring.scale.set(rScale, 1, rScale);
        sv.ringMat.opacity = 0.42 + witchBlend * 0.42;

        sv.coreMat.opacity = 0.78 + witchBlend * 0.2;
        const gSize = 4.8 + witchBlend * 4.4 + pulse * 1.4;
        sv.glow.scale.set(gSize, gSize, 1);
        sv.glowMat.opacity = 0.52 + witchBlend * 0.42;
      }

      const hoverY = 2.0 + Math.sin(elapsedSec * 2.2 + sv.phase) * 0.35;
      sv.core.position.x = sv.baseX;
      sv.core.position.y = hoverY;
      sv.core.position.z = sv.baseZ;
      sv.core.rotation.y = elapsedSec * (1.2 + witchBlend * 2.2) + sv.phase;
      sv.core.rotation.x = Math.sin(elapsedSec * 1.4 + sv.phase) * 0.4;
      sv.glow.position.y = hoverY;
    }
  }

  function dispose(): void {
    scene.remove(root);
    for (let i = 0; i < disposables.length; i++) {
      disposables[i].dispose();
    }
    disposables.length = 0;
  }

  // Run one initial zero-dt update so dynamic transforms start synced
  update(world, 0, 0);

  return { update, dispose };
}
