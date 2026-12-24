import * as THREE from 'three';
import type { WorldState } from '../../contracts';
import type { ProceduralTexturePack } from './renderContracts';

export interface EntityModelsHandle {
  update: (world: WorldState, dt: number, elapsedSec: number) => void;
  getHarpoonTurretWorldPos: (out: THREE.Vector3) => THREE.Vector3;
  dispose: () => void;
}

const MAX_ARMOR_PLATES_TRACKED = 16;

// Module-level scratch math objects (zero allocations inside update)
const scratchVecA = new THREE.Vector3();
const scratchVecB = new THREE.Vector3();
const scratchQuat = new THREE.Quaternion();
const scratchColorA = new THREE.Color();

// Read-only palette constants
const COL_CYAN = new THREE.Color('#22d3ee');
const COL_ELECTRIC_CYAN = new THREE.Color('#38f9ff');
const COL_TEAL = new THREE.Color('#14b8a6');
const COL_AMBER = new THREE.Color('#f59e0b');
const COL_ORANGE = new THREE.Color('#fb923c');
const COL_CRIMSON = new THREE.Color('#ef4444');
const COL_SILVER = new THREE.Color('#cbd5e1');
const COL_VISOR_IDLE = new THREE.Color('#7dd3fc');
const COL_TOXIC_LOW = new THREE.Color('#0891b2');
const COL_TOXIC_MID = new THREE.Color('#84cc16');
const COL_TOXIC_HIGH = new THREE.Color('#bef264');
const COL_BRAKE_DIM = new THREE.Color('#7f1d1d');
const COL_BRAKE_HOT = new THREE.Color('#ff2b2b');
const COL_CALIPER_IDLE = new THREE.Color('#b45309');
const COL_CALIPER_HOT = new THREE.Color('#ff3b1f');
const COL_PLATE_BASE = new THREE.Color('#f59e0b');
const COL_PLATE_DAMAGED = new THREE.Color('#ff4500');
const COL_BEAST_EYE_IDLE = new THREE.Color('#22d3ee');
const COL_BEAST_EYE_SLAM = new THREE.Color('#ff3333');
const COL_BEAST_EYE_DEAD = new THREE.Color('#1e293b');
const COL_SIREN_RED_ON = new THREE.Color('#ff2222');
const COL_SIREN_RED_OFF = new THREE.Color('#3b0a0a');
const COL_SIREN_CYAN_ON = new THREE.Color('#22f3ff');
const COL_SIREN_CYAN_OFF = new THREE.Color('#0a2e38');
const COL_BEACON_ON = new THREE.Color('#fbbf24');
const COL_BEACON_OFF = new THREE.Color('#78350f');
const COL_BLADE_IDLE_EMISSIVE = new THREE.Color('#64748b');

function clampNum(v: number, min: number, max: number): number {
  if (v < min) return min;
  if (v > max) return max;
  return v;
}

function createExtrudedHullProfile(): THREE.Shape {
  // Drawn in side profile where +X becomes vehicle forward (+Z after rotateY(-PI/2))
  const s = new THREE.Shape();
  s.moveTo(-2.42, 0.24);
  s.lineTo(-2.34, 0.88);
  s.lineTo(-1.82, 0.96);
  s.lineTo(-0.92, 1.32);
  s.lineTo(0.28, 1.32);
  s.lineTo(0.95, 0.90);
  s.lineTo(2.12, 0.78);
  s.lineTo(2.48, 0.56);
  s.lineTo(2.42, 0.22);
  s.closePath();
  return s;
}

function createTankerCabProfile(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-2.1, 0.5);
  s.lineTo(-2.1, 3.15);
  s.lineTo(0.85, 3.15);
  s.lineTo(1.55, 2.15);
  s.lineTo(2.45, 1.95);
  s.lineTo(2.55, 0.55);
  s.closePath();
  return s;
}

interface WheelRigParts {
  pivot: THREE.Group;
  spinGroup: THREE.Group;
  caliperMat: THREE.MeshStandardMaterial;
}

interface ConvoyModelEntry {
  group: THREE.Group;
  shadow: THREE.Mesh;
  shadowMat: THREE.MeshBasicMaterial;
  shadowBaseOpacity: number;
  role: WorldState['convoy'][number]['role'];
  wheels: THREE.Group[];
  wheelRadius: number;
  wheelAngle: number;
  vatCoreMat: THREE.MeshStandardMaterial | null;
  deckRailMat: THREE.MeshStandardMaterial | null;
  flasherLeftMat: THREE.MeshStandardMaterial | null;
  flasherRightMat: THREE.MeshStandardMaterial | null;
  flasherGlowLeft: THREE.Mesh | null;
  flasherGlowRight: THREE.Mesh | null;
  plates: THREE.Mesh[];
  plateMats: THREE.MeshStandardMaterial[];
  plateRotX: Float32Array;
  plateRotY: Float32Array;
  plateRotZ: Float32Array;
  plateInitialized: Uint8Array;
}

interface TentacleRig {
  segments: THREE.Group[];
  baseYaw: number;
  phaseOffset: number;
}

interface BeastLegRig {
  hip: THREE.Group;
  knee: THREE.Group;
  side: number;
  isFront: boolean;
}

