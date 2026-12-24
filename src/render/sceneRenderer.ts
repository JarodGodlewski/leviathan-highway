import * as THREE from 'three';
import {
  HIGHWAY_LOOP_LENGTH_M,
  clamp,
  type QuestPhase,
  type SplineSample,
  type WorldState
} from '../../contracts';
import { sampleHighwaySpline } from '../convoy-beast';
import { createEntityModels } from './entityModels';
import { createHdriEnvironment } from './hdriEnvironment';
import { createPostProcessingPipeline } from './postProcessing';
import { createProceduralTextures } from './proceduralTextures';
import {
  createDefaultGraphicsSettings,
  type ActiveRenderTier,
  type GraphicsPipelineSettings,
  type RenderQualityTier
} from './renderContracts';
import { createVfxPool } from './vfxPool';
import { buildWorldEnvironment } from './worldEnvironment';

export interface SceneRenderer {
  render: (world: WorldState, dt: number) => void;
  resize: (width: number, height: number) => void;
  cycleQualityTier: () => string;
  toggleToneMapping: () => string;
  resetTemporalHistory: () => void;
  getSettings: () => GraphicsPipelineSettings;
  isWebGL: () => boolean;
  dispose: () => void;
}

const SHADOW_MAP_SIZE = 1024;
const SHADOW_ORTHO_HALF = 55;
const SHADOW_WORLD_SPAN = SHADOW_ORTHO_HALF * 2;
const SHADOW_TEXEL_SIZE = SHADOW_WORLD_SPAN / SHADOW_MAP_SIZE;
const SUN_OFFSET_X = 95;
const SUN_OFFSET_Y = 142;
const SUN_OFFSET_Z = 72;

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
  const settings = createDefaultGraphicsSettings();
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
    cycleQualityTier: () => 'GFX: 2D',
    toggleToneMapping: () => 'TM: NONE',
    resetTemporalHistory: () => undefined,
    getSettings: () => settings,
    isWebGL: () => false,
    dispose: () => canvas.remove()
  };
}

function getTargetDpr(width: number, activeTier: ActiveRenderTier): number {
  const nativeDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  if (activeTier === 'MEDIUM') {
    return 1.0;
  }
  const maxCap = activeTier === 'ULTRA' ? (width <= 900 ? 1.5 : 2.0) : width <= 900 ? 1.25 : 1.75;
  return Math.min(nativeDpr, maxCap);
}

