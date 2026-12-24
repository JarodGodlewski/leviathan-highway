import type * as THREE from 'three';

export type RenderQualityTier = 'AUTO' | 'ULTRA' | 'HIGH' | 'MEDIUM';
export type ActiveRenderTier = 'ULTRA' | 'HIGH' | 'MEDIUM';
export type ToneMappingKind = 'AGX' | 'ACES';

export interface GraphicsPipelineSettings {
  qualityTier: RenderQualityTier;
  activeTier: ActiveRenderTier;
  toneMapping: ToneMappingKind;
  exposure: number;
  envIntensity: number;
  taaEnabled: boolean;
  motionBlurStrength: number;
  bloomStrength: number;
  bloomThreshold: number;
  contactShadowStrength: number;
  atmosphereStrength: number;
  directionalShadows: boolean;
}

export interface PbrSurfaceSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

export interface ProceduralTexturePack {
  // Primary maps (preserving Wave 4 compatibility)
  asphaltMap: THREE.CanvasTexture;
  asphaltNormalMap: THREE.CanvasTexture;
  asphaltRoughnessMap: THREE.CanvasTexture;

  saltRoadMap: THREE.CanvasTexture;
  saltRoadNormalMap: THREE.CanvasTexture;
  saltRoadRoughnessMap: THREE.CanvasTexture;

  seabedCoralMap: THREE.CanvasTexture;
  seabedNormalMap: THREE.CanvasTexture;
  seabedRoughnessMap: THREE.CanvasTexture;

  oceanWaterMap: THREE.CanvasTexture;
  oceanNormalMap: THREE.CanvasTexture;
  oceanRoughnessMap: THREE.CanvasTexture;

  concreteMap: THREE.CanvasTexture;
  concreteNormalMap: THREE.CanvasTexture;
  concreteRoughnessMap: THREE.CanvasTexture;

  buildingWindowMap: THREE.CanvasTexture;
  buildingNormalMap: THREE.CanvasTexture;
  buildingRoughnessMap: THREE.CanvasTexture;

  metalMap: THREE.CanvasTexture;
  metalNormalMap: THREE.CanvasTexture;
  metalRoughnessMap: THREE.CanvasTexture;

  organicMap: THREE.CanvasTexture;
  organicNormalMap: THREE.CanvasTexture;
  organicRoughnessMap: THREE.CanvasTexture;

  // Utility & sky maps
  contactShadowMap: THREE.CanvasTexture;
  glowSpriteMap: THREE.CanvasTexture;
  skyViceMap: THREE.CanvasTexture;
  skyStormMap: THREE.CanvasTexture;

  dispose: () => void;
}

export function createDefaultGraphicsSettings(): GraphicsPipelineSettings {
  return {
    qualityTier: 'AUTO',
    activeTier: 'HIGH',
    toneMapping: 'AGX',
    exposure: 1.12,
    envIntensity: 1.25,
    taaEnabled: true,
    motionBlurStrength: 0.65,
    bloomStrength: 0.32,
    bloomThreshold: 1.08,
    contactShadowStrength: 0.75,
    atmosphereStrength: 1.0,
    directionalShadows: true
  };
}

// 8-sample Halton (2, 3) low-discrepancy sequence centered in (-0.5, 0.5)
const HALTON_X: readonly number[] = [
  0.5 - 0.5,
  0.25 - 0.5,
  0.75 - 0.5,
  0.125 - 0.5,
  0.625 - 0.5,
  0.375 - 0.5,
  0.875 - 0.5,
  0.0625 - 0.5
];

const HALTON_Y: readonly number[] = [
  1 / 3 - 0.5,
  2 / 3 - 0.5,
  1 / 9 - 0.5,
  4 / 9 - 0.5,
  7 / 9 - 0.5,
  2 / 9 - 0.5,
  5 / 9 - 0.5,
  8 / 9 - 0.5
];

export const HALTON_SAMPLE_COUNT = 8;

export function getHaltonJitter(frameIndex: number, outXY: { x: number; y: number }): void {
  const safeIdx = ((frameIndex | 0) % HALTON_SAMPLE_COUNT + HALTON_SAMPLE_COUNT) % HALTON_SAMPLE_COUNT;
  outXY.x = HALTON_X[safeIdx];
  outXY.y = HALTON_Y[safeIdx];
}
