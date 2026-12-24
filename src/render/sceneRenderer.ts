import * as THREE from 'three';
import {
  HIGHWAY_LOOP_LENGTH_M,
  HURRICANE_END_S,
  SEA_WALL_GATE_S,
  type SplineSample,
  type WorldState
} from '../../contracts';
import { sampleHighwaySpline } from '../convoy-beast';

export interface SceneRenderer {
  render: (world: WorldState, dt: number) => void;
  resize: (width: number, height: number) => void;
  isWebGL: () => boolean;
  dispose: () => void;
}

const RAIN_COUNT = 320;
const ROAD_SEGMENTS = 320;

const scratchSample: SplineSample = {
  s: 0,
  pos: { x: 0, y: 0, z: 0 },
  tangent: { x: 0, y: 0, z: 1 },
  right: { x: 1, y: 0, z: 0 },
  yaw: 0,
  roadHalfWidthM: 20
};

const scratchColorA = new THREE.Color();
const scratchColorB = new THREE.Color();
const VICE_SKY = new THREE.Color('#193048');
const STORM_SKY = new THREE.Color('#10202e');
const LIGHTNING_SKY = new THREE.Color('#b8f2ff');
const VICE_FOG = new THREE.Color('#1f3448');
const STORM_FOG = new THREE.Color('#122434');

function buildHighwayGeometry(): { roadGeo: THREE.BufferGeometry; curbGeo: THREE.BufferGeometry; dashGeo: THREE.BufferGeometry } {
  const roadVerts: number[] = [];
  const roadColors: number[] = [];
  const roadIndices: number[] = [];

  const curbVerts: number[] = [];
  const curbColors: number[] = [];
  const curbIndices: number[] = [];

  const dashVerts: number[] = [];
  const dashIndices: number[] = [];

  const asphaltColor = new THREE.Color('#1f2630');
  const saltRoadColor = new THREE.Color('#4a463d');
  const viceCurbColor = new THREE.Color('#f59e0b');
  const stormCurbColor = new THREE.Color('#22d3ee');

  for (let i = 0; i <= ROAD_SEGMENTS; i++) {
    const s = (i / ROAD_SEGMENTS) * HIGHWAY_LOOP_LENGTH_M;
    sampleHighwaySpline(s, scratchSample);
    const hw = scratchSample.roadHalfWidthM;
    const isSalt = s >= SEA_WALL_GATE_S && s < HURRICANE_END_S;
    const rCol = isSalt ? saltRoadColor : asphaltColor;
    const cCol = isSalt ? stormCurbColor : viceCurbColor;

    const lx = scratchSample.pos.x - scratchSample.right.x * hw;
    const lz = scratchSample.pos.z - scratchSample.right.z * hw;
    const rx = scratchSample.pos.x + scratchSample.right.x * hw;
    const rz = scratchSample.pos.z + scratchSample.right.z * hw;

    roadVerts.push(lx, 0, lz, rx, 0, rz);
    roadColors.push(rCol.r, rCol.g, rCol.b, rCol.r, rCol.g, rCol.b);

    // Raised curb ribbons
    const ch = 0.45;
    const cw = 1.2;
    curbVerts.push(
      lx - scratchSample.right.x * cw,
      ch,
      lz - scratchSample.right.z * cw,
      lx,
      ch,
      lz,
      rx,
      ch,
      rz,
      rx + scratchSample.right.x * cw,
      ch,
      rz + scratchSample.right.z * cw
    );
    for (let k = 0; k < 4; k++) {
      curbColors.push(cCol.r, cCol.g, cCol.b);
    }

    if (i < ROAD_SEGMENTS) {
      const base = i * 2;
      roadIndices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);

      const cb = i * 4;
      curbIndices.push(cb, cb + 4, cb + 1, cb + 1, cb + 4, cb + 5);
      curbIndices.push(cb + 2, cb + 6, cb + 3, cb + 3, cb + 6, cb + 7);

      if (i % 2 === 0) {
        const s0 = s;
        const s1 = s + (HIGHWAY_LOOP_LENGTH_M / ROAD_SEGMENTS) * 0.55;
        sampleHighwaySpline(s0, scratchSample);
        const dlx0 = scratchSample.pos.x - scratchSample.right.x * 0.35;
        const dlz0 = scratchSample.pos.z - scratchSample.right.z * 0.35;
        const drx0 = scratchSample.pos.x + scratchSample.right.x * 0.35;
        const drz0 = scratchSample.pos.z + scratchSample.right.z * 0.35;
        sampleHighwaySpline(s1, scratchSample);
        const dlx1 = scratchSample.pos.x - scratchSample.right.x * 0.35;
        const dlz1 = scratchSample.pos.z - scratchSample.right.z * 0.35;
        const drx1 = scratchSample.pos.x + scratchSample.right.x * 0.35;
        const drz1 = scratchSample.pos.z + scratchSample.right.z * 0.35;
        const db = dashVerts.length / 3;
        dashVerts.push(dlx0, 0.04, dlz0, drx0, 0.04, drz0, dlx1, 0.04, dlz1, drx1, 0.04, drz1);
        dashIndices.push(db, db + 2, db + 1, db + 1, db + 2, db + 3);
      }
    }
  }

  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadVerts, 3));
  roadGeo.setAttribute('color', new THREE.Float32BufferAttribute(roadColors, 3));
  roadGeo.setIndex(roadIndices);
  roadGeo.computeVertexNormals();

  const curbGeo = new THREE.BufferGeometry();
  curbGeo.setAttribute('position', new THREE.Float32BufferAttribute(curbVerts, 3));
  curbGeo.setAttribute('color', new THREE.Float32BufferAttribute(curbColors, 3));
  curbGeo.setIndex(curbIndices);
  curbGeo.computeVertexNormals();

  const dashGeo = new THREE.BufferGeometry();
  dashGeo.setAttribute('position', new THREE.Float32BufferAttribute(dashVerts, 3));
  dashGeo.setIndex(dashIndices);
  dashGeo.computeVertexNormals();

  return { roadGeo, curbGeo, dashGeo };
}