export function createSceneRenderer(container: HTMLElement, world: WorldState): SceneRenderer {
  const settings = createDefaultGraphicsSettings();
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: false, // Handled by motion-reprojected TAA + CAS in linear HDR pipeline
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable, activating Canvas2D tactical projection fallback:', err);
    return createCanvas2DFallback(container);
  }

  const initW = Math.max(320, container.clientWidth || 1280);
  const initH = Math.max(200, container.clientHeight || 720);
  let activeDpr = getTargetDpr(initW, settings.activeTier);
  let slowFrameSec = 0;
  let fastFrameSec = 0;
  let elapsedSec = 0;
  let camBankRad = 0;
  let lastPhase: QuestPhase = world.quest.phase;

  renderer.setPixelRatio(activeDpr);
  renderer.setSize(initW, initH);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NoToneMapping; // Strictly tone-mapped once inside postProcessing.ts output pass
  renderer.toneMappingExposure = settings.exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.touchAction = 'none';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(scratchFogVice.getHex(), 0.00055);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(66, initW / initH, 0.5, 1900);

  // Physically calibrated outdoor coastal lights paired with PMREM HDRI IBL
  const hemi = new THREE.HemisphereLight('#a8e2ff', '#3a2e22', 0.92);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#ffd08a', 2.45);
  sun.position.set(SUN_OFFSET_X, SUN_OFFSET_Y, SUN_OFFSET_Z);
  sun.castShadow = true;
  sun.shadow.mapSize.set(SHADOW_MAP_SIZE, SHADOW_MAP_SIZE);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 420;
  sun.shadow.camera.left = -SHADOW_ORTHO_HALF;
  sun.shadow.camera.right = SHADOW_ORTHO_HALF;
  sun.shadow.camera.top = SHADOW_ORTHO_HALF;
  sun.shadow.camera.bottom = -SHADOW_ORTHO_HALF;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);

  const rim = new THREE.DirectionalLight('#38bdf8', 0.85);
  rim.position.set(-140, 110, -180);
  scene.add(rim);

  const hdri = createHdriEnvironment(renderer);
  const textures = createProceduralTextures(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
  const environment = buildWorldEnvironment(scene, world, textures);
  const entities = createEntityModels(scene, world, textures);
  const vfx = createVfxPool(scene, textures.glowSpriteMap);
  const postFx = createPostProcessingPipeline(renderer, scene, camera);

  function applyActiveTier(nextTier: ActiveRenderTier): void {
    settings.activeTier = nextTier;
    if (nextTier === 'ULTRA') {
      settings.exposure = 1.15;
      settings.envIntensity = 1.38;
      settings.taaEnabled = true;
      settings.motionBlurStrength = 0.72;
      settings.bloomStrength = 0.36;
      settings.bloomThreshold = 1.05;
      settings.contactShadowStrength = 0.85;
      settings.atmosphereStrength = 1.0;
      settings.directionalShadows = true;
    } else if (nextTier === 'HIGH') {
      settings.exposure = 1.12;
      settings.envIntensity = 1.25;
      settings.taaEnabled = true;
      settings.motionBlurStrength = 0.65;
      settings.bloomStrength = 0.32;
      settings.bloomThreshold = 1.08;
      settings.contactShadowStrength = 0.75;
      settings.atmosphereStrength = 1.0;
      settings.directionalShadows = true;
    } else {
      settings.exposure = 1.12;
      settings.envIntensity = 1.2;
      settings.taaEnabled = false;
      settings.motionBlurStrength = 0.52;
      settings.bloomStrength = 0.28;
      settings.bloomThreshold = 1.12;
      settings.contactShadowStrength = 0.65;
      settings.atmosphereStrength = 0.92;
      settings.directionalShadows = false;
    }

    renderer.shadowMap.enabled = settings.directionalShadows;
    sun.castShadow = settings.directionalShadows;
    const w = Math.max(320, container.clientWidth || 1280);
    const h = Math.max(200, container.clientHeight || 720);
    const targetDpr = getTargetDpr(w, nextTier);
    if (Math.abs(targetDpr - activeDpr) > 0.05) {
      activeDpr = targetDpr;
      renderer.setPixelRatio(activeDpr);
      renderer.setSize(w, h);
    }
    postFx.resize(w, h, activeDpr);
  }

  function formatTierLabel(): string {
    if (settings.qualityTier === 'AUTO') {
      return `GFX: AUTO (${settings.activeTier === 'MEDIUM' ? 'MED' : settings.activeTier})`;
    }
    return `GFX: ${settings.qualityTier === 'MEDIUM' ? 'MED' : settings.qualityTier}`;
  }

  function cycleQualityTier(): string {
    const order: readonly RenderQualityTier[] = ['AUTO', 'ULTRA', 'HIGH', 'MEDIUM'];
    const idx = order.indexOf(settings.qualityTier);
    const next = order[(idx + 1) % order.length];
    settings.qualityTier = next;
    slowFrameSec = 0;
    fastFrameSec = 0;
    if (next === 'AUTO') {
      applyActiveTier('HIGH');
    } else {
      applyActiveTier(next);
    }
    postFx.resetHistory();
    return formatTierLabel();
  }

  function toggleToneMapping(): string {
    settings.toneMapping = settings.toneMapping === 'AGX' ? 'ACES' : 'AGX';
    return `TM: ${settings.toneMapping}`;
  }

  function resize(width: number, height: number): void {
    const w = Math.max(320, width);
    const h = Math.max(200, height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const targetDpr = getTargetDpr(w, settings.activeTier);
    if (Math.abs(targetDpr - activeDpr) > 0.05) {
      activeDpr = targetDpr;
      renderer.setPixelRatio(activeDpr);
    }
    renderer.setSize(w, h);
    postFx.resize(w, h, activeDpr);
  }

  function render(worldState: WorldState, dt: number): void {
    const safeDt = dt > 0 && dt < 0.2 ? dt : 1 / 60;
    elapsedSec += safeDt;

    if (worldState.quest.phase !== lastPhase) {
      lastPhase = worldState.quest.phase;
      postFx.resetHistory();
    }

    // Adaptive Quality Governor in AUTO mode (keeps HDRI, PBR, Bloom, Motion Blur, and AgX live)
    if (settings.qualityTier === 'AUTO') {
      if (worldState.perfFrameMs > 28) {
        slowFrameSec += safeDt;
        fastFrameSec = 0;
        if (slowFrameSec >= 2.5 && settings.activeTier !== 'MEDIUM') {
          applyActiveTier('MEDIUM');
        }
      } else if (worldState.perfFrameMs < 15.5) {
        fastFrameSec += safeDt;
        slowFrameSec = 0;
        if (fastFrameSec >= 3.0 && settings.activeTier === 'MEDIUM') {
          applyActiveTier('HIGH');
        }
      } else {
        slowFrameSec = 0;
        fastFrameSec = 0;
      }
    }

    // Atmosphere & storm lighting modulation (mild base fog complements post-FX Rayleigh/Mie aerial perspective)
    const storm = worldState.weather.stormIntensity;
    const flash = worldState.weather.lightningFlash;
    scratchFogBlend.copy(scratchFogVice).lerp(scratchFogStorm, storm);
    if (flash > 0.05) {
      scratchFogBlend.lerp(scratchFogLightning, flash * 0.45);
    }
    fog.color.copy(scratchFogBlend);
    fog.density = 0.00038 + storm * 0.00062;
    sun.intensity = 2.45 - storm * 0.8 + flash * 1.6;
    hemi.intensity = 0.92 - storm * 0.14 + flash * 0.55;
    rim.intensity = 0.85 + storm * 0.35 + flash * 0.6;

    // Snap directional shadow frustum center to shadow-texel grid around camera target
    const snapX = Math.round(worldState.camera.target.x / SHADOW_TEXEL_SIZE) * SHADOW_TEXEL_SIZE;
    const snapZ = Math.round(worldState.camera.target.z / SHADOW_TEXEL_SIZE) * SHADOW_TEXEL_SIZE;
    sun.target.position.set(snapX, 0, snapZ);
    sun.position.set(snapX + SUN_OFFSET_X, SUN_OFFSET_Y, snapZ + SUN_OFFSET_Z);
    sun.target.updateMatrixWorld();

    // Update HDRI PMREM image-based lighting
    hdri.update(scene, worldState, settings);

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

    postFx.render(worldState, settings, safeDt);
  }

  return {
    render,
    resize,
    cycleQualityTier,
    toggleToneMapping,
    resetTemporalHistory: () => postFx.resetHistory(),
    getSettings: () => settings,
    isWebGL: () => true,
    dispose: () => {
      postFx.dispose();
      vfx.dispose();
      entities.dispose();
      environment.dispose();
      textures.dispose();
      hdri.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}
