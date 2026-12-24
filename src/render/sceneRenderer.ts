import * as THREE from 'three';
import {
  HIGHWAY_LOOP_LENGTH_M,
  clamp,
  type SplineSample,
  type WorldState
} from '../../contracts';
import { sampleHighwaySpline } from '../convoy-beast';
import { createEntityModels } from './entityModels';
import { createProceduralTextures } from './proceduralTextures';
import { createVfxPool } from './vfxPool';
import { buildWorldEnvironment } from './worldEnvironment';

export interface SceneRenderer {
  render: (world: WorldState, dt: number) => void;
  resize: (width: number, height: number) => void;
  isWebGL: () => boolean;
  dispose: () => void;
}

const scratchSample: SplineSample = {
  s: 0,
  pos: { x: 0, y: 0, z: 0 },
  tangent: { x: 0, y: 0, z: 1 },
  right: { x: 1, y: 0, z: 0 },
  yaw: 0,
  roadHalfWidthM: 20
};

const scratchTurretPos = new THREE.Vector3();
const scratchFogVice = new THREE.Color('#1f3448');
const scratchFogStorm = new THREE.Color('#122638');
const scratchFogLightning = new THREE.Color('#99e6ff');
const scratchFogBlend = new THREE.Color();

function createCanvas2DFallback(container: HTMLElement): SceneRenderer {
  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.touchAction = 'none';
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
    ctx.fillStyle = storm > 0.5 ? '#10202e' : '#193048';
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.55;
    const scale = world.activeProtagonist === 'LUX' ? 4.2 : 9.5;
    const tx = world.camera.target.x;
    const tz = world.camera.target.z;

    const toX = (wx: number): number => cx + (wx - tx) * scale;
    const toY = (wz: number): number => cy - (wz - tz) * scale;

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

    if (world.harpoon.status !== 'STOWED') {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(toX(world.rig.pos.x), toY(world.rig.pos.z));
      ctx.lineTo(toX(world.harpoon.tipPos.x), toY(world.harpoon.tipPos.z));
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(toX(world.rig.pos.x), toY(world.rig.pos.z));
    ctx.rotate(-world.rig.yaw);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-1.6 * scale, -2.8 * scale, 3.2 * scale, 5.6 * scale);
    ctx.restore();

    if (world.beast.state !== 'SLAIN_HARVESTABLE') {
      ctx.fillStyle = world.beast.telegraphKind === 'VOLTAIC_ARC' ? '#22d3ee' : '#ef4444';
      ctx.beginPath();
      ctx.arc(toX(world.beast.pos.x), toY(world.beast.pos.z), 2.4 * scale, 0, Math.PI * 2);
      ctx.fill();
    }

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

function getTargetDpr(width: number): number {
  const nativeDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  const maxCap = width <= 900 ? 1.5 : 2.0;
  return Math.min(nativeDpr, maxCap);
}

export function createSceneRenderer(container: HTMLElement, world: WorldState): SceneRenderer {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: (container.clientWidth || 1280) > 640,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable, activating Canvas2D tactical projection fallback:', err);
    return createCanvas2DFallback(container);
  }

  const initW = Math.max(320, container.clientWidth || 1280);
  const initH = Math.max(200, container.clientHeight || 720);
  let activeDpr = getTargetDpr(initW);
  let dprSteppedDown = false;
  let dprCheckTimer = 0;
  let elapsedSec = 0;
  let camBankRad = 0;

  renderer.setPixelRatio(activeDpr);
  renderer.setSize(initW, initH);
  renderer.shadowMap.enabled = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.touchAction = 'none';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(scratchFogVice.getHex(), 0.0008);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(66, initW / initH, 0.5, 1900);

  // Three-point outdoor coastal lighting (zero shadow map cost for 60-FPS mobile)
  const hemi = new THREE.HemisphereLight('#a8e2ff', '#3a2e22', 1.45);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffd08a', 2.35);
  sun.position.set(160, 240, 120);
  scene.add(sun);
  const rim = new THREE.DirectionalLight('#38bdf8', 0.95);
  rim.position.set(-140, 110, -180);
  scene.add(rim);

  const textures = createProceduralTextures();
  const environment = buildWorldEnvironment(scene, world, textures);
  const entities = createEntityModels(scene, world, textures.contactShadowMap, textures.glowSpriteMap);
  const vfx = createVfxPool(scene, textures.glowSpriteMap);

  function resize(width: number, height: number): void {
    const w = Math.max(320, width);
    const h = Math.max(200, height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const targetDpr = dprSteppedDown ? 1.0 : getTargetDpr(w);
    if (Math.abs(targetDpr - activeDpr) > 0.05) {
      activeDpr = targetDpr;
      renderer.setPixelRatio(activeDpr);
    }
    renderer.setSize(w, h);
  }

  function render(worldState: WorldState, dt: number): void {
    const safeDt = dt > 0 && dt < 0.2 ? dt : 1 / 60;
    elapsedSec += safeDt;

    // Dynamic DPR hysteresis for sustained 60-FPS mobile GPU performance
    dprCheckTimer += safeDt;
    if (dprCheckTimer >= 2.0) {
      dprCheckTimer = 0;
      const w = container.clientWidth || 1280;
      if (!dprSteppedDown && worldState.perfFrameMs > 24 && activeDpr > 1.05) {
        dprSteppedDown = true;
        activeDpr = 1.0;
        renderer.setPixelRatio(1.0);
        renderer.setSize(w, Math.max(200, container.clientHeight || 720));
      } else if (dprSteppedDown && worldState.perfFrameMs < 15) {
        dprSteppedDown = false;
        activeDpr = getTargetDpr(w);
        renderer.setPixelRatio(activeDpr);
        renderer.setSize(w, Math.max(200, container.clientHeight || 720));
      }
    }

    // Atmosphere & storm lighting modulation
    const storm = worldState.weather.stormIntensity;
    const flash = worldState.weather.lightningFlash;
    scratchFogBlend.copy(scratchFogVice).lerp(scratchFogStorm, storm);
    if (flash > 0.05) {
      scratchFogBlend.lerp(scratchFogLightning, flash * 0.45);
    }
    fog.color.copy(scratchFogBlend);
    fog.density = 0.00075 + storm * 0.00115;
    sun.intensity = 2.35 - storm * 0.75 + flash * 1.4;
    hemi.intensity = 1.45 - storm * 0.15 + flash * 0.7;

    // Camera sync (strictly lookAt for Three.js -Z forward convention) + speed-reactive drift bank
    camera.position.set(worldState.camera.pos.x, worldState.camera.pos.y, worldState.camera.pos.z);
    if (Math.abs(camera.fov - worldState.camera.fovDeg) > 0.05) {
      camera.fov = worldState.camera.fovDeg;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(worldState.camera.target.x, worldState.camera.target.y, worldState.camera.target.z);

    const targetBank =
      worldState.activeProtagonist === 'LUX'
        ? clamp(worldState.rig.angularVelY * -0.04, -0.09, 0.09)
        : 0;
    camBankRad += (targetBank - camBankRad) * Math.min(1, safeDt * 7.5);
    if (Math.abs(camBankRad) > 0.0005) {
      camera.rotateZ(camBankRad);
    }

    environment.update(worldState, safeDt, elapsedSec);
    entities.update(worldState, safeDt, elapsedSec);
    entities.getHarpoonTurretWorldPos(scratchTurretPos);
    vfx.update(worldState, safeDt, elapsedSec, scratchTurretPos);

    renderer.render(scene, camera);
  }

  return {
    render,
    resize,
    isWebGL: () => true,
    dispose: () => {
      vfx.dispose();
      entities.dispose();
      environment.dispose();
      textures.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}