export function createEntityModels(
  scene: THREE.Scene,
  world: WorldState,
  textures: ProceduralTexturePack
): EntityModelsHandle {
  const {
    contactShadowMap,
    glowSpriteMap,
    metalMap,
    metalNormalMap,
    metalRoughnessMap,
    organicMap,
    organicNormalMap,
    organicRoughnessMap,
    concreteNormalMap,
    concreteRoughnessMap
  } = textures;

  const ownedGeometries: THREE.BufferGeometry[] = [];
  const ownedMaterials: THREE.Material[] = [];
  const ownedRoots: THREE.Object3D[] = [];
  const ownedLights: THREE.Light[] = [];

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

  function setMeshShadow<T extends THREE.Mesh>(mesh: T, cast = true, receive = true): T {
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    return mesh;
  }

  function makeContactShadow(
    width: number,
    length: number,
    opacity: number
  ): { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial } {
    const geo = trackGeo(new THREE.PlaneGeometry(width, length));
    geo.rotateX(-Math.PI / 2);
    const mat = trackMat(
      new THREE.MeshBasicMaterial({
        map: contactShadowMap,
        color: '#020617',
        transparent: true,
        opacity,
        depthWrite: false
      })
    );
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 1;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    return { mesh: addRoot(mesh), mat };
  }

  function makeCrossGlow(size: number, color: string, opacity: number): THREE.Group {
    const g = new THREE.Group();
    const mat = trackMat(
      new THREE.MeshBasicMaterial({
        map: glowSpriteMap,
        color: new THREE.Color(color).multiplyScalar(1.8),
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false
      })
    );
    const geo = trackGeo(new THREE.PlaneGeometry(size, size));
    const p1 = new THREE.Mesh(geo, mat);
    const p2 = new THREE.Mesh(geo, mat);
    p2.rotation.y = Math.PI * 0.5;
    const p3 = new THREE.Mesh(geo, mat);
    p3.rotation.x = Math.PI * 0.5;
    p1.castShadow = false;
    p2.castShadow = false;
    p3.castShadow = false;
    g.add(p1, p2, p3);
    return g;
  }

  // Reusable shared geometries for wheels, spokes, bolts
  const rigTireGeo = trackGeo(new THREE.CylinderGeometry(0.44, 0.44, 0.40, 18));
  rigTireGeo.rotateZ(Math.PI / 2);
  const rigRimGeo = trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.42, 12));
  rigRimGeo.rotateZ(Math.PI / 2);
  const rigHubGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.47, 8));
  rigHubGeo.rotateZ(Math.PI / 2);
  const rigSpokeGeo = trackGeo(new THREE.BoxGeometry(0.44, 0.055, 0.48));
  const rigCaliperGeo = trackGeo(new THREE.BoxGeometry(0.16, 0.24, 0.18));

  const sharedRubberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#141923',
      normalMap: organicNormalMap,
      roughnessMap: organicRoughnessMap,
      roughness: 0.88,
      metalness: 0.05,
      envMapIntensity: 0.85
    })
  );
  const sharedRimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#cbd5e1',
      map: metalMap,
      normalMap: metalNormalMap,
      roughnessMap: metalRoughnessMap,
      roughness: 0.22,
      metalness: 0.92,
      envMapIntensity: 1.45
    })
  );
  const sharedDarkSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#243042',
      map: metalMap,
      normalMap: metalNormalMap,
      roughnessMap: metalRoughnessMap,
      roughness: 0.42,
      metalness: 0.78,
      envMapIntensity: 1.25
    })
  );
  const sharedGunmetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#3b4a5e',
      map: metalMap,
      normalMap: metalNormalMap,
      roughnessMap: metalRoughnessMap,
      roughness: 0.34,
      metalness: 0.80,
      envMapIntensity: 1.35
    })
  );
  const sharedChromeMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#e2e8f0',
      normalMap: metalNormalMap,
      normalScale: new THREE.Vector2(0.28, 0.28),
      roughnessMap: metalRoughnessMap,
      roughness: 0.08,
      metalness: 0.98,
      envMapIntensity: 1.9,
      clearcoat: 0.45,
      clearcoatRoughness: 0.05
    })
  );
  const sharedGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#0c2233',
      emissive: '#082f49',
      emissiveIntensity: 0.35,
      roughness: 0.05,
      metalness: 0.1,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.8
    })
  );
  const sharedAmberTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      emissive: '#d97706',
      emissiveIntensity: 1.45,
      roughness: 0.24,
      metalness: 0.35,
      envMapIntensity: 1.2
    })
  );

  // =========================================================================
  // 1. FURY-RIG
  // =========================================================================
  const rigGroup = addRoot(new THREE.Group());
  const rigShadowParts = makeContactShadow(3.6, 6.4, 0.72);
  const rigShadow = rigShadowParts.mesh;
  const rigShadowMat = rigShadowParts.mat;

  // Extruded interceptor body (automotive clearcoat metallic PBR)
  const rigHullGeo = trackGeo(
    new THREE.ExtrudeGeometry(createExtrudedHullProfile(), {
      depth: 1.98,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2
    })
  );
  rigHullGeo.translate(0, 0, -0.99);
  rigHullGeo.rotateY(-Math.PI * 0.5);
  const rigHullMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#344459',
      map: metalMap,
      normalMap: metalNormalMap,
      roughnessMap: metalRoughnessMap,
      metalness: 0.78,
      roughness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.55
    })
  );
  const rigHull = setMeshShadow(new THREE.Mesh(rigHullGeo, rigHullMat));
  rigGroup.add(rigHull);

  // Sculpted armored hood cowl plate
  const hoodPlate = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.74, 0.08, 1.32)), rigHullMat));
  hoodPlate.position.set(0, 0.87, 1.46);
  hoodPlate.rotation.x = 0.09;
  rigGroup.add(hoodPlate);

  // Lower armored belly pan
  const bellyPan = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.12, 0.18, 4.75)), sharedDarkSteelMat));
  bellyPan.position.set(0, 0.20, 0.02);
  rigGroup.add(bellyPan);

  // Flared fender haunches
  const fenderGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.46, 1.32));
  const fenderCoords: ReadonlyArray<Readonly<[number, number, number]>> = [
    [-1.08, 0.56, 1.54],
    [1.08, 0.56, 1.54],
    [-1.12, 0.60, -1.52],
    [1.12, 0.60, -1.52]
  ];
  for (let i = 0; i < fenderCoords.length; i++) {
    const c = fenderCoords[i];
    const fender = setMeshShadow(new THREE.Mesh(fenderGeo, rigHullMat));
    fender.position.set(c[0], c[1], c[2]);
    rigGroup.add(fender);
  }

  // Wedge armored ramming prow + teeth
  const prowGeo = trackGeo(new THREE.BoxGeometry(2.58, 0.42, 0.62));
  const prow = setMeshShadow(new THREE.Mesh(prowGeo, sharedChromeMat));
  prow.position.set(0, 0.36, 2.58);
  prow.rotation.x = 0.28;
  rigGroup.add(prow);

  const toothGeo = trackGeo(new THREE.ConeGeometry(0.11, 0.42, 4));
  toothGeo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < 5; i++) {
    const tooth = setMeshShadow(new THREE.Mesh(toothGeo, sharedChromeMat));
    tooth.position.set(-0.96 + i * 0.48, 0.32, 2.94);
    rigGroup.add(tooth);
  }

  // Armored windshield & louvered rear glass
  const windshield = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.78, 0.42, 0.82)), sharedGlassMat), false, true);
  windshield.position.set(0, 1.07, 0.56);
  windshield.rotation.x = -0.62;
  rigGroup.add(windshield);

  const rearGlass = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.74, 0.38, 1.05)), sharedGlassMat), false, true);
  rearGlass.position.set(0, 1.08, -1.32);
  rearGlass.rotation.x = 0.38;
  rigGroup.add(rearGlass);

  // Louver bars across windshield & rear window
  const louverGeo = trackGeo(new THREE.BoxGeometry(1.86, 0.045, 0.06));
  for (let i = 0; i < 3; i++) {
    const lFront = setMeshShadow(new THREE.Mesh(louverGeo, sharedDarkSteelMat));
    lFront.position.set(0, 0.98 + i * 0.12, 0.72 - i * 0.16);
    rigGroup.add(lFront);
    const lRear = setMeshShadow(new THREE.Mesh(louverGeo, sharedDarkSteelMat));
    lRear.position.set(0, 1.18 - i * 0.10, -1.04 - i * 0.26);
    rigGroup.add(lRear);
  }

  // Side armored skirts + amber chassis trim rails + side exhausts
  const railGeo = trackGeo(new THREE.BoxGeometry(0.08, 0.09, 4.42));
  const skirtGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.20, 1.88));
  const exhaustGeo = trackGeo(new THREE.CylinderGeometry(0.065, 0.065, 1.55, 8));
  exhaustGeo.rotateX(Math.PI * 0.5);
  for (let s = -1; s <= 1; s += 2) {
    const rail = setMeshShadow(new THREE.Mesh(railGeo, sharedAmberTrimMat));
    rail.position.set(s * 1.12, 0.74, 0.04);
    rigGroup.add(rail);

    const skirt = setMeshShadow(new THREE.Mesh(skirtGeo, sharedDarkSteelMat));
    skirt.position.set(s * 1.18, 0.28, 0.02);
    rigGroup.add(skirt);

    const pipe = setMeshShadow(new THREE.Mesh(exhaustGeo, sharedChromeMat));
    pipe.position.set(s * 1.24, 0.34, -0.15);
    rigGroup.add(pipe);
  }

  // Rear diffuser + dual-pylon spoiler
  const diffuser = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.14, 0.34, 0.28)), sharedDarkSteelMat));
  diffuser.position.set(0, 0.26, -2.42);
  rigGroup.add(diffuser);
  for (let i = -2; i <= 2; i++) {
    const fin = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.28, 0.42)), sharedGunmetalMat));
    fin.position.set(i * 0.42, 0.24, -2.48);
    rigGroup.add(fin);
  }
  const spoilerBlade = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.38, 0.09, 0.52)), rigHullMat));
  spoilerBlade.position.set(0, 1.24, -2.30);
  spoilerBlade.rotation.x = 0.16;
  rigGroup.add(spoilerBlade);
  const spoilerEdge = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.40, 0.04, 0.06)), sharedAmberTrimMat));
  spoilerEdge.position.set(0, 1.28, -2.54);
  rigGroup.add(spoilerEdge);
  for (let s = -1; s <= 1; s += 2) {
    const pylon = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.10, 0.38, 0.30)), sharedDarkSteelMat));
    pylon.position.set(s * 0.86, 1.04, -2.26);
    rigGroup.add(pylon);
  }

  // Twin bright HDR brake light bar
  const brakeBarMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#ef4444',
      emissive: '#7f1d1d',
      emissiveIntensity: 0.7,
      roughness: 0.22,
      metalness: 0.2
    })
  );
  const brakeLeft = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.86, 0.14, 0.10)), brakeBarMat), false, true);
  brakeLeft.position.set(-0.62, 0.74, -2.42);
  const brakeRight = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.86, 0.14, 0.10)), brakeBarMat), false, true);
  brakeRight.position.set(0.62, 0.74, -2.42);
  const brakeGlowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: glowSpriteMap,
      color: new THREE.Color('#ff2b2b').multiplyScalar(1.5),
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false
    })
  );
  const brakeGlowGeo = trackGeo(new THREE.PlaneGeometry(1.4, 0.65));
  const brakeHaloL = new THREE.Mesh(brakeGlowGeo, brakeGlowMat);
  brakeHaloL.position.set(-0.62, 0.74, -2.52);
  const brakeHaloR = new THREE.Mesh(brakeGlowGeo, brakeGlowMat);
  brakeHaloR.position.set(0.62, 0.74, -2.52);
  rigGroup.add(brakeLeft, brakeRight, brakeHaloL, brakeHaloR);

  // Twin headlights, cones, road light pool & local real-time PointLights
  const headlightLensMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#fef9c3',
      emissive: '#fef08a',
      emissiveIntensity: 2.8,
      roughness: 0.1,
      metalness: 0.1
    })
  );
  const headlightConeMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: '#fef08a',
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  const coneGeo = trackGeo(new THREE.ConeGeometry(1.65, 13.5, 12, 1, true));
  coneGeo.rotateX(-Math.PI * 0.5);
  for (let s = -1; s <= 1; s += 2) {
    const lens = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.16, 0.08)), headlightLensMat);
    lens.position.set(s * 0.78, 0.62, 2.50);
    rigGroup.add(lens);

    const cone = new THREE.Mesh(coneGeo, headlightConeMat);
    cone.position.set(s * 0.78, 0.56, 9.2);
    rigGroup.add(cone);
  }
  const roadPoolGeo = trackGeo(new THREE.PlaneGeometry(4.8, 12.0));
  roadPoolGeo.rotateX(-Math.PI * 0.5);
  const roadPoolMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: glowSpriteMap,
      color: '#fef08a',
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  const rigLightPool = addRoot(new THREE.Mesh(roadPoolGeo, roadPoolMat));
  rigLightPool.renderOrder = 2;

  const headlampPointLight = new THREE.PointLight('#fef08a', 26, 22, 2);
  headlampPointLight.position.set(0, 1.35, 6.2);
  headlampPointLight.castShadow = false;
  rigGroup.add(headlampPointLight);
  ownedLights.push(headlampPointLight);

  const nitroGlowLight = new THREE.PointLight('#22d3ee', 0, 22, 2);
  nitroGlowLight.position.set(0, 0.85, -3.2);
  nitroGlowLight.castShadow = false;
  nitroGlowLight.visible = false;
  rigGroup.add(nitroGlowLight);
  ownedLights.push(nitroGlowLight);

  // Exposed V8 supercharger blower + spinning belt/pulley
  const blowerGroup = new THREE.Group();
  blowerGroup.position.set(0, 0.90, 1.38);
  const blowerBase = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.84, 0.34, 0.98)), sharedChromeMat));
  const blowerScoop = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.22, 0.88)), sharedChromeMat));
  blowerScoop.position.set(0, 0.26, 0.08);
  blowerGroup.add(blowerBase, blowerScoop);

  const valveMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#ef4444',
      emissive: '#dc2626',
      emissiveIntensity: 1.5,
      roughness: 0.25,
      metalness: 0.4
    })
  );
  for (let i = -1; i <= 1; i++) {
    const valve = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 10)), valveMat));
    valve.rotation.x = Math.PI * 0.5;
    valve.position.set(i * 0.21, 0.26, 0.54);
    blowerGroup.add(valve);
  }

  const pulleyGeo = trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.10, 10));
  pulleyGeo.rotateX(Math.PI * 0.5);
  const blowerTopPulley = new THREE.Group();
  blowerTopPulley.position.set(0, 0.12, 0.54);
  const pulleyWheel = setMeshShadow(new THREE.Mesh(pulleyGeo, sharedAmberTrimMat));
  const pulleyBar = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.055, 0.13)), sharedDarkSteelMat));
  blowerTopPulley.add(pulleyWheel, pulleyBar);
  blowerGroup.add(blowerTopPulley);

  const blowerLowerPulley = new THREE.Group();
  blowerLowerPulley.position.set(0, -0.14, 0.54);
  const lowWheel = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.10, 8)).rotateX(Math.PI * 0.5), sharedChromeMat));
  const lowBar = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.21, 0.045, 0.13)), sharedDarkSteelMat));
  blowerLowerPulley.add(lowWheel, lowBar);
  blowerGroup.add(blowerLowerPulley);

  const beltMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#111827',
      normalMap: organicNormalMap,
      roughnessMap: organicRoughnessMap,
      roughness: 0.9,
      metalness: 0.05
    })
  );
  for (let s = -1; s <= 1; s += 2) {
    const beltSide = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.045, 0.30, 0.09)), beltMat));
    beltSide.position.set(s * 0.14, -0.01, 0.54);
    blowerGroup.add(beltSide);
  }
  rigGroup.add(blowerGroup);

  // 4 Articulated Wheels with brushed alloy spokes & HDR calipers
  const rigWheels: WheelRigParts[] = [];
  for (let i = 0; i < 4; i++) {
    const pivot = new THREE.Group();
    const spinGroup = new THREE.Group();

    const tire = setMeshShadow(new THREE.Mesh(rigTireGeo, sharedRubberMat));
    const rim = setMeshShadow(new THREE.Mesh(rigRimGeo, sharedGunmetalMat));
    const hub = setMeshShadow(new THREE.Mesh(rigHubGeo, sharedChromeMat));
    spinGroup.add(tire, rim, hub);
    for (let k = 0; k < 3; k++) {
      const sp = setMeshShadow(new THREE.Mesh(rigSpokeGeo, sharedRimMat));
      sp.rotation.x = (k * Math.PI) / 3;
      spinGroup.add(sp);
    }

    const caliperMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#f59e0b',
        emissive: '#b45309',
        emissiveIntensity: 0.85,
        roughness: 0.28,
        metalness: 0.65,
        envMapIntensity: 1.3
      })
    );
    const caliper = setMeshShadow(new THREE.Mesh(rigCaliperGeo, caliperMat));
    const sideSign = i % 2 === 0 ? -1 : 1;
    caliper.position.set(sideSign * 0.18, 0.12, -0.22);

    pivot.add(spinGroup, caliper);
    rigGroup.add(pivot);
    rigWheels.push({ pivot, spinGroup, caliperMat });
  }

  // Swiveling Roof Harpoon Winch Turret
  const turretBasePivot = new THREE.Group();
  turretBasePivot.position.set(0, 1.40, -0.45);
  const turretRing = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.42, 0.48, 0.16, 12)), sharedDarkSteelMat));
  const turretGunPivot = new THREE.Group();
  turretGunPivot.position.set(0, 0.20, 0);

  const turretHousing = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.30, 0.68)), sharedGunmetalMat));
  const winchDrum = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.62, 10)).rotateZ(Math.PI * 0.5), sharedAmberTrimMat));
  winchDrum.position.set(0, 0.02, -0.14);
  const railBarrelL = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.10, 1.45)), sharedChromeMat));
  railBarrelL.position.set(-0.14, 0.04, 0.66);
  const railBarrelR = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.10, 1.45)), sharedChromeMat));
  railBarrelR.position.set(0.14, 0.04, 0.66);
  const loadedSpear = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.11, 0.62, 6)).rotateX(Math.PI * 0.5), sharedAmberTrimMat));
  loadedSpear.position.set(0, 0.04, 1.48);

  const turretMuzzleAnchor = new THREE.Object3D();
  turretMuzzleAnchor.position.set(0, 0.04, 1.40);

  const muzzleFlash = makeCrossGlow(1.85, '#ffd06b', 0.95);
  muzzleFlash.position.set(0, 0.04, 1.42);
  muzzleFlash.visible = false;

  turretGunPivot.add(turretHousing, winchDrum, railBarrelL, railBarrelR, loadedSpear, turretMuzzleAnchor, muzzleFlash);
  turretBasePivot.add(turretRing, turretGunPivot);
  rigGroup.add(turretBasePivot);

  // Nitro-Ichor Exhaust Cones (HDR linear emissive)
  const nitroOuterMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#22d3ee').multiplyScalar(2.2),
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const nitroInnerMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#e0f2fe').multiplyScalar(2.8),
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const nitroOuterGeo = trackGeo(new THREE.ConeGeometry(0.30, 2.2, 10));
  nitroOuterGeo.rotateX(-Math.PI * 0.5);
  nitroOuterGeo.translate(0, 0, -1.1);
  const nitroInnerGeo = trackGeo(new THREE.ConeGeometry(0.15, 1.45, 8));
  nitroInnerGeo.rotateX(-Math.PI * 0.5);
  nitroInnerGeo.translate(0, 0, -0.72);

  const nitroGroupL = new THREE.Group();
  nitroGroupL.position.set(-0.62, 0.42, -2.52);
  nitroGroupL.add(new THREE.Mesh(nitroOuterGeo, nitroOuterMat), new THREE.Mesh(nitroInnerGeo, nitroInnerMat));
  const nitroGroupR = new THREE.Group();
  nitroGroupR.position.set(0.62, 0.42, -2.52);
  nitroGroupR.add(new THREE.Mesh(nitroOuterGeo, nitroOuterMat), new THREE.Mesh(nitroInnerGeo, nitroInnerMat));
  nitroGroupL.visible = false;
  nitroGroupR.visible = false;
  rigGroup.add(nitroGroupL, nitroGroupR);

  // Kraken-Hound Apex Trophy Mount on front wedge prow
  const trophyGroup = new THREE.Group();
  trophyGroup.position.set(0, 0.80, 2.66);
  const boneMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      map: organicMap,
      normalMap: organicNormalMap,
      roughnessMap: organicRoughnessMap,
      roughness: 0.42,
      metalness: 0.15,
      envMapIntensity: 1.1
    })
  );
  const trophyGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#38f9ff',
      emissive: '#22d3ee',
      emissiveIntensity: 2.2,
      roughness: 0.15,
      metalness: 0.1
    })
  );
  const trophyFangMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      map: organicMap,
      normalMap: organicNormalMap,
      roughnessMap: organicRoughnessMap,
      emissive: '#0891b2',
      emissiveIntensity: 0.55,
      roughness: 0.34,
      metalness: 0.15,
      envMapIntensity: 1.1
    })
  );
  const trophyCranium = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.46, 0)), boneMat));
  trophyCranium.scale.set(1.0, 0.78, 1.38);
  const trophyJaw = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.20, 0.62)), boneMat));
  trophyJaw.position.set(0, -0.18, 0.48);
  const hornGeo = trackGeo(new THREE.ConeGeometry(0.11, 0.92, 6));
  for (let s = -1; s <= 1; s += 2) {
    const horn = setMeshShadow(new THREE.Mesh(hornGeo, boneMat));
    horn.position.set(s * 0.42, 0.38, -0.22);
    horn.rotation.set(-0.85, 0, -s * 0.52);
    trophyGroup.add(horn);
    const eye = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.085, 8, 8)), trophyGlowMat));
    eye.position.set(s * 0.22, 0.10, 0.38);
    trophyGroup.add(eye);
    const fang = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.045, 0.28, 5)), trophyFangMat));
    fang.rotation.x = Math.PI;
    fang.position.set(s * 0.14, -0.32, 0.68);
    trophyGroup.add(fang);
  }
  trophyGroup.add(trophyCranium, trophyJaw);
  trophyGroup.visible = false;
  rigGroup.add(trophyGroup);

  // =========================================================================
  // 2. CONVOY VEHICLES
  // =========================================================================
  const tankerTireGeo = trackGeo(new THREE.CylinderGeometry(0.68, 0.68, 0.54, 16));
  tankerTireGeo.rotateZ(Math.PI * 0.5);
  const tankerRimGeo = trackGeo(new THREE.CylinderGeometry(0.40, 0.40, 0.58, 10));
  tankerRimGeo.rotateZ(Math.PI * 0.5);
  const tankerHubBarGeo = trackGeo(new THREE.BoxGeometry(0.62, 0.10, 0.72));

  const escortTireGeo = trackGeo(new THREE.CylinderGeometry(0.40, 0.40, 0.34, 12));
  escortTireGeo.rotateZ(Math.PI * 0.5);
  const escortRimGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.08, 0.48));

  const convoyEntries: ConvoyModelEntry[] = [];

  for (let i = 0; i < world.convoy.length; i++) {
    const v = world.convoy[i];
    const g = addRoot(new THREE.Group());
    const wheels: THREE.Group[] = [];
    const plates: THREE.Mesh[] = [];
    const plateMats: THREE.MeshStandardMaterial[] = [];
    let vatCoreMat: THREE.MeshStandardMaterial | null = null;
    let deckRailMat: THREE.MeshStandardMaterial | null = null;
    let flasherLeftMat: THREE.MeshStandardMaterial | null = null;
    let flasherRightMat: THREE.MeshStandardMaterial | null = null;
    let flasherGlowLeft: THREE.Mesh | null = null;
    let flasherGlowRight: THREE.Mesh | null = null;
    let shadow: THREE.Mesh;
    let shadowMat: THREE.MeshBasicMaterial;
    let shadowBaseOpacity = 0.66;
    let wheelRadius = 0.40;

    if (v.role === 'ICHOR_TANKER') {
      wheelRadius = 0.68;
      shadowBaseOpacity = 0.78;
      const sh = makeContactShadow(v.deckHalfWidthM * 2.55, v.deckHalfLengthM * 2.25, shadowBaseOpacity);
      shadow = sh.mesh;
      shadowMat = sh.mat;

      // Lower chassis spine frame
      const chassis = setMeshShadow(
        new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(v.deckHalfWidthM * 1.68, 0.85, v.deckHalfLengthM * 1.94)),
          sharedDarkSteelMat
        )
      );
      chassis.position.set(0, 1.05, 0);
      g.add(chassis);

      // Tractor cab extruded silhouette (heavy coated armor steel)
      const cabGeo = trackGeo(
        new THREE.ExtrudeGeometry(createTankerCabProfile(), {
          depth: 5.5,
          bevelEnabled: true,
          bevelThickness: 0.10,
          bevelSize: 0.08,
          bevelSegments: 2
        })
      );
      cabGeo.translate(0, 0, -2.75);
      cabGeo.rotateY(-Math.PI * 0.5);
      const cabMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: '#3b4a5e',
          map: metalMap,
          normalMap: metalNormalMap,
          roughnessMap: metalRoughnessMap,
          metalness: 0.76,
          roughness: 0.30,
          clearcoat: 0.65,
          clearcoatRoughness: 0.18,
          envMapIntensity: 1.45
        })
      );
      const cabMesh = setMeshShadow(new THREE.Mesh(cabGeo, cabMat));
      cabMesh.position.set(0, 0.3, v.deckHalfLengthM - 2.3);
      g.add(cabMesh);

      // Cab armored windshield visor & slats
      const cabGlass = setMeshShadow(
        new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.9, 0.68, 0.25)), sharedGlassMat),
        false,
        true
      );
      cabGlass.position.set(0, 2.58, v.deckHalfLengthM - 1.15);
      cabGlass.rotation.x = -0.35;
      g.add(cabGlass);
      const cabVisor = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(5.8, 0.32, 0.85)), sharedDarkSteelMat));
      cabVisor.position.set(0, 3.08, v.deckHalfLengthM - 1.1);
      g.add(cabVisor);

      // Heavy cowcatcher wedge bumper
      const bumper = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(6.3, 1.05, 0.75)), sharedChromeMat));
      bumper.position.set(0, 0.92, v.deckHalfLengthM + 0.15);
      g.add(bumper);

      // Headlights (HDR emissive)
      const hlMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#fef9c3',
          emissive: '#fef08a',
          emissiveIntensity: 2.6,
          roughness: 0.12
        })
      );
      for (let s = -1; s <= 1; s += 2) {
        const hl = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.36, 0.12)), hlMat);
        hl.position.set(s * 2.1, 1.55, v.deckHalfLengthM + 0.26);
        g.add(hl);
      }

      // Twin vertical smokestacks behind cab
      const stackGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 3.9, 10));
      const collarGeo = trackGeo(new THREE.CylinderGeometry(0.30, 0.30, 0.24, 10));
      for (let s = -1; s <= 1; s += 2) {
        const stack = setMeshShadow(new THREE.Mesh(stackGeo, sharedChromeMat));
        stack.position.set(s * 2.98, 2.95, v.deckHalfLengthM - 4.4);
        const collar = setMeshShadow(new THREE.Mesh(collarGeo, sharedAmberTrimMat));
        collar.position.set(s * 2.98, 4.45, v.deckHalfLengthM - 4.4);
        g.add(stack, collar);
      }

      // Dual-Layer Physical Ichor Vat: inner HDR cyan core + outer specular glass shell
      vatCoreMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#06b6d4',
          emissive: '#22d3ee',
          emissiveIntensity: 2.5,
          normalMap: organicNormalMap,
          roughness: 0.20,
          metalness: 0.15,
          envMapIntensity: 1.2
        })
      );
      const vatGeo = trackGeo(new THREE.CylinderGeometry(1.58, 1.58, 9.6, 16));
      vatGeo.rotateX(Math.PI * 0.5);
      const vatCore = setMeshShadow(new THREE.Mesh(vatGeo, vatCoreMat));
      vatCore.position.set(0, 2.12, -1.55);
      g.add(vatCore);

      const glassSleeveMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: '#cffafe',
          roughness: 0.06,
          metalness: 0.05,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04,
          ior: 1.5,
          transparent: true,
          opacity: 0.36,
          envMapIntensity: 1.9,
          depthWrite: false
        })
      );
      const vatSleeve = setMeshShadow(
        new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(1.78, 1.78, 9.8, 18)).rotateX(Math.PI * 0.5),
          glassSleeveMat
        ),
        false,
        true
      );
      vatSleeve.position.set(0, 2.12, -1.55);
      g.add(vatSleeve);

      const ribGeo = trackGeo(new THREE.TorusGeometry(1.92, 0.16, 8, 16));
      for (let r = 0; r < 6; r++) {
        const rib = setMeshShadow(new THREE.Mesh(ribGeo, sharedDarkSteelMat));
        rib.position.set(0, 2.12, -5.85 + r * 1.72);
        g.add(rib);
      }

      // High-contrast armored combat deck flush at deckHeightM (concrete/ballistic grip)
      const deckMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#475569',
          normalMap: concreteNormalMap,
          roughnessMap: concreteRoughnessMap,
          roughness: 0.64,
          metalness: 0.35,
          envMapIntensity: 1.15
        })
      );
      const deckMesh = setMeshShadow(
        new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(v.deckHalfWidthM * 2.02, 0.28, v.deckHalfLengthM * 2.0)),
          deckMat
        )
      );
      deckMesh.position.set(0, v.deckHeightM - 0.14, 0);
      g.add(deckMesh);

      // Center combat runway highlight plates
      const stripGeo = trackGeo(new THREE.BoxGeometry(v.deckHalfWidthM * 1.62, 0.04, 1.4));
      for (let k = -3; k <= 3; k++) {
        const strip = setMeshShadow(
          new THREE.Mesh(stripGeo, k % 2 === 0 ? sharedDarkSteelMat : sharedGunmetalMat)
        );
        strip.position.set(0, v.deckHeightM + 0.01, k * 2.3);
        g.add(strip);
      }

      // Glowing HDR cyan perimeter rails & stanchions
      deckRailMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#22d3ee',
          emissive: '#06b6d4',
          emissiveIntensity: 1.85,
          roughness: 0.22,
          metalness: 0.3,
          envMapIntensity: 1.3
        })
      );
      const railBarGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.22, v.deckHalfLengthM * 2.02));
      const postGeo = trackGeo(new THREE.BoxGeometry(0.16, 0.44, 0.16));
      for (let s = -1; s <= 1; s += 2) {
        const rail = setMeshShadow(new THREE.Mesh(railBarGeo, deckRailMat));
        rail.position.set(s * v.deckHalfWidthM, v.deckHeightM + 0.24, 0);
        g.add(rail);
        for (let p = -4; p <= 4; p++) {
          const post = setMeshShadow(new THREE.Mesh(postGeo, sharedDarkSteelMat));
          post.position.set(s * v.deckHalfWidthM, v.deckHeightM + 0.18, p * 2.15);
          g.add(post);
        }
      }
      const endRailGeo = trackGeo(new THREE.BoxGeometry(v.deckHalfWidthM * 2.02, 0.20, 0.18));
      const rearRail = setMeshShadow(new THREE.Mesh(endRailGeo, deckRailMat));
      rearRail.position.set(0, v.deckHeightM + 0.24, -v.deckHalfLengthM);
      g.add(rearRail);
      const frontRail = setMeshShadow(new THREE.Mesh(endRailGeo, sharedAmberTrimMat));
      frontRail.position.set(0, v.deckHeightM + 0.24, v.deckHalfLengthM);
      g.add(frontRail);

      // 10 Spinning Wheels (front axle + drive tandem + trailer tandem bogies)
      const wheelZList: ReadonlyArray<number> = [7.2, 3.3, 1.75, -5.85, -7.45];
      for (let wi = 0; wi < wheelZList.length; wi++) {
        for (let s = -1; s <= 1; s += 2) {
          const wg = new THREE.Group();
          wg.position.set(s * 2.86, wheelRadius, wheelZList[wi]);
          const tire = setMeshShadow(new THREE.Mesh(tankerTireGeo, sharedRubberMat));
          const rim = setMeshShadow(new THREE.Mesh(tankerRimGeo, sharedGunmetalMat));
          const barA = setMeshShadow(new THREE.Mesh(tankerHubBarGeo, sharedChromeMat));
          const barB = setMeshShadow(new THREE.Mesh(tankerHubBarGeo, sharedChromeMat));
          barB.rotation.x = Math.PI * 0.5;
          wg.add(tire, rim, barA, barB);
          g.add(wg);
          wheels.push(wg);
        }
      }

      // 4 Physical Armor Plates placed directly in scene for 3-axis world tumble
      for (let p = 0; p < v.plates.length; p++) {
        const isSide = p < 2;
        const pW = isSide ? 0.48 : 4.1;
        const pH = 1.92;
        const pL = isSide ? 3.65 : 0.48;
        const pMat = trackMat(
          new THREE.MeshPhysicalMaterial({
            color: '#f59e0b',
            emissive: '#78350f',
            emissiveIntensity: 0.65,
            map: metalMap,
            normalMap: metalNormalMap,
            roughnessMap: metalRoughnessMap,
            metalness: 0.78,
            roughness: 0.28,
            clearcoat: 0.65,
            clearcoatRoughness: 0.16,
            envMapIntensity: 1.45
          })
        );
        const pm = setMeshShadow(addRoot(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(pW, pH, pL)), pMat)));
        const trimBand = setMeshShadow(
          new THREE.Mesh(
            trackGeo(new THREE.BoxGeometry(isSide ? pW + 0.08 : pW * 0.92, 0.22, isSide ? pL * 0.92 : pL + 0.08)),
            sharedDarkSteelMat
          )
        );
        pm.add(trimBand);
        plates.push(pm);
        plateMats.push(pMat);
      }
    } else {
      // CARTEL_ESCORT or HEAT_INTERCEPTOR (automotive clearcoat PBR)
      const isHeat = v.role === 'HEAT_INTERCEPTOR';
      shadowBaseOpacity = 0.66;
      const sh = makeContactShadow(3.1, 5.7, shadowBaseOpacity);
      shadow = sh.mesh;
      shadowMat = sh.mat;

      const primaryMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: isHeat ? '#1e293b' : '#991b1b',
          map: metalMap,
          normalMap: metalNormalMap,
          roughnessMap: metalRoughnessMap,
          metalness: 0.78,
          roughness: 0.26,
          clearcoat: 1.0,
          clearcoatRoughness: 0.10,
          envMapIntensity: 1.55
        })
      );
      const accentMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: isHeat ? '#dc2626' : '#3b4a5e',
          map: metalMap,
          normalMap: metalNormalMap,
          roughnessMap: metalRoughnessMap,
          metalness: 0.68,
          roughness: 0.30,
          clearcoat: 0.9,
          clearcoatRoughness: 0.14,
          envMapIntensity: 1.45
        })
      );

      const lowerBody = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.28, 0.72, 4.78)), primaryMat));
      lowerBody.position.set(0, 0.58, 0);
      const upperDeck = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.88, 0.50, 2.35)), accentMat));
      upperDeck.position.set(0, 1.12, -0.35);
      const noseSlope = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.14, 0.30, 1.48)), accentMat));
      noseSlope.position.set(0, 0.88, 1.38);
      noseSlope.rotation.x = 0.16;
      const canopy = setMeshShadow(
        new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.74, 0.36, 0.68)), sharedGlassMat),
        false,
        true
      );
      canopy.position.set(0, 1.12, 0.72);
      canopy.rotation.x = -0.55;
      const bumper = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.42, 0.36, 0.34)), sharedDarkSteelMat));
      bumper.position.set(0, 0.44, 2.48);
      const wing = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.30, 0.10, 0.42)), primaryMat));
      wing.position.set(0, 1.18, -2.26);
      const tailMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: '#ef4444',
          emissive: '#dc2626',
          emissiveIntensity: 2.2,
          roughness: 0.2,
          metalness: 0.1
        })
      );
      const tailBar = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.96, 0.14, 0.08)), tailMat), false, true);
      tailBar.position.set(0, 0.72, -2.42);
      const hlMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: isHeat ? '#e0f2fe' : '#fef08a',
          emissive: isHeat ? '#bae6fd' : '#fef08a',
          emissiveIntensity: 2.6,
          roughness: 0.12
        })
      );
      const hlL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.14, 0.08)), hlMat);
      hlL.position.set(-0.74, 0.64, 2.42);
      const hlR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.14, 0.08)), hlMat);
      hlR.position.set(0.74, 0.64, 2.42);
      g.add(lowerBody, upperDeck, noseSlope, canopy, bumper, wing, tailBar, hlL, hlR);

      if (isHeat) {
        flasherLeftMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: '#ef4444',
            emissive: '#ff2222',
            emissiveIntensity: 3.6,
            roughness: 0.15,
            metalness: 0.1
          })
        );
        flasherRightMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: '#22d3ee',
            emissive: '#22f3ff',
            emissiveIntensity: 3.6,
            roughness: 0.15,
            metalness: 0.1
          })
        );
        const barBase = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.52, 0.14, 0.34)), sharedDarkSteelMat));
        barBase.position.set(0, 1.44, 0.05);
        const fL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.62, 0.18, 0.36)), flasherLeftMat);
        fL.position.set(-0.42, 1.50, 0.05);
        const fR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.62, 0.18, 0.36)), flasherRightMat);
        fR.position.set(0.42, 1.50, 0.05);
        const glGeo = trackGeo(new THREE.PlaneGeometry(1.6, 1.2));
        flasherGlowLeft = new THREE.Mesh(
          glGeo,
          trackMat(
            new THREE.MeshBasicMaterial({
              map: glowSpriteMap,
              color: new THREE.Color('#ef4444').multiplyScalar(1.8),
              transparent: true,
              opacity: 0.62,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              side: THREE.DoubleSide,
              toneMapped: false
            })
          )
        );
        flasherGlowLeft.position.set(-0.42, 1.66, 0.05);
        flasherGlowRight = new THREE.Mesh(
          glGeo,
          trackMat(
            new THREE.MeshBasicMaterial({
              map: glowSpriteMap,
              color: new THREE.Color('#22d3ee').multiplyScalar(1.8),
              transparent: true,
              opacity: 0.62,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              side: THREE.DoubleSide,
              toneMapped: false
            })
          )
        );
        flasherGlowRight.position.set(0.42, 1.66, 0.05);
        g.add(barBase, fL, fR, flasherGlowLeft, flasherGlowRight);
      } else {
        // Cartel roof gun bar + amber HDR beacon
        const gunMount = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.22, 0.22, 0.44)), sharedDarkSteelMat));
        gunMount.position.set(0, 1.48, -0.25);
        const barrelGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 1.25, 6)).rotateX(Math.PI * 0.5);
        const bL = setMeshShadow(new THREE.Mesh(barrelGeo, sharedChromeMat));
        bL.position.set(-0.26, 1.56, 0.32);
        const bR = setMeshShadow(new THREE.Mesh(barrelGeo, sharedChromeMat));
        bR.position.set(0.26, 1.56, 0.32);
        flasherLeftMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: '#f59e0b',
            emissive: '#fbbf24',
            emissiveIntensity: 3.6,
            roughness: 0.15,
            metalness: 0.1
          })
        );
        const amberBeacon = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.16, 0.28)), flasherLeftMat);
        amberBeacon.position.set(0, 1.64, -0.25);
        g.add(gunMount, bL, bR, amberBeacon);
      }

      // 4 Spinning Wheels
      const wxOffsets: ReadonlyArray<Readonly<[number, number]>> = [
        [-1.12, 1.48],
        [1.12, 1.48],
        [-1.12, -1.48],
        [1.12, -1.48]
      ];
      for (let wi = 0; wi < 4; wi++) {
        const wg = new THREE.Group();
        wg.position.set(wxOffsets[wi][0], wheelRadius, wxOffsets[wi][1]);
        const t = setMeshShadow(new THREE.Mesh(escortTireGeo, sharedRubberMat));
        const r = setMeshShadow(new THREE.Mesh(escortRimGeo, sharedRimMat));
        wg.add(t, r);
        g.add(wg);
        wheels.push(wg);
      }
    }

    convoyEntries.push({
      group: g,
      shadow,
      shadowMat,
      shadowBaseOpacity,
      role: v.role,
      wheels,
      wheelRadius,
      wheelAngle: 0,
      vatCoreMat,
      deckRailMat,
      flasherLeftMat,
      flasherRightMat,
      flasherGlowLeft,
      flasherGlowRight,
      plates,
      plateMats,
      plateRotX: new Float32Array(MAX_ARMOR_PLATES_TRACKED),
      plateRotY: new Float32Array(MAX_ARMOR_PLATES_TRACKED),
      plateRotZ: new Float32Array(MAX_ARMOR_PLATES_TRACKED),
      plateInitialized: new Uint8Array(MAX_ARMOR_PLATES_TRACKED)
    });
  }

  // =========================================================================
  // 3. VANE (ARTICULATED MONSTER HUNTER)
  // =========================================================================
  const vaneGroup = addRoot(new THREE.Group());
  const vaneShadowParts = makeContactShadow(1.55, 1.55, 0.65);
  const vaneShadow = vaneShadowParts.mesh;
  const vaneShadowMat = vaneShadowParts.mat;

  const vaneBodyPivot = new THREE.Group();
  vaneBodyPivot.position.set(0, 0.96, 0);
  vaneGroup.add(vaneBodyPivot);

  const vaneCoatMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#1b2434',
      map: organicMap,
      normalMap: organicNormalMap,
      roughnessMap: organicRoughnessMap,
      roughness: 0.76,
      metalness: 0.12,
      sheen: 0.85,
      sheenRoughness: 0.5,
      sheenColor: '#94a3b8',
      envMapIntensity: 1.15
    })
  );
  const vaneArmorMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#cbd5e1',
      map: metalMap,
      normalMap: metalNormalMap,
      roughnessMap: metalRoughnessMap,
      roughness: 0.28,
      metalness: 0.82,
      clearcoat: 0.5,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.5
    })
  );
  const vaneTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#3b495e',
      map: metalMap,
      normalMap: metalNormalMap,
      roughnessMap: metalRoughnessMap,
      roughness: 0.38,
      metalness: 0.72,
      envMapIntensity: 1.3
    })
  );

  // Torso & armored breastplate
  const torso = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.62, 0.32)), vaneArmorMat));
  torso.position.set(0, 0.24, 0);
  const collar = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 0.16, 8)), vaneCoatMat));
  collar.position.set(0, 0.56, -0.02);
  const belt = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.52, 0.12, 0.34)), sharedDarkSteelMat));
  belt.position.set(0, -0.06, 0);
  vaneBodyPivot.add(torso, collar, belt);

  // Flared trench cloak tails (rear + 2 angled side panels)
  const cloakPivot = new THREE.Group();
  cloakPivot.position.set(0, 0.48, -0.16);
  const cloakBack = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.64, 0.96, 0.08)), vaneCoatMat));
  cloakBack.position.set(0, -0.48, -0.08);
  const cloakHemL = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.88, 0.07)), vaneCoatMat));
  cloakHemL.position.set(-0.34, -0.45, -0.02);
  cloakHemL.rotation.y = 0.35;
  const cloakHemR = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.88, 0.07)), vaneCoatMat));
  cloakHemR.position.set(0.34, -0.45, -0.02);
  cloakHemR.rotation.y = -0.35;
  cloakPivot.add(cloakBack, cloakHemL, cloakHemR);
  vaneBodyPivot.add(cloakPivot);

  // Head / Helmet with glowing HDR visor slit
  const head = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.30, 0.32, 0.34)), vaneTrimMat));
  head.position.set(0, 0.78, 0.02);
  const hoodCrest = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.34, 0.10, 0.40)), vaneCoatMat));
  hoodCrest.position.set(0, 0.94, 0.0);
  const vaneVisorMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#7dd3fc',
      emissive: '#38f9ff',
      emissiveIntensity: 1.8,
      roughness: 0.12,
      metalness: 0.15
    })
  );
  const visor = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.26, 0.065, 0.06)), vaneVisorMat), false, true);
  visor.position.set(0, 0.79, 0.19);
  vaneBodyPivot.add(head, hoodCrest, visor);

  // Back toxicity vials (3 clearcoat glass canisters with HDR dynamic fluid)
  const vialRack = new THREE.Group();
  vialRack.position.set(0, 0.28, -0.22);
  const rackPlate = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.26, 0.08)), sharedDarkSteelMat));
  vialRack.add(rackPlate);
  const vialFluidMats: THREE.MeshStandardMaterial[] = [];
  const vialFluidMeshes: THREE.Mesh[] = [];
  const vialShellGeo = trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.32, 10));
  const vialFluidGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.28, 10));
  const vialShellMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#cbd5e1',
      roughness: 0.06,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      ior: 1.5,
      transparent: true,
      opacity: 0.38,
      envMapIntensity: 1.85,
      depthWrite: false
    })
  );
  for (let i = 0; i < 3; i++) {
    const vx = (i - 1) * 0.13;
    const shell = setMeshShadow(new THREE.Mesh(vialShellGeo, vialShellMat), false, true);
    shell.position.set(vx, 0.04, -0.06);
    shell.rotation.z = (i - 1) * 0.10;
    const fMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#0891b2',
        emissive: '#0891b2',
        emissiveIntensity: 2.3,
        roughness: 0.16,
        metalness: 0.1
      })
    );
    const fluid = setMeshShadow(new THREE.Mesh(vialFluidGeo, fMat));
    fluid.position.set(vx, 0.04, -0.06);
    fluid.rotation.z = (i - 1) * 0.10;
    vialRack.add(shell, fluid);
    vialFluidMats.push(fMat);
    vialFluidMeshes.push(fluid);
  }
  vaneBodyPivot.add(vialRack);

  // Articulated legs
  const legGeo = trackGeo(new THREE.BoxGeometry(0.18, 0.56, 0.20));
  const bootGeo = trackGeo(new THREE.BoxGeometry(0.20, 0.34, 0.28));
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.16, -0.10, 0);
  const lThigh = setMeshShadow(new THREE.Mesh(legGeo, vaneTrimMat));
  lThigh.position.set(0, -0.28, 0);
  const lBoot = setMeshShadow(new THREE.Mesh(bootGeo, sharedDarkSteelMat));
  lBoot.position.set(0, -0.70, 0.04);
  leftLegPivot.add(lThigh, lBoot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.16, -0.10, 0);
  const rThigh = setMeshShadow(new THREE.Mesh(legGeo, vaneTrimMat));
  rThigh.position.set(0, -0.28, 0);
  const rBoot = setMeshShadow(new THREE.Mesh(bootGeo, sharedDarkSteelMat));
  rBoot.position.set(0, -0.70, 0.04);
  rightLegPivot.add(rThigh, rBoot);
  vaneBodyPivot.add(leftLegPivot, rightLegPivot);

  // Articulated arms & tactical pauldrons
  const pauldronGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.18, 0.24));
  const armGeo = trackGeo(new THREE.BoxGeometry(0.15, 0.58, 0.16));
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.38, 0.44, 0);
  leftArmPivot.add(setMeshShadow(new THREE.Mesh(pauldronGeo, vaneArmorMat)));
  const lArm = setMeshShadow(new THREE.Mesh(armGeo, vaneCoatMat));
  lArm.position.set(0, -0.28, 0.04);
  leftArmPivot.add(lArm);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.38, 0.44, 0);
  rightArmPivot.add(setMeshShadow(new THREE.Mesh(pauldronGeo, vaneArmorMat)));
  const rArm = setMeshShadow(new THREE.Mesh(armGeo, vaneCoatMat));
  rArm.position.set(0, -0.28, 0.04);
  rightArmPivot.add(rArm);

  // Rune Rift-Blade mounted to right hand (normal-mapped core + HDR emissive edge)
  const bladeGroup = new THREE.Group();
  bladeGroup.position.set(0.02, -0.52, 0.12);
  const bladeHilt = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.08, 0.34)), sharedDarkSteelMat));
  const bladeGuard = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.08, 0.08)), sharedChromeMat));
  bladeGuard.position.set(0, 0, 0.18);
  const bladeSteelMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#e2e8f0',
      map: metalMap,
      normalMap: metalNormalMap,
      roughnessMap: metalRoughnessMap,
      emissive: '#334155',
      emissiveIntensity: 0.45,
      metalness: 0.90,
      roughness: 0.16,
      clearcoat: 0.65,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.65
    })
  );
  const bladeCoreMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      emissive: '#64748b',
      emissiveIntensity: 0.65,
      roughness: 0.16,
      metalness: 0.35
    })
  );
  const bladeBody = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.16, 1.56)), bladeSteelMat));
  bladeBody.position.set(0, 0, 0.96);
  const bladeEdge = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.025, 0.21, 1.48)), bladeCoreMat), false, true);
  bladeEdge.position.set(0, 0.02, 0.98);
  bladeGroup.add(bladeHilt, bladeGuard, bladeBody, bladeEdge);
  rightArmPivot.add(bladeGroup);
  vaneBodyPivot.add(leftArmPivot, rightArmPivot);

  // Crisp curved 3D slash arc mesh during LIGHT_1 / LIGHT_2 / HEAVY_3
  const slashGeo = trackGeo(new THREE.RingGeometry(0.95, 2.15, 20, 1, -1.15, 2.30));
  slashGeo.rotateX(-Math.PI * 0.5);
  slashGeo.rotateY(-Math.PI * 0.5);
  const slashMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#22d3ee').multiplyScalar(2.1),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const slashArc = new THREE.Mesh(slashGeo, slashMat);
  slashArc.position.set(0, 1.05, 0.18);
  slashArc.visible = false;
  vaneGroup.add(slashArc);

  // Kinetic Ward translucent wireframe sphere
  const wardMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: '#14b8a6',
      transparent: true,
      opacity: 0.30,
      wireframe: true,
      depthWrite: false
    })
  );
  const wardSphere = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(1.36, 1)), wardMat);
  wardSphere.position.set(0, 1.02, 0);
  wardSphere.visible = false;
  vaneGroup.add(wardSphere);

  // Bio-Sign expanding ring
  const signRingMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#22d3ee').multiplyScalar(1.9),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const signRingGeo = trackGeo(new THREE.RingGeometry(1.35, 2.05, 28));
  signRingGeo.rotateX(-Math.PI * 0.5);
  const signRing = addRoot(new THREE.Mesh(signRingGeo, signRingMat));
  signRing.visible = false;

  // Witch-Sight expanding sonar ring
  const witchRingMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#38f9ff').multiplyScalar(1.75),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const witchRingGeo = trackGeo(new THREE.RingGeometry(1.85, 2.35, 36));
  witchRingGeo.rotateX(-Math.PI * 0.5);
  const witchRing = addRoot(new THREE.Mesh(witchRingGeo, witchRingMat));
  witchRing.visible = false;

  // =========================================================================
  // 4. VOLTAIC KRAKEN-HOUND (APEX BEAST)
  // =========================================================================
  const beastGroup = addRoot(new THREE.Group());
  const beastShadowParts = makeContactShadow(5.2, 5.8, 0.72);
  const beastShadow = beastShadowParts.mesh;
  const beastShadowMat = beastShadowParts.mat;
  const beastBodyPivot = new THREE.Group();
  beastBodyPivot.position.set(0, 1.32, 0);
  beastGroup.add(beastBodyPivot);

  const chitinMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#1b2638',
      map: organicMap,
      normalMap: organicNormalMap,
      roughnessMap: organicRoughnessMap,
      emissive: '#083344',
      emissiveIntensity: 0.65,
      roughness: 0.34,
      metalness: 0.38,
      iridescence: 0.88,
      iridescenceIOR: 1.38,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.5
    })
  );
  const chitinAccentMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#293a52',
      map: organicMap,
      normalMap: organicNormalMap,
      roughnessMap: organicRoughnessMap,
      emissive: '#06b6d4',
      emissiveIntensity: 0.42,
      roughness: 0.30,
      metalness: 0.45,
      iridescence: 0.88,
      iridescenceIOR: 1.38,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.5
    })
  );
  const beastEyeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#22d3ee',
      emissive: '#22d3ee',
      emissiveIntensity: 3.2,
      roughness: 0.12,
      metalness: 0.1
    })
  );

  // Ribbed chitin carapace & hunched forequarters
  const thorax = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(1.18, 0)), chitinMat));
  thorax.scale.set(1.22, 0.92, 1.15);
  thorax.position.set(0, 0.22, 0.62);
  const abdomen = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.95, 0)), chitinMat));
  abdomen.scale.set(1.02, 0.72, 1.48);
  abdomen.position.set(0, -0.05, -0.78);
  beastBodyPivot.add(thorax, abdomen);

  // Ribbed armor plates along dorsal spine
  const spinePlateGeo = trackGeo(new THREE.BoxGeometry(1.58, 0.32, 0.46));
  for (let i = 0; i < 4; i++) {
    const segScale = 1.05 - i * 0.14;
    const rib = setMeshShadow(new THREE.Mesh(spinePlateGeo, chitinAccentMat));
    rib.scale.set(segScale, segScale, 1);
    rib.position.set(0, 0.80 - i * 0.16, 0.88 - i * 0.64);
    rib.rotation.x = -0.18;
    beastBodyPivot.add(rib);

    const fin = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.16, 0.85, 5)), chitinAccentMat));
    fin.position.set(0, 1.16 - i * 0.16, 0.78 - i * 0.64);
    fin.rotation.x = -0.62;
    beastBodyPivot.add(fin);
  }

  // Beast head, mandibles, eyes
  const beastHeadGroup = new THREE.Group();
  beastHeadGroup.position.set(0, 0.14, 1.88);
  const skull = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.82, 1.52, 6)), chitinMat));
  skull.rotation.x = Math.PI * 0.5;
  skull.scale.set(1.08, 1.0, 0.78);
  beastHeadGroup.add(skull);
  for (let s = -1; s <= 1; s += 2) {
    const tusk = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.12, 0.78, 5)), boneMat));
    tusk.position.set(s * 0.44, -0.18, 0.56);
    tusk.rotation.set(Math.PI * 0.46, 0, -s * 0.25);
    beastHeadGroup.add(tusk);
    const eyeA = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.10, 8, 8)), beastEyeMat), false, true);
    eyeA.position.set(s * 0.34, 0.22, 0.32);
    const eyeB = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.065, 6, 6)), beastEyeMat), false, true);
    eyeB.position.set(s * 0.48, 0.12, 0.10);
    beastHeadGroup.add(eyeA, eyeB);
  }
  beastBodyPivot.add(beastHeadGroup);

  // Pulsing dorsal Voltaic Acid Gland (hidden when glandSevered === true)
  const glandGroup = new THREE.Group();
  glandGroup.position.set(0, 0.96, 0.22);
  const glandMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#22d3ee',
      normalMap: organicNormalMap,
      roughnessMap: organicRoughnessMap,
      emissive: '#06b6d4',
      emissiveIntensity: 3.0,
      roughness: 0.18,
      metalness: 0.12,
      envMapIntensity: 1.2
    })
  );
  const glandCore = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.62, 12, 12)), glandMat));
  glandCore.scale.set(1.08, 0.85, 1.25);
  const glandLobeL = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.36, 10, 10)), glandMat));
  glandLobeL.position.set(-0.48, -0.05, 0.06);
  const glandLobeR = setMeshShadow(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.36, 10, 10)), glandMat));
  glandLobeR.position.set(0.48, -0.05, 0.06);
  const glandGlow = makeCrossGlow(2.5, '#38f9ff', 0.60);
  glandGroup.add(glandCore, glandLobeL, glandLobeR, glandGlow);
  beastBodyPivot.add(glandGroup);

  // 4 Articulated Clawed Legs
  const beastLegs: BeastLegRig[] = [];
  const legConfig: ReadonlyArray<Readonly<[number, number, boolean]>> = [
    [-1.12, 0.88, true],
    [1.12, 0.88, true],
    [-1.02, -0.96, false],
    [1.02, -0.96, false]
  ];
  const upperLegGeo = trackGeo(new THREE.BoxGeometry(0.38, 1.15, 0.42));
  const lowerLegGeo = trackGeo(new THREE.BoxGeometry(0.28, 1.28, 0.30));
  const clawGeo = trackGeo(new THREE.ConeGeometry(0.085, 0.52, 5));
  clawGeo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < 4; i++) {
    const cfg = legConfig[i];
    const side = cfg[0] < 0 ? -1 : 1;
    const isFront = cfg[2];
    const hip = new THREE.Group();
    hip.position.set(cfg[0], -0.02, cfg[1]);
    const upper = setMeshShadow(new THREE.Mesh(upperLegGeo, chitinAccentMat));
    upper.position.set(side * 0.28, -0.35, 0.10);
    upper.rotation.z = side * 0.52;
    const knee = new THREE.Group();
    knee.position.set(side * 0.56, -0.68, 0.18);
    const lower = setMeshShadow(new THREE.Mesh(lowerLegGeo, chitinMat));
    lower.position.set(side * 0.08, -0.56, 0.12);
    lower.rotation.z = -side * 0.14;
    for (let c = -1; c <= 1; c++) {
      const claw = setMeshShadow(new THREE.Mesh(clawGeo, boneMat));
      claw.position.set(side * 0.10 + c * 0.12, -1.16, 0.36);
      claw.rotation.x = 0.28;
      knee.add(claw);
    }
    knee.add(lower);
    hip.add(upper, knee);
    beastBodyPivot.add(hip);
    beastLegs.push({ hip, knee, side, isFront });
  }

  // 4 Writhing Tentacle Whips (4 segments each)
  const tentacles: TentacleRig[] = [];
  const tentacleRoots: ReadonlyArray<Readonly<[number, number, number, number]>> = [
    [-0.92, 0.38, -0.25, -0.95],
    [0.92, 0.38, -0.25, 0.95],
    [-0.58, 0.15, -1.62, -2.55],
    [0.58, 0.15, -1.62, 2.55]
  ];
  const segBaseGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.19, 0.85, 7));
  segBaseGeo.rotateX(Math.PI * 0.5);
  segBaseGeo.translate(0, 0, 0.42);
  for (let t = 0; t < 4; t++) {
    const tr = tentacleRoots[t];
    const segs: THREE.Group[] = [];
    let parent: THREE.Object3D = beastBodyPivot;
    for (let s = 0; s < 4; s++) {
      const sg = new THREE.Group();
      if (s === 0) {
        sg.position.set(tr[0], tr[1], tr[2]);
        sg.rotation.y = tr[3];
      } else {
        sg.position.set(0, 0, 0.78);
      }
      const scale = 1 - s * 0.18;
      const m = setMeshShadow(new THREE.Mesh(segBaseGeo, s === 3 ? glandMat : chitinAccentMat));
      m.scale.set(scale, scale, 1);
      sg.add(m);
      parent.add(sg);
      segs.push(sg);
      parent = sg;
    }
    tentacles.push({ segments: segs, baseYaw: tr[3], phaseOffset: t * 1.55 });
  }

  // Beast telegraph ring
  const telegraphRingMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ef4444').multiplyScalar(1.9),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    })
  );
  const telegraphGeo = trackGeo(new THREE.RingGeometry(2.35, 3.35, 32));
  telegraphGeo.rotateX(-Math.PI * 0.5);
  const telegraphRing = addRoot(new THREE.Mesh(telegraphGeo, telegraphRingMat));
  telegraphRing.visible = false;

  // Persistent animation state (zero allocations in update)
  let pulleyPhase = 0;
  let vaneStridePhase = 0;
  let lastTurretWorldPos = new THREE.Vector3(0, 1.8, 0);
  let hasInitialTurretPos = false;

  function update(w: WorldState, dt: number, elapsedSec: number): void {
    const safeDt = clampNum(dt, 0, 0.1);

    // -----------------------------------------------------------------------
    // 1. FURY-RIG
    // -----------------------------------------------------------------------
    const rig = w.rig;
    rigGroup.position.set(rig.pos.x, rig.pos.y, rig.pos.z);
    rigGroup.rotation.set(rig.pitch, rig.yaw, rig.roll, 'YXZ');

    const rigElev = Math.max(0, rig.pos.y - 0.52);
    const rigShadowFactor = 1 / (1 + rigElev * 0.45);
    const rigShadowSpread = 0.85 + 0.15 * rigShadowFactor;
    rigShadow.position.set(rig.pos.x, 0.03, rig.pos.z);
    rigShadow.rotation.y = rig.yaw;
    rigShadow.scale.set(rigShadowSpread, 1, rigShadowSpread);
    rigShadowMat.opacity = 0.72 * rigShadowFactor;

    const sinY = Math.sin(rig.yaw);
    const cosY = Math.cos(rig.yaw);
    rigLightPool.position.set(rig.pos.x + sinY * 8.4, 0.04, rig.pos.z + cosY * 8.4);
    rigLightPool.rotation.y = rig.yaw;
    headlampPointLight.intensity = 24 + w.weather.stormIntensity * 12;

    // V8 blower spinning belt/pulley scaled by speedMph
    pulleyPhase += (3.2 + Math.abs(rig.speedMph) * 0.55) * safeDt;
    blowerTopPulley.rotation.z = pulleyPhase;
    blowerLowerPulley.rotation.z = pulleyPhase * 1.25;

    // Brake light bar HDR intensification
    const braking = w.input.brake > 0.05 || w.input.handbrake;
    const brakePower = braking ? 1.0 : rig.drifting ? 0.55 : 0.0;
    brakeBarMat.emissive.copy(COL_BRAKE_DIM).lerp(COL_BRAKE_HOT, brakePower);
    brakeBarMat.emissiveIntensity = 0.65 + brakePower * 2.75;
    brakeGlowMat.opacity = 0.18 + brakePower * 0.64;
    const haloScale = 1.0 + brakePower * 0.45;
    brakeHaloL.scale.set(haloScale, haloScale, 1);
    brakeHaloR.scale.set(haloScale, haloScale, 1);

    // Articulated wheels grounded to road across ASPHALT / CORAL_DUNE lift
    for (let i = 0; i < 4; i++) {
      const ws = rig.wheels[i];
      const wp = rigWheels[i];
      const localWheelY = clampNum(0.44 - rig.currentRideHeightM + ws.compression * 0.16, -0.62, 0.20);
      wp.pivot.position.set(ws.localOffset.x, localWheelY, ws.localOffset.z);
      wp.pivot.rotation.y = i < 2 ? rig.steerAngleRad : 0;
      wp.spinGroup.rotation.x = ws.spinAngleRad;
      wp.caliperMat.emissive.copy(COL_CALIPER_IDLE).lerp(COL_CALIPER_HOT, brakePower);
      wp.caliperMat.emissiveIntensity = 0.7 + brakePower * 2.7;
    }

    // Nitro-Ichor exhaust flicker + local rear PointLight
    const nitroOn = rig.nitroActive;
    nitroGroupL.visible = nitroOn;
    nitroGroupR.visible = nitroOn;
    nitroGlowLight.visible = nitroOn;
    if (nitroOn) {
      const flick = 0.85 + Math.sin(elapsedSec * 52.0) * 0.24 + Math.cos(elapsedSec * 37.0) * 0.12;
      nitroGroupL.scale.set(1.0 + (flick - 1) * 0.3, 1.0 + (flick - 1) * 0.3, 1.15 * flick);
      nitroGroupR.scale.set(1.0 + (flick - 1) * 0.3, 1.0 + (flick - 1) * 0.3, 1.15 * flick);
      nitroGlowLight.intensity = 16 + flick * 6;
    } else {
      nitroGlowLight.intensity = 0;
    }

    // Kraken-Hound Apex Trophy mount
    trophyGroup.visible = rig.mountedTrophy === 'KRAKEN_HOUND_HEAD';
    if (trophyGroup.visible) {
      trophyGlowMat.color.copy(COL_ELECTRIC_CYAN).lerp(COL_TEAL, 0.35 + 0.35 * Math.sin(elapsedSec * 4.5));
      trophyGlowMat.emissive.copy(trophyGlowMat.color);
    }

    // Swiveling Roof Harpoon Turret tracking tipPos
    rigGroup.updateMatrixWorld(true);
    const hp = w.harpoon;
    loadedSpear.visible = hp.status === 'STOWED';
    if (hp.status === 'RETRACTING' || w.input.harpoonReelHeld) {
      winchDrum.rotation.x += safeDt * 18.0;
    }

    if (hp.status !== 'STOWED') {
      turretBasePivot.getWorldPosition(scratchVecA);
      scratchQuat.copy(rigGroup.quaternion).invert();
      scratchVecB.set(
        hp.tipPos.x - scratchVecA.x,
        hp.tipPos.y - scratchVecA.y,
        hp.tipPos.z - scratchVecA.z
      );
      scratchVecB.applyQuaternion(scratchQuat);
      const targetYaw = Math.atan2(scratchVecB.x, scratchVecB.z);
      const horizDist = Math.hypot(scratchVecB.x, scratchVecB.z);
      const targetPitch = clampNum(-Math.atan2(scratchVecB.y, Math.max(0.05, horizDist)), -0.95, 0.38);
      const lerpAlpha = clampNum(safeDt * 14.0, 0, 1);
      let yawDelta = targetYaw - turretBasePivot.rotation.y;
      while (yawDelta > Math.PI) yawDelta -= Math.PI * 2;
      while (yawDelta < -Math.PI) yawDelta += Math.PI * 2;
      turretBasePivot.rotation.y += yawDelta * lerpAlpha;
      turretGunPivot.rotation.x += (targetPitch - turretGunPivot.rotation.x) * lerpAlpha;
    } else {
      const lerpAlpha = clampNum(safeDt * 6.0, 0, 1);
      let stowDelta = -turretBasePivot.rotation.y;
      while (stowDelta > Math.PI) stowDelta -= Math.PI * 2;
      while (stowDelta < -Math.PI) stowDelta += Math.PI * 2;
      turretBasePivot.rotation.y += stowDelta * lerpAlpha;
      turretGunPivot.rotation.x += (-0.05 - turretGunPivot.rotation.x) * lerpAlpha;
    }

    // Overwatch muzzle flash
    muzzleFlash.visible = rig.overwatchFlashTimerSec > 0;
    if (muzzleFlash.visible) {
      const fs = 0.78 + Math.sin(elapsedSec * 70.0) * 0.32;
      muzzleFlash.scale.set(fs, fs, fs);
      muzzleFlash.rotation.z = elapsedSec * 14.0;
    }

    rigGroup.updateMatrixWorld(true);
    turretMuzzleAnchor.getWorldPosition(lastTurretWorldPos);
    hasInitialTurretPos = true;

    // -----------------------------------------------------------------------
    // 2. CONVOY VEHICLES
    // -----------------------------------------------------------------------
    let tankerRef: WorldState['convoy'][number] | null = null;
    for (let i = 0; i < w.convoy.length && i < convoyEntries.length; i++) {
      const v = w.convoy[i];
      const entry = convoyEntries[i];
      if (v.role === 'ICHOR_TANKER') {
        tankerRef = v;
      }

      const hidden = v.disabled && v.role === 'HEAT_INTERCEPTOR';
      entry.group.visible = !hidden;
      entry.shadow.visible = !hidden;
      if (hidden) continue;

      entry.group.position.set(v.pos.x, v.pos.y, v.pos.z);
      entry.group.rotation.y = v.yaw;

      const vElev = Math.max(0, v.pos.y);
      const vShadowFactor = 1 / (1 + vElev * 0.42);
      const vShadowSpread = 0.85 + 0.15 * vShadowFactor;
      entry.shadow.position.set(v.pos.x, 0.03, v.pos.z);
      entry.shadow.rotation.y = v.yaw;
      entry.shadow.scale.set(vShadowSpread, 1, vShadowSpread);
      entry.shadowMat.opacity = entry.shadowBaseOpacity * vShadowFactor;

      // Spin all wheels according to vehicle speed
      entry.wheelAngle += (v.speedMps / entry.wheelRadius) * safeDt;
      if (entry.wheelAngle > Math.PI * 2 || entry.wheelAngle < -Math.PI * 2) {
        entry.wheelAngle %= Math.PI * 2;
      }
      for (let wi = 0; wi < entry.wheels.length; wi++) {
        entry.wheels[wi].rotation.x = entry.wheelAngle;
      }

      if (entry.role === 'ICHOR_TANKER') {
        if (entry.vatCoreMat) {
          entry.vatCoreMat.emissiveIntensity = 2.3 + 0.45 * Math.sin(elapsedSec * 4.0);
        }
        if (entry.deckRailMat) {
          if (v.hijacked) {
            entry.deckRailMat.color.copy(COL_TEAL).lerp(COL_ELECTRIC_CYAN, 0.5 + 0.5 * Math.sin(elapsedSec * 6.0));
          } else {
            entry.deckRailMat.color.copy(COL_CYAN);
          }
          entry.deckRailMat.emissive.copy(entry.deckRailMat.color);
        }

        // Physical Armor Plates with full 3-axis tumbling when detached
        for (let p = 0; p < v.plates.length && p < entry.plates.length; p++) {
          const plate = v.plates[p];
          const pm = entry.plates[p];
          const pMat = entry.plateMats[p];
          pm.position.set(plate.worldPos.x, plate.worldPos.y, plate.worldPos.z);

          const dmgRatio = clampNum(1 - plate.armorIntegrity, 0, 1);
          pMat.color.copy(COL_PLATE_BASE).lerp(COL_PLATE_DAMAGED, dmgRatio);
          pMat.emissiveIntensity = 0.55 + dmgRatio * 1.4;

          if (plate.detached) {
            if (entry.plateInitialized[p] === 0) {
              entry.plateInitialized[p] = 1;
              entry.plateRotX[p] = 0;
              entry.plateRotY[p] = v.yaw;
              entry.plateRotZ[p] = 0;
            }
            const velSpeed = Math.hypot(plate.worldVel.x, plate.worldVel.y, plate.worldVel.z);
            const sign = p % 2 === 0 ? 1 : -1;
            if (plate.worldPos.y > 0.32 || velSpeed > 1.2) {
              const spinScale = clampNum(velSpeed * 0.22, 0.2, 6.8);
              entry.plateRotX[p] += sign * spinScale * 1.35 * safeDt;
              entry.plateRotY[p] += sign * spinScale * 0.92 * safeDt;
              entry.plateRotZ[p] += -sign * spinScale * 1.65 * safeDt;
            }
            pm.rotation.set(entry.plateRotX[p], entry.plateRotY[p], entry.plateRotZ[p], 'XYZ');
          } else {
            entry.plateInitialized[p] = 0;
            pm.rotation.set(0, v.yaw, 0, 'XYZ');
          }
        }
      } else if (entry.role === 'HEAT_INTERCEPTOR') {
        const flashPhase = Math.sin(elapsedSec * 20.0 + i * 2.1) > 0;
        if (entry.flasherLeftMat && entry.flasherRightMat) {
          entry.flasherLeftMat.color.copy(flashPhase ? COL_SIREN_RED_ON : COL_SIREN_RED_OFF);
          entry.flasherLeftMat.emissive.copy(flashPhase ? COL_SIREN_RED_ON : COL_SIREN_RED_OFF);
          entry.flasherLeftMat.emissiveIntensity = flashPhase ? 3.6 : 0.15;
          entry.flasherRightMat.color.copy(flashPhase ? COL_SIREN_CYAN_OFF : COL_SIREN_CYAN_ON);
          entry.flasherRightMat.emissive.copy(flashPhase ? COL_SIREN_CYAN_OFF : COL_SIREN_CYAN_ON);
          entry.flasherRightMat.emissiveIntensity = flashPhase ? 0.15 : 3.6;
        }
        if (entry.flasherGlowLeft && entry.flasherGlowRight) {
          entry.flasherGlowLeft.visible = flashPhase;
          entry.flasherGlowRight.visible = !flashPhase;
        }
      } else if (entry.flasherLeftMat) {
        const pulse = Math.sin(elapsedSec * 12.0 + i * 1.7) > 0;
        entry.flasherLeftMat.color.copy(pulse ? COL_BEACON_ON : COL_BEACON_OFF);
        entry.flasherLeftMat.emissive.copy(pulse ? COL_BEACON_ON : COL_BEACON_OFF);
        entry.flasherLeftMat.emissiveIntensity = pulse ? 3.6 : 0.2;
      }
    }

    // -----------------------------------------------------------------------
    // 3. VANE (STALKER)
    // -----------------------------------------------------------------------
    const st = w.stalker;
    const vaneVisible = st.posture !== 'IN_RIG';
    vaneGroup.visible = vaneVisible;
    vaneShadow.visible = vaneVisible;

    if (vaneVisible) {
      vaneGroup.position.set(st.pos.x, st.pos.y, st.pos.z);
      vaneGroup.rotation.y = st.yaw;

      const onTankerRoof = st.posture === 'BOARDED_ROOF' && tankerRef !== null;
      const vaneGroundY = onTankerRoof && tankerRef ? tankerRef.pos.y + tankerRef.deckHeightM + 0.03 : 0.03;
      vaneShadow.position.set(st.pos.x, vaneGroundY, st.pos.z);

      // Compute relative horizontal speed (subtract tanker velocity when fighting on roof)
      const relVx = onTankerRoof && tankerRef ? st.vel.x - tankerRef.vel.x : st.vel.x;
      const relVz = onTankerRoof && tankerRef ? st.vel.z - tankerRef.vel.z : st.vel.z;
      const horizSpeed = Math.hypot(relVx, relVz);

      // Visor color (cyan in Witch-Sight, pulsing toxic lime-amber in Berserk)
      if (st.berserkActive) {
        const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * 14.0);
        vaneVisorMat.color.copy(COL_TOXIC_HIGH).lerp(COL_AMBER, pulse);
        vaneVisorMat.emissive.copy(vaneVisorMat.color);
        vaneVisorMat.emissiveIntensity = 2.8 + pulse * 1.0;
      } else if (st.witchSightActive) {
        vaneVisorMat.color.copy(COL_ELECTRIC_CYAN);
        vaneVisorMat.emissive.copy(COL_ELECTRIC_CYAN);
        vaneVisorMat.emissiveIntensity = 2.6;
      } else {
        vaneVisorMat.color.copy(COL_VISOR_IDLE);
        vaneVisorMat.emissive.copy(COL_CYAN);
        vaneVisorMat.emissiveIntensity = 1.65;
      }

      // Back toxicity vials live ramp: dark cyan (0%) -> toxic lime-amber (>=75%)
      const toxRatio = clampNum(st.toxicity / 100, 0, 1);
      const toxPulse = toxRatio >= 0.75 ? 0.5 + 0.5 * Math.sin(elapsedSec * 12.0) : 0;
      for (let i = 0; i < 3; i++) {
        const fill = clampNum(0.22 + toxRatio * 0.78, 0.22, 1.0);
        vialFluidMeshes[i].scale.y = fill;
        vialFluidMeshes[i].position.y = 0.04 - (1 - fill) * 0.14;
        if (toxRatio < 0.75) {
          scratchColorA.copy(COL_TOXIC_LOW).lerp(COL_TOXIC_MID, toxRatio / 0.75);
        } else {
          scratchColorA.copy(COL_TOXIC_HIGH).lerp(COL_AMBER, toxPulse);
        }
        vialFluidMats[i].color.copy(scratchColorA);
        vialFluidMats[i].emissive.copy(scratchColorA);
        vialFluidMats[i].emissiveIntensity = 1.9 + toxRatio * 0.7 + toxPulse * 0.8;
      }

      // Rune Rift-Blade oil tint & HDR emissive edge
      if (st.activeBladeOil === 'THERMITE_OIL') {
        bladeCoreMat.color.copy(COL_ORANGE);
        bladeCoreMat.emissive.copy(COL_ORANGE);
        bladeCoreMat.emissiveIntensity = 2.6;
        bladeSteelMat.emissive.copy(COL_AMBER);
        bladeSteelMat.emissiveIntensity = 1.35;
      } else if (st.activeBladeOil === 'VOLTAIC_BANE_OIL') {
        bladeCoreMat.color.copy(COL_ELECTRIC_CYAN);
        bladeCoreMat.emissive.copy(COL_ELECTRIC_CYAN);
        bladeCoreMat.emissiveIntensity = 2.6;
        bladeSteelMat.emissive.copy(COL_CYAN);
        bladeSteelMat.emissiveIntensity = 1.45;
      } else {
        bladeCoreMat.color.copy(COL_SILVER);
        bladeCoreMat.emissive.copy(COL_BLADE_IDLE_EMISSIVE);
        bladeCoreMat.emissiveIntensity = 0.55;
        bladeSteelMat.emissive.copy(COL_BLADE_IDLE_EMISSIVE);
        bladeSteelMat.emissiveIntensity = 0.35;
      }

      // Stride, cloak sway, dodge-roll somersault & attack poses
      const moveRatio = clampNum(horizSpeed / 9.0, 0, 1.4);
      vaneStridePhase += (2.5 + horizSpeed * 1.45) * safeDt;
      const swing = Math.sin(vaneStridePhase) * 0.72 * clampNum(moveRatio, 0, 1);

      cloakPivot.rotation.x = 0.16 + moveRatio * 0.58 + Math.sin(elapsedSec * 5.2) * 0.08;

      const u = clampNum(st.actionElapsedMs / Math.max(1, st.actionDurationMs), 0, 1);
      if (st.action === 'DODGE_ROLL') {
        vaneBodyPivot.rotation.x = u * Math.PI * 2.0;
        vaneBodyPivot.position.y = 0.86 + Math.sin(u * Math.PI) * 0.28;
        leftLegPivot.rotation.x = -0.65;
        rightLegPivot.rotation.x = -0.65;
        leftArmPivot.rotation.x = -0.85;
        rightArmPivot.rotation.x = -0.85;
        slashArc.visible = false;
      } else {
        vaneBodyPivot.rotation.x = st.action === 'STAGGERED' ? -0.32 : moveRatio * 0.10;
        vaneBodyPivot.position.y = 0.96 + Math.abs(Math.sin(vaneStridePhase)) * 0.045 * clampNum(moveRatio, 0, 1);
        leftLegPivot.rotation.x = swing;
        rightLegPivot.rotation.x = -swing;

        if (st.action === 'LIGHT_1' || st.action === 'LIGHT_2' || st.action === 'HEAVY_3') {
          const isBackhand = st.action === 'LIGHT_2';
          const isHeavy = st.action === 'HEAVY_3';
          leftArmPivot.rotation.set(-0.45, 0, 0.2);
          if (isHeavy) {
            rightArmPivot.rotation.set(-2.2 + u * 3.1, 0, -0.2);
            slashArc.rotation.set(0.25, 0, Math.PI * 0.42);
            slashArc.scale.set(1.22, 1.0, 1.22);
          } else if (isBackhand) {
            rightArmPivot.rotation.set(-0.95, 1.15 - u * 2.35, -0.35);
            slashArc.rotation.set(-0.22, 0.3 - u * 1.4, -0.24);
            slashArc.scale.set(1.0, 1.0, 1.0);
          } else {
            rightArmPivot.rotation.set(-0.95, -1.25 + u * 2.55, 0.25);
            slashArc.rotation.set(0.18, -0.4 + u * 1.4, 0.22);
            slashArc.scale.set(1.0, 1.0, 1.0);
          }
          slashArc.visible = u > 0.08 && u < 0.88;
          slashMat.color
            .copy(
              st.activeBladeOil === 'THERMITE_OIL'
                ? COL_ORANGE
                : st.activeBladeOil === 'VOLTAIC_BANE_OIL'
                  ? COL_ELECTRIC_CYAN
                  : isHeavy
                    ? COL_AMBER
                    : COL_CYAN
            )
            .multiplyScalar(2.1);
          slashMat.opacity = Math.sin(clampNum((u - 0.08) / 0.80, 0, 1) * Math.PI) * 0.88;
        } else if (st.action === 'PARRY_STANCE') {
          leftArmPivot.rotation.set(-1.15, 0.4, 0.35);
          rightArmPivot.rotation.set(-1.25, -0.55, -0.4);
          slashArc.visible = false;
        } else if (st.action === 'CAST_SIGN') {
          leftArmPivot.rotation.set(-1.45, 0.1, 0);
          rightArmPivot.rotation.set(0.35, 0, 0.2);
          slashArc.visible = false;
        } else {
          leftArmPivot.rotation.set(-swing * 0.8, 0, 0);
          rightArmPivot.rotation.set(swing * 0.65 - 0.22, 0.12, 0.12);
          slashArc.visible = false;
        }
      }

      // Height-modulated contact shadow (responds to vault height, roof height, and roll jump)
      const vaneElev =
        Math.max(0, st.pos.y - (vaneGroundY - 0.03)) +
        Math.max(0, vaneBodyPivot.position.y - 0.96);
      const vaneShadowFactor = 1 / (1 + vaneElev * 0.45);
      const vaneShadowSpread = 0.78 + 0.22 * vaneShadowFactor;
      vaneShadow.scale.set(vaneShadowSpread, 1, vaneShadowSpread);
      vaneShadowMat.opacity = 0.65 * vaneShadowFactor;

      // Kinetic Ward wireframe sphere
      wardSphere.visible = st.kineticWardCharges > 0;
      if (wardSphere.visible) {
        wardSphere.rotation.y = elapsedSec * 1.4;
        wardSphere.rotation.x = Math.sin(elapsedSec * 0.9) * 0.28;
        wardMat.opacity = 0.24 + 0.12 * Math.sin(elapsedSec * 5.0);
      }
    } else {
      slashArc.visible = false;
      wardSphere.visible = false;
    }

    // Expanding Bio-Sign Ring tinted per sign
    if (st.lastCastSignTimerSec > 0 && st.lastCastSign !== 'NONE') {
      signRing.visible = true;
      const progress = clampNum(1 - st.lastCastSignTimerSec / 0.8, 0, 1);
      const sc = 0.9 + progress * 4.8;
      signRing.position.set(st.pos.x, st.pos.y + 0.16, st.pos.z);
      signRing.scale.set(sc, 1, sc);
      signRingMat.opacity = (1 - progress) * 0.92;
      if (st.lastCastSign === 'SLAG_FLARE') {
        signRingMat.color.copy(COL_AMBER).multiplyScalar(1.9);
      } else if (st.lastCastSign === 'SIREN_HEX') {
        signRingMat.color.copy(COL_CRIMSON).multiplyScalar(1.9);
      } else if (st.lastCastSign === 'KINETIC_WARD') {
        signRingMat.color.copy(COL_TEAL).multiplyScalar(1.9);
      } else {
        signRingMat.color.copy(COL_CYAN).multiplyScalar(1.9);
      }
    } else {
      signRing.visible = false;
    }

    // Expanding Witch-Sight sonar ring
    witchRing.visible = st.witchSightActive;
    if (st.witchSightActive) {
      const cycle = (st.witchSightPulseTimer * 1.35) % 1;
      const sc = 0.9 + cycle * 9.5;
      witchRing.position.set(st.pos.x, st.pos.y + 0.14, st.pos.z);
      witchRing.scale.set(sc, 1, sc);
      witchRingMat.opacity = (1 - cycle) * 0.62;
    }

    // -----------------------------------------------------------------------
    // 4. VOLTAIC KRAKEN-HOUND
    // -----------------------------------------------------------------------
    const b = w.beast;
    const beastVisible = b.state !== 'DORMANT_SPOOR';
    beastGroup.visible = beastVisible;
    beastShadow.visible = beastVisible;

    if (beastVisible) {
      beastGroup.position.set(b.pos.x, b.pos.y, b.pos.z);
      beastGroup.rotation.y = b.yaw;

      const beastGroundY = b.onTankerRoof && tankerRef ? tankerRef.pos.y + tankerRef.deckHeightM + 0.03 : 0.03;
      beastShadow.position.set(b.pos.x, beastGroundY, b.pos.z);
      beastShadow.rotation.y = b.yaw;

      // Dorsal Voltaic Acid Gland (hidden once severed)
      glandGroup.visible = !b.glandSevered;
      const isArcTele = b.state === 'TELEGRAPH_VOLTAIC_ARC' || b.state === 'STRIKE_VOLTAIC_ARC';
      const isSlamTele = b.state === 'TELEGRAPH_SLAM' || b.state === 'STRIKE_SLAM';
      if (glandGroup.visible) {
        const gPulse = isArcTele
          ? 1.24 + 0.22 * Math.sin(elapsedSec * 24.0)
          : 1.0 + 0.10 * Math.sin(elapsedSec * 5.2);
        glandGroup.scale.set(gPulse, gPulse, gPulse);
        glandMat.emissiveIntensity =
          b.state === 'SLAIN_HARVESTABLE'
            ? 0.25
            : isArcTele
              ? 4.2
              : 2.75 + 0.5 * Math.sin(elapsedSec * 5.2);
        glandGlow.visible = b.state !== 'SLAIN_HARVESTABLE';
      }

      // Telegraph eye shift (HDR emissive)
      if (b.state === 'SLAIN_HARVESTABLE') {
        beastEyeMat.color.copy(COL_BEAST_EYE_DEAD);
        beastEyeMat.emissive.copy(COL_BEAST_EYE_DEAD);
        beastEyeMat.emissiveIntensity = 0.0;
      } else {
        const eyeCol = isSlamTele ? COL_BEAST_EYE_SLAM : COL_BEAST_EYE_IDLE;
        beastEyeMat.color.copy(eyeCol);
        beastEyeMat.emissive.copy(eyeCol);
        beastEyeMat.emissiveIntensity = isSlamTele ? 3.8 : 3.0;
      }

      // Pose by AI phase
      let targetPitch = 0;
      let targetRoll = 0;
      let targetBodyY = 1.32 + Math.sin(elapsedSec * 3.8) * 0.08;
      let tentacleFreq = 3.8;
      let tentacleAmp = 0.28;

      if (b.state === 'SLAIN_HARVESTABLE') {
        targetBodyY = 0.46;
        targetRoll = Math.PI * 0.44;
        targetPitch = 0.14;
        tentacleFreq = 0;
        tentacleAmp = 0;
        chitinMat.emissiveIntensity = 0.12;
        chitinAccentMat.emissiveIntensity = 0.08;
      } else if (b.state === 'TELEGRAPH_SLAM') {
        targetBodyY = 1.98 + Math.sin(elapsedSec * 14.0) * 0.10;
        targetPitch = -0.58;
        tentacleFreq = 9.0;
        tentacleAmp = 0.44;
        chitinMat.emissiveIntensity = 0.85;
        chitinAccentMat.emissiveIntensity = 0.72;
      } else if (b.state === 'STRIKE_SLAM') {
        targetBodyY = 0.96;
        targetPitch = 0.36;
        tentacleFreq = 11.0;
        tentacleAmp = 0.42;
      } else if (b.state === 'TELEGRAPH_VOLTAIC_ARC') {
        targetBodyY = 1.12 + Math.sin(elapsedSec * 24.0) * 0.06;
        targetPitch = 0.18;
        tentacleFreq = 14.0;
        tentacleAmp = 0.56;
        chitinMat.emissiveIntensity = 1.25;
        chitinAccentMat.emissiveIntensity = 1.1;
      } else if (b.state === 'STRIKE_VOLTAIC_ARC') {
        targetBodyY = 1.35;
        targetPitch = -0.18;
        tentacleFreq = 16.0;
        tentacleAmp = 0.52;
      } else if (b.state === 'STAGGERED' || b.state === 'HARPOON_ANCHORED') {
        targetRoll = Math.sin(elapsedSec * 14.0) * 0.16;
        targetPitch = -0.14;
        chitinMat.emissiveIntensity = 0.55;
        chitinAccentMat.emissiveIntensity = 0.42;
      } else {
        chitinMat.emissiveIntensity = 0.62;
        chitinAccentMat.emissiveIntensity = 0.42;
      }

      const bLerp = clampNum(safeDt * 11.0, 0, 1);
      beastBodyPivot.position.y += (targetBodyY - beastBodyPivot.position.y) * bLerp;
      beastBodyPivot.rotation.x += (targetPitch - beastBodyPivot.rotation.x) * bLerp;
      beastBodyPivot.rotation.z += (targetRoll - beastBodyPivot.rotation.z) * bLerp;

      // Height-modulated Beast contact shadow
      const beastElev =
        Math.max(0, b.pos.y - (beastGroundY - 0.03)) +
        Math.max(0, beastBodyPivot.position.y - 1.32) * 0.5;
      const beastShadowFactor = 1 / (1 + beastElev * 0.38);
      const beastShadowSpread = 0.84 + 0.16 * beastShadowFactor;
      beastShadow.scale.set(beastShadowSpread, 1, beastShadowSpread);
      beastShadowMat.opacity = 0.72 * beastShadowFactor;

      // 4 Articulated clawed legs
      const skitterSpeed = b.state === 'SLAIN_HARVESTABLE' ? 0 : isSlamTele ? 12.0 : 7.5;
      for (let li = 0; li < 4; li++) {
        const leg = beastLegs[li];
        const phase = elapsedSec * skitterSpeed + li * 1.57;
        if (b.state === 'TELEGRAPH_SLAM' && leg.isFront) {
          leg.hip.rotation.x = -0.92 + Math.sin(elapsedSec * 18.0 + li) * 0.12;
          leg.knee.rotation.x = -0.35;
        } else if (b.state === 'STRIKE_SLAM' && leg.isFront) {
          leg.hip.rotation.x = 0.55;
          leg.knee.rotation.x = 0.18;
        } else if (b.state === 'SLAIN_HARVESTABLE') {
          leg.hip.rotation.x = 0.25 * leg.side;
          leg.knee.rotation.x = 0.45;
        } else {
          leg.hip.rotation.x = Math.sin(phase) * 0.34;
          leg.knee.rotation.x = Math.max(0, -Math.sin(phase)) * 0.28;
        }
      }

      // 4 Writhing Tentacle Whips driven by sin(elapsedSec * freq + i)
      for (let ti = 0; ti < tentacles.length; ti++) {
        const tRig = tentacles[ti];
        for (let si = 0; si < tRig.segments.length; si++) {
          const seg = tRig.segments[si];
          if (tentacleAmp <= 0.001) {
            seg.rotation.x = -0.18;
            seg.rotation.y = si === 0 ? tRig.baseYaw : 0.12;
          } else {
            const p = elapsedSec * tentacleFreq + tRig.phaseOffset + si * 0.72;
            const waveScale = 0.65 + si * 0.28;
            seg.rotation.y = (si === 0 ? tRig.baseYaw : 0) + Math.sin(p) * tentacleAmp * waveScale;
            seg.rotation.x = Math.cos(p * 0.85) * tentacleAmp * 0.75 * waveScale;
          }
        }
      }

      // Ground/deck telegraph pulse ring
      telegraphRing.visible = b.telegraphKind !== 'NONE';
      if (telegraphRing.visible) {
        const pulse = 0.92 + 0.24 * Math.sin(elapsedSec * 16.0);
        telegraphRing.position.set(b.pos.x, beastGroundY + 0.06, b.pos.z);
        telegraphRing.scale.set(pulse, 1, pulse);
        telegraphRingMat.color
          .copy(b.telegraphKind === 'VOLTAIC_ARC' ? COL_ELECTRIC_CYAN : COL_CRIMSON)
          .multiplyScalar(1.9);
        telegraphRingMat.opacity = 0.58 + 0.28 * Math.abs(Math.sin(elapsedSec * 14.0));
      }
    } else {
      telegraphRing.visible = false;
    }
  }

  function getHarpoonTurretWorldPos(out: THREE.Vector3): THREE.Vector3 {
    if (!hasInitialTurretPos) {
      turretMuzzleAnchor.getWorldPosition(out);
      return out;
    }
    return out.copy(lastTurretWorldPos);
  }

  function dispose(): void {
    for (let i = 0; i < ownedLights.length; i++) {
      ownedLights[i].dispose();
    }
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
    getHarpoonTurretWorldPos,
    dispose
  };
}