function createCanvas2DFallback(container: HTMLElement): SceneRenderer {
  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize(w: number, h: number): void {
    canvas.width = Math.max(320, w);
    canvas.height = Math.max(200, h);
  }
  resize(container.clientWidth || 1280, container.clientHeight || 720);

  function render(world: WorldState, _dt: number): void {
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const storm = world.weather.stormIntensity;
    ctx.fillStyle = storm > 0.5 ? '#0b1822' : '#132436';
    ctx.fillRect(0, 0, w, h);

    // Top-down tactical projection centered on camera target
    const cx = w * 0.5;
    const cy = h * 0.55;
    const scale = world.activeProtagonist === 'LUX' ? 4.2 : 9.5;
    const tx = world.camera.target.x;
    const tz = world.camera.target.z;

    const toX = (wx: number): number => cx + (wx - tx) * scale;
    const toY = (wz: number): number => cy - (wz - tz) * scale;

    // Draw highway ribbon nearby
    ctx.strokeStyle = storm > 0.5 ? '#4a463d' : '#1f2630';
    ctx.lineWidth = 40 * scale * 0.35;
    ctx.beginPath();
    for (let i = 0; i < 80; i++) {
      const s = (world.rig.splineS - 200 + i * 6 + HIGHWAY_LOOP_LENGTH_M) % HIGHWAY_LOOP_LENGTH_M;
      sampleHighwaySpline(s, scratchSample);
      if (i === 0) ctx.moveTo(toX(scratchSample.pos.x), toY(scratchSample.pos.z));
      else ctx.lineTo(toX(scratchSample.pos.x), toY(scratchSample.pos.z));
    }
    ctx.stroke();

    // Draw convoy vehicles
    for (let i = 0; i < world.convoy.length; i++) {
      const v = world.convoy[i];
      if (v.disabled && v.role === 'HEAT_INTERCEPTOR') continue;
      ctx.save();
      ctx.translate(toX(v.pos.x), toY(v.pos.z));
      ctx.rotate(-v.yaw);
      ctx.fillStyle = v.role === 'ICHOR_TANKER' ? '#0891b2' : v.role === 'HEAT_INTERCEPTOR' ? '#ef4444' : '#7f1d1d';
      const vw = v.role === 'ICHOR_TANKER' ? 6.2 * scale : 2.6 * scale;
      const vl = v.role === 'ICHOR_TANKER' ? 18.4 * scale : 5.2 * scale;
      ctx.fillRect(-vw * 0.5, -vl * 0.5, vw, vl);
      ctx.restore();
    }

    // Draw harpoon line
    if (world.harpoon.status !== 'STOWED') {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(toX(world.rig.pos.x), toY(world.rig.pos.z));
      ctx.lineTo(toX(world.harpoon.tipPos.x), toY(world.harpoon.tipPos.z));
      ctx.stroke();
    }

    // Draw Fury-Rig
    ctx.save();
    ctx.translate(toX(world.rig.pos.x), toY(world.rig.pos.z));
    ctx.rotate(-world.rig.yaw);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-1.6 * scale, -2.8 * scale, 3.2 * scale, 5.6 * scale);
    ctx.restore();

    // Draw beast
    if (world.beast.state !== 'SLAIN_HARVESTABLE') {
      ctx.fillStyle = world.beast.telegraphKind === 'VOLTAIC_ARC' ? '#22d3ee' : '#ef4444';
      ctx.beginPath();
      ctx.arc(toX(world.beast.pos.x), toY(world.beast.pos.z), 2.4 * scale, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw Vane
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(toX(world.stalker.pos.x), toY(world.stalker.pos.z), 1.1 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  return {
    render,
    resize,
    isWebGL: () => false,
    dispose: () => canvas.remove()
  };
}

export function createSceneRenderer(container: HTMLElement, world: WorldState): SceneRenderer {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('WebGL unavailable, activating Canvas2D tactical projection fallback:', err);
    return createCanvas2DFallback(container);
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth || 1280, container.clientHeight || 720);
  renderer.shadowMap.enabled = false; // Crisp 60-FPS locked greybox performance
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = VICE_SKY.clone();
  const fog = new THREE.FogExp2(VICE_FOG.getHex(), 0.0022);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(
    66,
    (container.clientWidth || 1280) / Math.max(1, container.clientHeight || 720),
    0.5,
    1800
  );

  // Lights
  const hemi = new THREE.HemisphereLight('#a8e1ff', '#3a3126', 1.55);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffd896', 2.2);
  sun.position.set(160, 240, 120);
  scene.add(sun);

  // Ground seabed / coastal plane
  const groundGeo = new THREE.PlaneGeometry(4200, 4200);
  groundGeo.rotateX(-Math.PI / 2);
  const groundMat = new THREE.MeshStandardMaterial({ color: '#18222a', roughness: 0.92, metalness: 0.05 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.y = -0.35;
  scene.add(ground);

  // Procedural Highway Ribbon
  const { roadGeo, curbGeo, dashGeo } = buildHighwayGeometry();
  const roadMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.12 });
  scene.add(new THREE.Mesh(roadGeo, roadMat));
  const curbMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  scene.add(new THREE.Mesh(curbGeo, curbMat));
  const dashMat = new THREE.MeshBasicMaterial({ color: '#cbd5e1' });
  scene.add(new THREE.Mesh(dashGeo, dashMat));

  // Monumental Sea-Wall Harpoon Gate at s = 1200
  const gateGroup = new THREE.Group();
  sampleHighwaySpline(SEA_WALL_GATE_S, scratchSample);
  gateGroup.position.set(scratchSample.pos.x, 0, scratchSample.pos.z);
  gateGroup.rotation.y = scratchSample.yaw;
  const gatePillarMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.7, metalness: 0.45 });
  const gateBeaconMat = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
  const leftTower = new THREE.Mesh(new THREE.BoxGeometry(8, 36, 12), gatePillarMat);
  leftTower.position.set(-25, 18, 0);
  const rightTower = new THREE.Mesh(new THREE.BoxGeometry(8, 36, 12), gatePillarMat);
  rightTower.position.set(25, 18, 0);
  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(58, 6.5, 10), gatePillarMat);
  archBeam.position.set(0, 32, 0);
  const gateSign = new THREE.Mesh(new THREE.BoxGeometry(30, 1.8, 10.6), gateBeaconMat);
  gateSign.position.set(0, 29, 0);
  gateGroup.add(leftTower, rightTower, archBeam, gateSign);
  scene.add(gateGroup);

  // Drop-zone neon arch at Isla Vice (s = 350)
  const dropGroup = new THREE.Group();
  sampleHighwaySpline(350, scratchSample);
  dropGroup.position.set(scratchSample.pos.x, 0, scratchSample.pos.z);
  dropGroup.rotation.y = scratchSample.yaw;
  const dropMat = new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.72 });
  const dropArch = new THREE.Mesh(new THREE.TorusGeometry(21, 0.8, 8, 28, Math.PI), dropMat);
  dropGroup.add(dropArch);
  scene.add(dropGroup);

  // Highway Sling-Pillars (16)
  const pillarMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.65, metalness: 0.35 });
  const pillarBandMat = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
  for (let i = 0; i < world.pillars.length; i++) {
    const p = world.pillars[i];
    const pMesh = new THREE.Mesh(new THREE.CylinderGeometry(p.radiusM * 0.85, p.radiusM, p.heightM, 10), pillarMat);
    pMesh.position.set(p.pos.x, p.heightM * 0.5, p.pos.z);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(p.radiusM + 0.12, p.radiusM + 0.12, 1.2, 10), pillarBandMat);
    band.position.set(p.pos.x, 4.5, p.pos.z);
    scene.add(pMesh, band);
  }

  // Instanced landmarks: Isla Vice skyline towers & mangroves + Salt Trench coral spires
  const dummy = new THREE.Object3D();
  const towerMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: '#243447', emissive: '#0e3c4a', emissiveIntensity: 0.55, roughness: 0.4 }),
    36
  );
  let tIdx = 0;
  for (let i = 0; i < 36; i++) {
    const s = (i / 36) * 1140 + 20;
    sampleHighwaySpline(s, scratchSample);
    const side = i % 2 === 0 ? -1 : 1;
    const dist = 46 + (i % 5) * 18;
    const h = 28 + ((i * 19) % 72);
    dummy.position.set(
      scratchSample.pos.x + scratchSample.right.x * side * dist,
      h * 0.5,
      scratchSample.pos.z + scratchSample.right.z * side * dist
    );
    dummy.scale.set(14 + (i % 4) * 5, h, 14 + ((i * 3) % 4) * 5);
    dummy.rotation.set(0, scratchSample.yaw, 0);
    dummy.updateMatrix();
    towerMesh.setMatrixAt(tIdx++, dummy.matrix);
  }
  scene.add(towerMesh);

  const spireMesh = new THREE.InstancedMesh(
    new THREE.ConeGeometry(1, 1, 6),
    new THREE.MeshStandardMaterial({ color: '#7a7265', roughness: 0.9 }),
    70
  );
  for (let i = 0; i < 70; i++) {
    const s = SEA_WALL_GATE_S + 80 + (i / 70) * 3000;
    sampleHighwaySpline(s, scratchSample);
    const side = i % 2 === 0 ? -1 : 1;
    const dist = 34 + (i % 6) * 20;
    const h = 14 + ((i * 23) % 52);
    dummy.position.set(
      scratchSample.pos.x + scratchSample.right.x * side * dist,
      h * 0.45,
      scratchSample.pos.z + scratchSample.right.z * side * dist
    );
    dummy.scale.set(8 + (i % 5) * 3, h, 8 + ((i * 7) % 5) * 3);
    dummy.rotation.set(0, i * 0.7, 0);
    dummy.updateMatrix();
    spireMesh.setMatrixAt(i, dummy.matrix);
  }
  scene.add(spireMesh);

  // Witness phone-flash beacons along Isla Vice
  const witnessCount = 24;
  const witnessMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.9, 1.8, 0.9),
    new THREE.MeshBasicMaterial({ color: '#22d3ee' }),
    witnessCount
  );
  for (let i = 0; i < witnessCount; i++) {
    const s = (i / witnessCount) * 1160;
    sampleHighwaySpline(s, scratchSample);
    const side = i % 2 === 0 ? -1 : 1;
    dummy.position.set(
      scratchSample.pos.x + scratchSample.right.x * side * 22.8,
      1.1,
      scratchSample.pos.z + scratchSample.right.z * side * 22.8
    );
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, scratchSample.yaw, 0);
    dummy.updateMatrix();
    witnessMesh.setMatrixAt(i, dummy.matrix);
  }
  scene.add(witnessMesh);

  // Spoor Clue Beacons (Act I Witch-Sight)
  const spoorBeacons: THREE.Mesh[] = [];
  for (let i = 0; i < world.spoorNodes.length; i++) {
    const node = world.spoorNodes[i];
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.9, 3.6, 8),
      new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.75 })
    );
    m.position.set(node.pos.x, 1.8, node.pos.z);
    scene.add(m);
    spoorBeacons.push(m);
  }

  // === FURY-RIG ===
  const rigGroup = new THREE.Group();
  const rigBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.9, 4.9),
    new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.55, roughness: 0.35 })
  );
  rigBody.position.y = 0.55;
  const rigTrim = new THREE.Mesh(
    new THREE.BoxGeometry(2.46, 0.14, 4.7),
    new THREE.MeshBasicMaterial({ color: '#f59e0b' })
  );
  rigTrim.position.y = 0.72;
  const rigCabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.68, 2.1),
    new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.5, roughness: 0.3 })
  );
  rigCabin.position.set(0, 1.25, -0.35);
  const rigBlower = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.45, 0.9),
    new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#78350f', emissiveIntensity: 0.6, metalness: 0.8, roughness: 0.25 })
  );
  rigBlower.position.set(0, 1.15, 1.35);
  const rigProw = new THREE.Mesh(
    new THREE.BoxGeometry(2.55, 0.65, 0.65),
    new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.75, roughness: 0.3 })
  );
  rigProw.position.set(0, 0.45, 2.65);

  const headlightMat = new THREE.MeshBasicMaterial({ color: '#fef08a', transparent: true, opacity: 0.22 });
  const hlLeft = new THREE.Mesh(new THREE.ConeGeometry(1.5, 12, 10, 1, true), headlightMat);
  hlLeft.rotation.x = Math.PI / 2;
  hlLeft.position.set(-0.75, 0.65, 8.8);
  const hlRight = hlLeft.clone();
  hlRight.position.x = 0.75;

  const nitroGlowMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
  const nitroLeft = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.8, 8), nitroGlowMat);
  nitroLeft.rotation.x = -Math.PI / 2;
  nitroLeft.position.set(-0.65, 0.45, -3.25);
  const nitroRight = nitroLeft.clone();
  nitroRight.position.x = 0.65;

  const trophyGroup = new THREE.Group();
  const trophySkull = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.65, 0),
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', emissive: '#0891b2', emissiveIntensity: 0.8 })
  );
  trophySkull.position.set(0, 0.95, 2.75);
  trophyGroup.add(trophySkull);
  trophyGroup.visible = false;

  const overwatchFlash = new THREE.Mesh(
    new THREE.SphereGeometry(0.65, 8, 8),
    new THREE.MeshBasicMaterial({ color: '#f59e0b' })
  );
  overwatchFlash.position.set(0, 1.95, -0.35);
  overwatchFlash.visible = false;

  const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.42, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.9 });
  const wheelMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const wm = new THREE.Mesh(wheelGeo, wheelMat);
    rigGroup.add(wm);
    wheelMeshes.push(wm);
  }
  rigGroup.add(rigBody, rigTrim, rigCabin, rigBlower, rigProw, hlLeft, hlRight, nitroLeft, nitroRight, trophyGroup, overwatchFlash);
  scene.add(rigGroup);

  // Harpoon Cable & Tip
  const harpoonPts = new Float32Array(6);
  const harpoonGeo = new THREE.BufferGeometry();
  harpoonGeo.setAttribute('position', new THREE.BufferAttribute(harpoonPts, 3));
  const harpoonLine = new THREE.Line(
    harpoonGeo,
    new THREE.LineBasicMaterial({ color: '#f59e0b', linewidth: 2 })
  );
  harpoonLine.frustumCulled = false;
  scene.add(harpoonLine);

  const harpoonTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 1.3, 6),
    new THREE.MeshBasicMaterial({ color: '#f59e0b' })
  );
  scene.add(harpoonTip);

  // === CONVOY VEHICLES ===
  const convoyGroups: THREE.Group[] = [];
  const plateMeshes: THREE.Mesh[][] = [];

  for (let i = 0; i < world.convoy.length; i++) {
    const v = world.convoy[i];
    const g = new THREE.Group();
    const pList: THREE.Mesh[] = [];

    if (v.role === 'ICHOR_TANKER') {
      const hull = new THREE.Mesh(
        new THREE.BoxGeometry(v.deckHalfWidthM * 2, 2.2, v.deckHalfLengthM * 2),
        new THREE.MeshStandardMaterial({ color: '#3b4959', metalness: 0.55, roughness: 0.35 })
      );
      hull.position.y = 1.6;
      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(v.deckHalfWidthM * 2.05, 0.3, v.deckHalfLengthM * 2.02),
        new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.65 })
      );
      deck.position.y = v.deckHeightM - 0.15;
      const railMat = new THREE.MeshBasicMaterial({ color: '#22d3ee' });
      const railLeft = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, v.deckHalfLengthM * 2.02), railMat);
      railLeft.position.set(-v.deckHalfWidthM, v.deckHeightM + 0.14, 0);
      const railRight = railLeft.clone();
      railRight.position.x = v.deckHalfWidthM;
      const vat = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 1.75, 9.5, 12),
        new THREE.MeshStandardMaterial({ color: '#06b6d4', emissive: '#06b6d4', emissiveIntensity: 0.9 })
      );
      vat.rotation.x = Math.PI / 2;
      vat.position.set(0, 2.35, -1.2);
      const cab = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 3.0, 4.2),
        new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.6, roughness: 0.35 })
      );
      cab.position.set(0, 2.0, v.deckHalfLengthM - 1.8);
      g.add(hull, deck, railLeft, railRight, vat, cab);

      for (let p = 0; p < v.plates.length; p++) {
        const pm = new THREE.Mesh(
          new THREE.BoxGeometry(p < 2 ? 0.45 : 3.8, 1.8, p < 2 ? 3.4 : 0.45),
          new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#78350f', emissiveIntensity: 0.5, metalness: 0.7 })
        );
        scene.add(pm);
        pList.push(pm);
      }
    } else {
      const col = v.role === 'HEAT_INTERCEPTOR' ? '#dc2626' : '#7f1d1d';
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 1.15, 4.7),
        new THREE.MeshStandardMaterial({ color: col, metalness: 0.55, roughness: 0.4 })
      );
      body.position.y = 0.85;
      const lightbar = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.25, 0.4),
        new THREE.MeshBasicMaterial({ color: v.role === 'HEAT_INTERCEPTOR' ? '#22d3ee' : '#f59e0b' })
      );
      lightbar.position.set(0, 1.6, 0);
      g.add(body, lightbar);
    }

    scene.add(g);
    convoyGroups.push(g);
    plateMeshes.push(pList);
  }

  // === VANE (STALKER) ===
  const vaneGroup = new THREE.Group();
  const vaneTorso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.42, 1.0, 6, 10),
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.45 })
  );
  vaneTorso.position.y = 0.95;
  const vaneCloak = new THREE.Mesh(
    new THREE.ConeGeometry(0.62, 1.35, 8),
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.85 })
  );
  vaneCloak.position.set(0, 0.75, -0.18);
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.16, 1.85),
    new THREE.MeshBasicMaterial({ color: '#22d3ee' })
  );
  blade.position.set(0.55, 1.1, 0.85);
  const wardSphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 14, 14),
    new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.22, wireframe: true })
  );
  wardSphere.position.y = 1.0;
  wardSphere.visible = false;
  const signRing = new THREE.Mesh(
    new THREE.RingGeometry(1.6, 2.3, 24),
    new THREE.MeshBasicMaterial({ color: '#22d3ee', side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
  );
  signRing.rotation.x = -Math.PI / 2;
  signRing.position.y = 0.18;
  signRing.visible = false;
  vaneGroup.add(vaneTorso, vaneCloak, blade, wardSphere, signRing);
  scene.add(vaneGroup);

  // Witch-Sight pulse dome
  const witchRing = new THREE.Mesh(
    new THREE.RingGeometry(2.0, 2.8, 32),
    new THREE.MeshBasicMaterial({ color: '#22d3ee', side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
  );
  witchRing.rotation.x = -Math.PI / 2;
  witchRing.visible = false;
  scene.add(witchRing);

  // === VOLTAIC KRAKEN-HOUND ===
  const beastGroup = new THREE.Group();
  const beastBody = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.55, 0),
    new THREE.MeshStandardMaterial({ color: '#1e293b', emissive: '#06b6d4', emissiveIntensity: 0.55, roughness: 0.5 })
  );
  beastBody.position.y = 1.35;
  beastBody.scale.set(1.15, 0.9, 1.45);
  const beastGland = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 10, 10),
    new THREE.MeshBasicMaterial({ color: '#22d3ee' })
  );
  beastGland.position.set(0, 2.05, 0.9);
  const telegraphRing = new THREE.Mesh(
    new THREE.RingGeometry(2.2, 3.3, 28),
    new THREE.MeshBasicMaterial({ color: '#ef4444', side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  telegraphRing.rotation.x = -Math.PI / 2;
  telegraphRing.position.y = 0.12;
  telegraphRing.visible = false;
  beastGroup.add(beastBody, beastGland, telegraphRing);
  scene.add(beastGroup);

  // === RIFT-HURRICANE RAIN / SALT STREAKS (Zero-alloc Float32Array) ===
  const rainPositions = new Float32Array(RAIN_COUNT * 6);
  for (let i = 0; i < RAIN_COUNT; i++) {
    const rx = (Math.random() - 0.5) * 90;
    const ry = Math.random() * 34;
    const rz = (Math.random() - 0.5) * 90;
    rainPositions[i * 6] = rx;
    rainPositions[i * 6 + 1] = ry;
    rainPositions[i * 6 + 2] = rz;
    rainPositions[i * 6 + 3] = rx;
    rainPositions[i * 6 + 4] = ry - 2.6;
    rainPositions[i * 6 + 5] = rz;
  }
  const rainGeo = new THREE.BufferGeometry();
  const rainAttr = new THREE.BufferAttribute(rainPositions, 3);
  rainGeo.setAttribute('position', rainAttr);
  const rainMat = new THREE.LineBasicMaterial({ color: '#a5f3fc', transparent: true, opacity: 0.45 });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  scene.add(rainLines);

  function resize(width: number, height: number): void {
    const w = Math.max(320, width);
    const h = Math.max(200, height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function render(worldState: WorldState, dt: number): void {
    // Atmosphere & lighting blend
    const storm = worldState.weather.stormIntensity;
    const flash = worldState.weather.lightningFlash;
    scratchColorA.copy(VICE_SKY).lerp(STORM_SKY, storm).lerp(LIGHTNING_SKY, flash * 0.7);
    scene.background = scratchColorA;
    scratchColorB.copy(VICE_FOG).lerp(STORM_FOG, storm);
    fog.color.copy(scratchColorB);
    fog.density = 0.0008 + storm * 0.0014;

    // Camera sync (strictly lookAt to respect Three.js -Z forward convention!)
    camera.position.set(worldState.camera.pos.x, worldState.camera.pos.y, worldState.camera.pos.z);
    camera.fov = worldState.camera.fovDeg;
    camera.updateProjectionMatrix();
    camera.lookAt(worldState.camera.target.x, worldState.camera.target.y, worldState.camera.target.z);

    // Fury-Rig transform & articulated wheels
    const rig = worldState.rig;
    rigGroup.position.set(rig.pos.x, rig.pos.y - rig.currentRideHeightM * 0.45, rig.pos.z);
    rigGroup.rotation.set(rig.pitch, rig.yaw, rig.roll, 'YXZ');
    nitroLeft.visible = rig.nitroActive;
    nitroRight.visible = rig.nitroActive;
    trophyGroup.visible = rig.mountedTrophy === 'KRAKEN_HOUND_HEAD';
    overwatchFlash.visible = rig.overwatchFlashTimerSec > 0;

    for (let i = 0; i < 4; i++) {
      const ws = rig.wheels[i];
      const wm = wheelMeshes[i];
      wm.position.set(ws.localOffset.x, 0.35 + ws.compression * 0.25, ws.localOffset.z);
      wm.rotation.set(ws.spinAngleRad, i < 2 ? rig.steerAngleRad : 0, 0, 'YXZ');
    }

    // Harpoon tether line
    const hp = worldState.harpoon;
    const hpVisible = hp.status !== 'STOWED';
    harpoonLine.visible = hpVisible;
    harpoonTip.visible = hpVisible;
    if (hpVisible) {
      harpoonPts[0] = rig.pos.x;
      harpoonPts[1] = rig.pos.y + 1.45;
      harpoonPts[2] = rig.pos.z;
      harpoonPts[3] = hp.tipPos.x;
      harpoonPts[4] = hp.tipPos.y;
      harpoonPts[5] = hp.tipPos.z;
      (harpoonGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      harpoonTip.position.set(hp.tipPos.x, hp.tipPos.y, hp.tipPos.z);
    }

    // Convoy vehicles & detached armor plates
    for (let i = 0; i < worldState.convoy.length; i++) {
      const v = worldState.convoy[i];
      const g = convoyGroups[i];
      g.visible = !(v.disabled && v.role === 'HEAT_INTERCEPTOR');
      g.position.set(v.pos.x, v.pos.y, v.pos.z);
      g.rotation.y = v.yaw;

      const pList = plateMeshes[i];
      for (let p = 0; p < pList.length; p++) {
        const plate = v.plates[p];
        const pm = pList[p];
        pm.position.set(plate.worldPos.x, plate.worldPos.y, plate.worldPos.z);
        pm.rotation.y = plate.detached ? plate.worldPos.x * 0.4 : v.yaw;
      }
    }

    // Vane character + Blade swing + Bio-Sign ring + Kinetic Ward
    const st = worldState.stalker;
    vaneGroup.visible = st.posture !== 'IN_RIG';
    vaneGroup.position.set(st.pos.x, st.pos.y, st.pos.z);
    vaneGroup.rotation.y = st.yaw;
    const swinging = st.action === 'LIGHT_1' || st.action === 'LIGHT_2' || st.action === 'HEAVY_3';
    blade.rotation.y = swinging ? -1.4 + (st.actionElapsedMs / Math.max(1, st.actionDurationMs)) * 2.8 : 0;
    wardSphere.visible = st.kineticWardCharges > 0;
    if (st.lastCastSignTimerSec > 0 && st.lastCastSign !== 'NONE') {
      signRing.visible = true;
      const sc = 1 + (0.8 - st.lastCastSignTimerSec) * 4.5;
      signRing.scale.set(sc, sc, 1);
      (signRing.material as THREE.MeshBasicMaterial).color.set(
        st.lastCastSign === 'SLAG_FLARE'
          ? '#f59e0b'
          : st.lastCastSign === 'SIREN_HEX'
            ? '#ef4444'
            : '#22d3ee'
      );
    } else {
      signRing.visible = false;
    }

    // Witch-Sight sonar pulse & Spoor clue beacons
    witchRing.visible = st.witchSightActive;
    if (st.witchSightActive) {
      const pulse = 1 + ((st.witchSightPulseTimer * 1.4) % 1) * 9.5;
      witchRing.position.set(st.pos.x, st.pos.y + 0.14, st.pos.z);
      witchRing.scale.set(pulse, pulse, 1);
    }
    for (let i = 0; i < spoorBeacons.length; i++) {
      const node = worldState.spoorNodes[i];
      const bm = spoorBeacons[i];
      bm.visible = !node.inspected && worldState.quest.phase === 'ACT1_FORENSIC_PREP';
      (bm.material as THREE.MeshBasicMaterial).opacity = st.witchSightActive ? 0.9 : 0.35;
    }

    // Voltaic Kraken-Hound + Telegraph ring
    const b = worldState.beast;
    beastGroup.visible = b.state !== 'DORMANT_SPOOR';
    beastGroup.position.set(b.pos.x, b.pos.y, b.pos.z);
    beastGroup.rotation.y = b.yaw;
    beastGland.visible = !b.glandSevered;
    if (b.state === 'SLAIN_HARVESTABLE') {
      beastBody.rotation.z = Math.PI * 0.45;
    } else {
      beastBody.rotation.z = 0;
    }
    telegraphRing.visible = b.telegraphKind !== 'NONE';
    if (b.telegraphKind !== 'NONE') {
      (telegraphRing.material as THREE.MeshBasicMaterial).color.set(
        b.telegraphKind === 'VOLTAIC_ARC' ? '#22d3ee' : '#ef4444'
      );
    }

    // Rift-Hurricane rain streaks centered around camera target
    rainLines.visible = storm > 0.18;
    if (rainLines.visible) {
      rainMat.opacity = 0.18 + storm * 0.42;
      const wx = worldState.weather.windVec.x * dt;
      const wz = worldState.weather.windVec.z * dt;
      const tx = worldState.camera.target.x;
      const tz = worldState.camera.target.z;
      for (let i = 0; i < RAIN_COUNT; i++) {
        const o = i * 6;
        let rx = rainPositions[o] + wx;
        let ry = rainPositions[o + 1] - 32 * dt;
        let rz = rainPositions[o + 2] + wz;
        if (ry < 0) ry += 34;
        if (rx - tx > 45) rx -= 90;
        else if (rx - tx < -45) rx += 90;
        if (rz - tz > 45) rz -= 90;
        else if (rz - tz < -45) rz += 90;
        rainPositions[o] = rx;
        rainPositions[o + 1] = ry;
        rainPositions[o + 2] = rz;
        rainPositions[o + 3] = rx - worldState.weather.windVec.x * 0.08;
        rainPositions[o + 4] = ry - 2.6;
        rainPositions[o + 5] = rz - worldState.weather.windVec.z * 0.08;
      }
      rainAttr.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  return {
    render,
    resize,
    isWebGL: () => true,
    dispose: () => {
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}
