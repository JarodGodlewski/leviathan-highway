import { clamp } from './math';
import type { InputActionState } from './state';

export type ControlSchemeMode = 'AUTO' | 'TOUCH' | 'DESKTOP';

export interface VirtualStickState {
  active: boolean;
  pointerId: number;
  originX: number;
  originY: number;
  currentX: number;
  currentY: number;
  normX: number;
  normY: number;
  magnitude: number;
}

export interface TouchActionFlags {
  throttleHeld: boolean;
  brakeHeld: boolean;
  driftHeld: boolean;
  nitroHeld: boolean;
  harpoonReelHeld: boolean;
  sprintHeld: boolean;

  harpoonFireQueued: boolean;
  harpoonReleaseQueued: boolean;
  rideModeToggleQueued: boolean;
  hotSwapQueued: boolean;
  lightAttackQueued: boolean;
  heavyAttackQueued: boolean;
  dodgeQueued: boolean;
  parryQueued: boolean;
  witchSightQueued: boolean;
  interactQueued: boolean;
  sign1Queued: boolean;
  sign2Queued: boolean;
  sign3Queued: boolean;
  sign4Queued: boolean;

  lookYawDelta: number;
  lookPitchDelta: number;
}

export interface MobileInputState {
  scheme: ControlSchemeMode;
  touchActive: boolean;
  isCompactViewport: boolean;
  isPortrait: boolean;
  stick: VirtualStickState;
  lookPointerId: number;
  lastLookX: number;
  lastLookY: number;
  actions: TouchActionFlags;
}

export type ApplyRadialDeadzoneFn = (
  rawX: number,
  rawY: number,
  maxRadiusPx: number,
  deadzone: number,
  outStick: VirtualStickState
) => void;

export type MergeMobileInputFn = (
  mobile: MobileInputState,
  targetInput: InputActionState
) => void;

export function applyRadialDeadzone(
  rawX: number,
  rawY: number,
  maxRadiusPx: number,
  deadzone: number,
  outStick: VirtualStickState
): void {
  const safeMax = Number.isFinite(maxRadiusPx) && maxRadiusPx > 1 ? maxRadiusPx : 48;
  const safeDz = clamp(deadzone, 0, 0.5);
  const dx = Number.isFinite(rawX) ? rawX : 0;
  const dy = Number.isFinite(rawY) ? rawY : 0;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (!Number.isFinite(dist) || dist <= 1e-5) {
    outStick.normX = 0;
    outStick.normY = 0;
    outStick.magnitude = 0;
    return;
  }

  const rawNorm = dist / safeMax;
  if (rawNorm <= safeDz) {
    outStick.normX = 0;
    outStick.normY = 0;
    outStick.magnitude = 0;
    return;
  }

  const clampedNorm = Math.min(1, rawNorm);
  const scaledMag = clamp((clampedNorm - safeDz) / Math.max(0.05, 1 - safeDz), 0, 1);
  const invDist = 1 / dist;
  outStick.normX = dx * invDist * scaledMag;
  outStick.normY = dy * invDist * scaledMag;
  outStick.magnitude = scaledMag;
}

export function clearTouchQueuedActions(actions: TouchActionFlags): void {
  actions.harpoonFireQueued = false;
  actions.harpoonReleaseQueued = false;
  actions.rideModeToggleQueued = false;
  actions.hotSwapQueued = false;
  actions.lightAttackQueued = false;
  actions.heavyAttackQueued = false;
  actions.dodgeQueued = false;
  actions.parryQueued = false;
  actions.witchSightQueued = false;
  actions.interactQueued = false;
  actions.sign1Queued = false;
  actions.sign2Queued = false;
  actions.sign3Queued = false;
  actions.sign4Queued = false;
  actions.lookYawDelta = 0;
  actions.lookPitchDelta = 0;
}
