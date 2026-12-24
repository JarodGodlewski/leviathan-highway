import {
  applyRadialDeadzone,
  clamp,
  clearTouchQueuedActions,
  type InputActionState,
  type MobileInputState,
  type WorldState
} from '../../contracts';

export interface TouchControlsCallbacks {
  onResumeAudio: () => void;
  onHotSwap: () => void;
  onQuickPrep: () => void;
}

export interface TouchControlsController {
  state: MobileInputState;
  update: (world: WorldState) => void;
  toggleTouchMode: () => boolean;
  setTouchMode: (enabled: boolean) => void;
  dispose: () => void;
}

const STICK_MAX_RADIUS_PX = 44;
const STICK_DEADZONE = 0.08;
const STICK_SPRINT_THRESHOLD = 0.88;
const STICK_THROTTLE_DEADZONE = 0.18;
const STICK_BRAKE_DEADZONE = 0.28;
const LOOK_YAW_SENSITIVITY = 0.0055;
const LOOK_PITCH_SENSITIVITY = 0.0045;
const HAPTIC_TAP_MS = 12;

const HARPOON_MODE_STOWED = 0;
const HARPOON_MODE_FLYING = 1;
const HARPOON_MODE_LATCHED = 2;

const CONTEXT_NONE = 0;
const CONTEXT_PREP = 1;
const CONTEXT_HIJACK = 2;

// Pre-allocated lookup tables so update() performs zero heap allocations per frame.
const CD_LABEL_CACHE: string[] = [];
for (let i = 0; i <= 300; i++) {
  CD_LABEL_CACHE.push(i < 10 ? (i / 10).toFixed(1) : String(Math.ceil(i / 10)));
}

const SCALE_Y_CACHE: string[] = [];
for (let i = 0; i <= 100; i++) {
  SCALE_Y_CACHE.push(`scaleY(${(i / 100).toFixed(2)})`);
}

function pulseHaptic(durationMs = HAPTIC_TAP_MS): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    navigator.vibrate(durationMs);
  }
}

export function createInitialMobileInputState(): MobileInputState {
  return {
    scheme: 'AUTO',
    touchActive: false,
    isCompactViewport: false,
    isPortrait: false,
    stick: {
      active: false,
      pointerId: -1,
      originX: 0,
      originY: 0,
      currentX: 0,
      currentY: 0,
      normX: 0,
      normY: 0,
      magnitude: 0
    },
    lookPointerId: -1,
    lastLookX: 0,
    lastLookY: 0,
    actions: {
      throttleHeld: false,
      brakeHeld: false,
      driftHeld: false,
      nitroHeld: false,
      harpoonReelHeld: false,
      sprintHeld: false,
      harpoonFireQueued: false,
      harpoonReleaseQueued: false,
      rideModeToggleQueued: false,
      hotSwapQueued: false,
      lightAttackQueued: false,
      heavyAttackQueued: false,
      dodgeQueued: false,
      parryQueued: false,
      witchSightQueued: false,
      interactQueued: false,
      sign1Queued: false,
      sign2Queued: false,
      sign3Queued: false,
      sign4Queued: false,
      lookYawDelta: 0,
      lookPitchDelta: 0
    }
  };
}

/**
 * Pure, DOM-free, zero-allocation merge of touch input state into WorldState.input.
 * Queued one-shot flags remain intact so callers can process harpoonFireQueued
 * and invoke clearTouchQueuedActions(mobile.actions) after the fixed tick.
 */
export function applyMobileInputToWorld(
  mobile: MobileInputState,
  targetInput: InputActionState,
  activeProtagonist: 'VANE' | 'LUX'
): void {
  const stick = mobile.stick;
  const actions = mobile.actions;

  const stickX = Number.isFinite(stick.normX) ? stick.normX : 0;
  const stickY = Number.isFinite(stick.normY) ? stick.normY : 0;
  const stickMag = Number.isFinite(stick.magnitude) ? stick.magnitude : 0;

  if (activeProtagonist === 'LUX') {
    const baseSteer = Number.isFinite(targetInput.steer) ? targetInput.steer : 0;
    targetInput.steer = clamp(baseSteer + stickX, -1, 1);

    let touchThrottle = 0;
    if (actions.throttleHeld) {
      touchThrottle = 1;
    } else if (stickY < -STICK_THROTTLE_DEADZONE) {
      touchThrottle = clamp((-stickY - STICK_THROTTLE_DEADZONE) / (1 - STICK_THROTTLE_DEADZONE), 0, 1);
    }
    if (touchThrottle > targetInput.throttle) {
      targetInput.throttle = touchThrottle;
    }

    let touchBrake = 0;
    if (actions.brakeHeld) {
      touchBrake = 1;
    } else if (stickY > STICK_BRAKE_DEADZONE) {
      touchBrake = clamp((stickY - STICK_BRAKE_DEADZONE) / (1 - STICK_BRAKE_DEADZONE), 0, 1);
    }
    if (touchBrake > targetInput.brake) {
      targetInput.brake = touchBrake;
    }

    targetInput.handbrake = targetInput.handbrake || actions.driftHeld;
    targetInput.nitro = targetInput.nitro || actions.nitroHeld;
    targetInput.harpoonReelHeld = targetInput.harpoonReelHeld || actions.harpoonReelHeld;

    targetInput.harpoonReleasePressed = targetInput.harpoonReleasePressed || actions.harpoonReleaseQueued;
    targetInput.rideHeightTogglePressed = targetInput.rideHeightTogglePressed || actions.rideModeToggleQueued;
    targetInput.hotSwapPressed = targetInput.hotSwapPressed || actions.hotSwapQueued;
    targetInput.interactPressed = targetInput.interactPressed || actions.interactQueued;
  } else {
    let mx = (Number.isFinite(targetInput.moveX) ? targetInput.moveX : 0) + stickX;
    let mz = (Number.isFinite(targetInput.moveZ) ? targetInput.moveZ : 0) - stickY;
    const lenSq = mx * mx + mz * mz;
    if (lenSq > 1) {
      const invLen = 1 / Math.sqrt(lenSq);
      mx *= invLen;
      mz *= invLen;
    }
    targetInput.moveX = mx;
    targetInput.moveZ = mz;
    targetInput.sprint = targetInput.sprint || stickMag > STICK_SPRINT_THRESHOLD || actions.sprintHeld;

    targetInput.hotSwapPressed = targetInput.hotSwapPressed || actions.hotSwapQueued;
    targetInput.lightAttackPressed = targetInput.lightAttackPressed || actions.lightAttackQueued;
    targetInput.heavyAttackPressed = targetInput.heavyAttackPressed || actions.heavyAttackQueued;
    targetInput.dodgePressed = targetInput.dodgePressed || actions.dodgeQueued;
    targetInput.parryPressed = targetInput.parryPressed || actions.parryQueued;
    targetInput.witchSightTogglePressed = targetInput.witchSightTogglePressed || actions.witchSightQueued;
    targetInput.interactPressed = targetInput.interactPressed || actions.interactQueued;
    targetInput.sign1Pressed = targetInput.sign1Pressed || actions.sign1Queued;
    targetInput.sign2Pressed = targetInput.sign2Pressed || actions.sign2Queued;
    targetInput.sign3Pressed = targetInput.sign3Pressed || actions.sign3Queued;
    targetInput.sign4Pressed = targetInput.sign4Pressed || actions.sign4Queued;
  }

  const lookYaw = Number.isFinite(actions.lookYawDelta) ? actions.lookYawDelta : 0;
  const lookPitch = Number.isFinite(actions.lookPitchDelta) ? actions.lookPitchDelta : 0;
  targetInput.cameraYawDelta += lookYaw;
  targetInput.cameraPitchDelta += lookPitch;
}

interface HoldBinding {
  el: HTMLButtonElement;
  pointerId: number;
  setHeld: (held: boolean) => void;
}

function createButton(
  id: string,
  label: string,
  subLabel: string,
  extraClass: string
): { btn: HTMLButtonElement; labelEl: HTMLSpanElement; subEl: HTMLSpanElement } {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = id;
  btn.className = extraClass ? `lh-touch-btn ${extraClass}` : 'lh-touch-btn';

  const labelEl = document.createElement('span');
  labelEl.className = 'lh-touch-btn-label';
  labelEl.textContent = label;
  btn.appendChild(labelEl);

  const subEl = document.createElement('span');
  subEl.className = 'lh-touch-btn-sub';
  subEl.textContent = subLabel;
  if (!subLabel) {
    subEl.hidden = true;
  }
  btn.appendChild(subEl);

  return { btn, labelEl, subEl };
}

function createSignButton(
  id: string,
  keyTag: string,
  label: string,
  readyClass: string
): {
  btn: HTMLButtonElement;
  fillEl: HTMLSpanElement;
  badgeEl: HTMLSpanElement;
  readyClass: string;
  lastTenths: number;
} {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = id;
  btn.className = `lh-touch-btn lh-touch-btn-sign ${readyClass}`;

  const fillEl = document.createElement('span');
  fillEl.className = 'lh-touch-cd-fill';
  btn.appendChild(fillEl);

  const badgeEl = document.createElement('span');
  badgeEl.className = 'lh-touch-cd-badge';
  badgeEl.hidden = true;
  btn.appendChild(badgeEl);

  const keyEl = document.createElement('span');
  keyEl.className = 'lh-touch-btn-sub';
  keyEl.textContent = keyTag;
  btn.appendChild(keyEl);

  const labelEl = document.createElement('span');
  labelEl.className = 'lh-touch-btn-label';
  labelEl.textContent = label;
  btn.appendChild(labelEl);

  return { btn, fillEl, badgeEl, readyClass, lastTenths: -1 };
}

export function mountTouchControls(
  canvasContainer: HTMLElement,
  callbacks: TouchControlsCallbacks
): TouchControlsController {
  const state = createInitialMobileInputState();

  const root = document.createElement('div');
  root.id = 'touch-controls-root';

  // Left virtual analog thumbstick
  const stickZone = document.createElement('div');
  stickZone.id = 'touch-stick-zone';
  stickZone.setAttribute('aria-label', 'Movement thumbstick');

  const stickBase = document.createElement('div');
  stickBase.id = 'touch-stick-base';

  const hintN = document.createElement('span');
  hintN.className = 'lh-stick-hint lh-stick-hint-n';
  hintN.textContent = 'FWD';
  stickBase.appendChild(hintN);

  const hintS = document.createElement('span');
  hintS.className = 'lh-stick-hint lh-stick-hint-s';
  hintS.textContent = 'BRK';
  stickBase.appendChild(hintS);

  const stickKnob = document.createElement('div');
  stickKnob.id = 'touch-stick-knob';
  stickBase.appendChild(stickKnob);

  stickZone.appendChild(stickBase);
  root.appendChild(stickZone);

  // Right ergonomic action root
  const actionRoot = document.createElement('div');
  actionRoot.id = 'touch-action-root';

  // Shared persistent row: contextual PREP/HIJACK pill + SWAP
  const sharedRow = document.createElement('div');
  sharedRow.id = 'touch-shared-row';

  const contextUi = createButton('touch-btn-context', 'PREP', '', '');
  contextUi.btn.hidden = true;
  sharedRow.appendChild(contextUi.btn);

  const swapUi = createButton('touch-btn-swap', 'SWAP', 'VANE', '');
  sharedRow.appendChild(swapUi.btn);

  actionRoot.appendChild(sharedRow);

  // LUX cluster
  const clusterLux = document.createElement('div');
  clusterLux.id = 'touch-cluster-lux';
  clusterLux.className = 'lh-touch-cluster';

  const luxTopRow = document.createElement('div');
  luxTopRow.className = 'lh-touch-row';
  const rideUi = createButton('touch-btn-ride', 'RIDE', 'ASPH', '');
  const nitroUi = createButton('touch-btn-nitro', 'NITRO', 'HOLD', 'lh-touch-accent-cyan');
  luxTopRow.appendChild(rideUi.btn);
  luxTopRow.appendChild(nitroUi.btn);
  clusterLux.appendChild(luxTopRow);

  const luxMidRow = document.createElement('div');
  luxMidRow.className = 'lh-touch-row';
  const cutUi = createButton('touch-btn-cut', 'CUT', '', 'lh-touch-accent-crimson');
  cutUi.btn.hidden = true;
  const harpoonUi = createButton('touch-btn-harpoon', 'HARPOON', 'FIRE', 'lh-touch-accent-amber');
  luxMidRow.appendChild(cutUi.btn);
  luxMidRow.appendChild(harpoonUi.btn);
  clusterLux.appendChild(luxMidRow);

  const luxBotRow = document.createElement('div');
  luxBotRow.className = 'lh-touch-row';
  const driftUi = createButton('touch-btn-drift', 'DRIFT', 'HOLD', '');
  const gasUi = createButton('touch-btn-gas', 'GAS', 'HOLD', 'lh-touch-accent-amber');
  luxBotRow.appendChild(driftUi.btn);
  luxBotRow.appendChild(gasUi.btn);
  clusterLux.appendChild(luxBotRow);

  actionRoot.appendChild(clusterLux);

  // VANE cluster
  const clusterVane = document.createElement('div');
  clusterVane.id = 'touch-cluster-vane';
  clusterVane.className = 'lh-touch-cluster';
  clusterVane.hidden = true;

  const signRow = document.createElement('div');
  signRow.className = 'lh-touch-row-signs';
  const sign1Ui = createSignButton('touch-btn-sign1', '[1]', 'ARC', 'is-ready-arc');
  const sign2Ui = createSignButton('touch-btn-sign2', '[2]', 'SLAG', 'is-ready-slag');
  const sign3Ui = createSignButton('touch-btn-sign3', '[3]', 'WARD', 'is-ready-ward');
  const sign4Ui = createSignButton('touch-btn-sign4', '[4]', 'HEX', 'is-ready-hex');
  signRow.appendChild(sign1Ui.btn);
  signRow.appendChild(sign2Ui.btn);
  signRow.appendChild(sign3Ui.btn);
  signRow.appendChild(sign4Ui.btn);
  clusterVane.appendChild(signRow);

  const vaneMidRow = document.createElement('div');
  vaneMidRow.className = 'lh-touch-row';
  const sightUi = createButton('touch-btn-sight', 'SIGHT', 'SCAN', 'lh-touch-accent-cyan');
  const parryUi = createButton('touch-btn-parry', 'PARRY', 'BLK', '');
  const dodgeUi = createButton('touch-btn-dodge', 'DODGE', 'ROLL', 'lh-touch-accent-cyan');
  vaneMidRow.appendChild(sightUi.btn);
  vaneMidRow.appendChild(parryUi.btn);
  vaneMidRow.appendChild(dodgeUi.btn);
  clusterVane.appendChild(vaneMidRow);

  const vaneBotRow = document.createElement('div');
  vaneBotRow.className = 'lh-touch-row';
  const heavyUi = createButton('touch-btn-heavy', 'HEAVY', 'CLEAVE', 'lh-touch-accent-crimson');
  const strikeUi = createButton('touch-btn-strike', 'STRIKE', 'COMBO', 'lh-touch-accent-amber');
  vaneBotRow.appendChild(heavyUi.btn);
  vaneBotRow.appendChild(strikeUi.btn);
  clusterVane.appendChild(vaneBotRow);

  actionRoot.appendChild(clusterVane);
  root.appendChild(actionRoot);
  canvasContainer.appendChild(root);

  // Cached state for zero-allocation DOM updates in update()
  let lastProtagonist: 'NONE' | 'VANE' | 'LUX' = 'NONE';
  let lastHarpoonMode = -1;
  let lastRideMode: 'NONE' | 'ASPHALT' | 'CORAL_DUNE' = 'NONE';
  let lastWitchSight = false;
  let lastContextMode = -1;
  let lastWardActive = false;
  let lastBerserk = false;
  let lastModalOpen = false;
  let harpoonMode = HARPOON_MODE_STOWED;
  let contextMode = CONTEXT_NONE;
  let harpoonReelPointerId = -1;

  const holdBindings: HoldBinding[] = [];
  const cleanupFns: Array<() => void> = [];

  function registerListener(
    target: EventTarget,
    type: string,
    handler: EventListenerOrEventListenerObject,
    options?: AddEventListenerOptions
  ): void {
    target.addEventListener(type, handler, options);
    cleanupFns.push(() => target.removeEventListener(type, handler, options));
  }

  function resetStick(): void {
    const s = state.stick;
    s.active = false;
    s.pointerId = -1;
    s.originX = 0;
    s.originY = 0;
    s.currentX = 0;
    s.currentY = 0;
    s.normX = 0;
    s.normY = 0;
    s.magnitude = 0;
    stickKnob.style.transform = 'translate3d(0px, 0px, 0px)';
    stickZone.classList.remove('is-active');
    stickZone.classList.remove('is-sprint');
  }

  function releaseHarpoonReel(): void {
    harpoonReelPointerId = -1;
    state.actions.harpoonReelHeld = false;
    harpoonUi.btn.classList.remove('is-pressed');
  }

  function resetAllActivePointers(): void {
    resetStick();
    state.lookPointerId = -1;
    state.lastLookX = 0;
    state.lastLookY = 0;
    for (let i = 0; i < holdBindings.length; i++) {
      const b = holdBindings[i];
      b.pointerId = -1;
      b.el.classList.remove('is-pressed');
      b.setHeld(false);
    }
    releaseHarpoonReel();
    state.actions.sprintHeld = false;
    state.actions.brakeHeld = false;
    clearTouchQueuedActions(state.actions);
  }

  function bindHoldButton(el: HTMLButtonElement, setHeld: (held: boolean) => void): void {
    const binding: HoldBinding = { el, pointerId: -1, setHeld };
    holdBindings.push(binding);

    registerListener(el, 'pointerdown', (ev: Event) => {
      const e = ev as PointerEvent;
      if (!state.touchActive) return;
      e.preventDefault();
      e.stopPropagation();
      callbacks.onResumeAudio();
      if (binding.pointerId !== -1) return;
      binding.pointerId = e.pointerId;
      el.classList.add('is-pressed');
      setHeld(true);
      pulseHaptic(HAPTIC_TAP_MS);
    });
  }

  function bindTapButton(el: HTMLButtonElement, onTap: () => void): void {
    registerListener(el, 'pointerdown', (ev: Event) => {
      const e = ev as PointerEvent;
      if (!state.touchActive) return;
      e.preventDefault();
      e.stopPropagation();
      callbacks.onResumeAudio();
      el.classList.add('is-pressed');
      onTap();
      pulseHaptic(HAPTIC_TAP_MS);
    });

    const releaseVisual = (): void => {
      el.classList.remove('is-pressed');
    };
    registerListener(el, 'pointerup', releaseVisual);
    registerListener(el, 'pointercancel', releaseVisual);
    registerListener(el, 'pointerleave', releaseVisual);
  }

  // Stick pointer handling
  function updateStickFromPoint(clientX: number, clientY: number): void {
    const s = state.stick;
    s.currentX = clientX;
    s.currentY = clientY;
    const dx = clientX - s.originX;
    const dy = clientY - s.originY;

    applyRadialDeadzone(dx, dy, STICK_MAX_RADIUS_PX, STICK_DEADZONE, s);

    const rawDist = Math.sqrt(dx * dx + dy * dy);
    let knobX = dx;
    let knobY = dy;
    if (rawDist > STICK_MAX_RADIUS_PX) {
      const inv = STICK_MAX_RADIUS_PX / rawDist;
      knobX = dx * inv;
      knobY = dy * inv;
    }
    stickKnob.style.transform = `translate3d(${knobX.toFixed(1)}px, ${knobY.toFixed(1)}px, 0px)`;
    stickZone.classList.toggle('is-sprint', s.magnitude > STICK_SPRINT_THRESHOLD);
  }

  registerListener(stickZone, 'pointerdown', (ev: Event) => {
    const e = ev as PointerEvent;
    if (!state.touchActive) return;
    e.preventDefault();
    e.stopPropagation();
    callbacks.onResumeAudio();
    if (state.stick.active) return;

    const rect = stickBase.getBoundingClientRect();
    state.stick.active = true;
    state.stick.pointerId = e.pointerId;
    state.stick.originX = rect.left + rect.width * 0.5;
    state.stick.originY = rect.top + rect.height * 0.5;
    stickZone.classList.add('is-active');
    updateStickFromPoint(e.clientX, e.clientY);
  });

  // Canvas center touch-look gesture (isolated pointerId)
  registerListener(canvasContainer, 'pointerdown', (ev: Event) => {
    const e = ev as PointerEvent;
    if (!state.touchActive) return;
    if (state.lookPointerId !== -1) return;
    if (e.pointerId === state.stick.pointerId) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target !== canvasContainer && target.tagName !== 'CANVAS') return;

    callbacks.onResumeAudio();
    state.lookPointerId = e.pointerId;
    state.lastLookX = e.clientX;
    state.lastLookY = e.clientY;
  });

  // Global move / up / cancel routing keyed by pointerId
  registerListener(window, 'pointermove', (ev: Event) => {
    const e = ev as PointerEvent;
    if (!state.touchActive) return;
    if (state.stick.active && e.pointerId === state.stick.pointerId) {
      e.preventDefault();
      updateStickFromPoint(e.clientX, e.clientY);
      return;
    }
    if (state.lookPointerId !== -1 && e.pointerId === state.lookPointerId) {
      const dx = e.clientX - state.lastLookX;
      const dy = e.clientY - state.lastLookY;
      state.lastLookX = e.clientX;
      state.lastLookY = e.clientY;
      state.actions.lookYawDelta += dx * LOOK_YAW_SENSITIVITY;
      state.actions.lookPitchDelta += dy * LOOK_PITCH_SENSITIVITY;
    }
  }, { passive: false });

  function handlePointerEnd(ev: Event): void {
    const e = ev as PointerEvent;
    const pid = e.pointerId;

    if (state.stick.active && pid === state.stick.pointerId) {
      resetStick();
    }
    if (pid === state.lookPointerId) {
      state.lookPointerId = -1;
    }
    if (pid === harpoonReelPointerId) {
      releaseHarpoonReel();
    }
    for (let i = 0; i < holdBindings.length; i++) {
      const b = holdBindings[i];
      if (b.pointerId === pid) {
        b.pointerId = -1;
        b.el.classList.remove('is-pressed');
        b.setHeld(false);
      }
    }
  }

  registerListener(window, 'pointerup', handlePointerEnd);
  registerListener(window, 'pointercancel', handlePointerEnd);
  registerListener(window, 'blur', resetAllActivePointers);
  registerListener(document, 'visibilitychange', () => {
    if (document.hidden) {
      resetAllActivePointers();
    }
  });

  // Bind LUX controls
  bindHoldButton(gasUi.btn, (held) => {
    state.actions.throttleHeld = held;
  });
  bindHoldButton(driftUi.btn, (held) => {
    state.actions.driftHeld = held;
  });
  bindHoldButton(nitroUi.btn, (held) => {
    state.actions.nitroHeld = held;
  });
  bindTapButton(rideUi.btn, () => {
    state.actions.rideModeToggleQueued = true;
  });
  bindTapButton(cutUi.btn, () => {
    state.actions.harpoonReleaseQueued = true;
  });

  // Smart HARPOON button: tap fires when stowed, hold reels when latched
  registerListener(harpoonUi.btn, 'pointerdown', (ev: Event) => {
    const e = ev as PointerEvent;
    if (!state.touchActive) return;
    e.preventDefault();
    e.stopPropagation();
    callbacks.onResumeAudio();
    harpoonUi.btn.classList.add('is-pressed');
    if (harpoonMode === HARPOON_MODE_LATCHED) {
      if (harpoonReelPointerId === -1) {
        harpoonReelPointerId = e.pointerId;
        state.actions.harpoonReelHeld = true;
      }
    } else {
      state.actions.harpoonFireQueued = true;
    }
    pulseHaptic(HAPTIC_TAP_MS);
  });

  registerListener(harpoonUi.btn, 'pointerup', (ev: Event) => {
    const e = ev as PointerEvent;
    if (e.pointerId === harpoonReelPointerId) {
      releaseHarpoonReel();
    } else if (harpoonMode !== HARPOON_MODE_LATCHED) {
      harpoonUi.btn.classList.remove('is-pressed');
    }
  });

  registerListener(harpoonUi.btn, 'pointercancel', (ev: Event) => {
    const e = ev as PointerEvent;
    if (e.pointerId === harpoonReelPointerId) {
      releaseHarpoonReel();
    } else if (harpoonMode !== HARPOON_MODE_LATCHED) {
      harpoonUi.btn.classList.remove('is-pressed');
    }
  });
  registerListener(harpoonUi.btn, 'pointerleave', () => {
    if (harpoonReelPointerId === -1) {
      harpoonUi.btn.classList.remove('is-pressed');
    }
  });

  // Bind VANE controls
  bindTapButton(strikeUi.btn, () => {
    state.actions.lightAttackQueued = true;
  });
  bindTapButton(heavyUi.btn, () => {
    state.actions.heavyAttackQueued = true;
  });
  bindTapButton(dodgeUi.btn, () => {
    state.actions.dodgeQueued = true;
  });
  bindTapButton(parryUi.btn, () => {
    state.actions.parryQueued = true;
  });
  bindTapButton(sightUi.btn, () => {
    state.actions.witchSightQueued = true;
  });
  bindTapButton(sign1Ui.btn, () => {
    state.actions.sign1Queued = true;
  });
  bindTapButton(sign2Ui.btn, () => {
    state.actions.sign2Queued = true;
  });
  bindTapButton(sign3Ui.btn, () => {
    state.actions.sign3Queued = true;
  });
  bindTapButton(sign4Ui.btn, () => {
    state.actions.sign4Queued = true;
  });

  // Bind shared persistent controls
  bindTapButton(swapUi.btn, () => {
    callbacks.onHotSwap();
  });
  bindTapButton(contextUi.btn, () => {
    if (contextMode === CONTEXT_HIJACK) {
      state.actions.interactQueued = true;
    } else if (contextMode === CONTEXT_PREP) {
      callbacks.onQuickPrep();
    }
  });

  const coarseMedia =
    typeof window.matchMedia === 'function' ? window.matchMedia('(pointer: coarse)') : null;

  function detectAutoTouch(): boolean {
    const isCoarse = coarseMedia !== null && coarseMedia.matches;
    const hasTouchPoints = typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0;
    const narrowViewport = window.innerWidth <= 900;
    return isCoarse || hasTouchPoints || narrowViewport;
  }

  function syncViewportAndMode(): void {
    state.isCompactViewport = window.innerWidth <= 900 || window.innerHeight <= 520;
    state.isPortrait = window.innerHeight > window.innerWidth;

    const nextActive =
      state.scheme === 'AUTO' ? detectAutoTouch() : state.scheme === 'TOUCH';
    const changed = nextActive !== state.touchActive;
    state.touchActive = nextActive;

    document.body.classList.toggle('lh-touch-active', nextActive);
    root.classList.toggle('is-touch-active', nextActive);
    root.classList.toggle('is-compact', state.isCompactViewport);
    root.classList.toggle('is-portrait', state.isPortrait);

    if (changed && !nextActive) {
      resetAllActivePointers();
    }
  }

  registerListener(window, 'resize', syncViewportAndMode);
  registerListener(window, 'orientationchange', syncViewportAndMode);
  if (coarseMedia && typeof coarseMedia.addEventListener === 'function') {
    registerListener(coarseMedia, 'change', syncViewportAndMode);
  }

  syncViewportAndMode();

  function updateSignVisual(
    ui: {
      btn: HTMLButtonElement;
      fillEl: HTMLSpanElement;
      badgeEl: HTMLSpanElement;
      readyClass: string;
      lastTenths: number;
    },
    cooldownSec: number,
    maxCooldownSec: number
  ): void {
    const safeCd = Number.isFinite(cooldownSec) && cooldownSec > 0 ? cooldownSec : 0;
    const tenths = Math.min(300, Math.ceil(safeCd * 10));
    if (tenths === ui.lastTenths) return;
    ui.lastTenths = tenths;

    if (tenths <= 0) {
      ui.btn.classList.remove('is-cooldown');
      ui.btn.classList.add(ui.readyClass);
      ui.badgeEl.hidden = true;
      ui.fillEl.style.transform = SCALE_Y_CACHE[0];
    } else {
      ui.btn.classList.add('is-cooldown');
      ui.btn.classList.remove(ui.readyClass);
      ui.badgeEl.hidden = false;
      ui.badgeEl.textContent = CD_LABEL_CACHE[tenths];
      const safeMax = Number.isFinite(maxCooldownSec) && maxCooldownSec > 0.1 ? maxCooldownSec : 1;
      const pctIdx = Math.min(100, Math.max(0, Math.round((safeCd / safeMax) * 100)));
      ui.fillEl.style.transform = SCALE_Y_CACHE[pctIdx];
    }
  }

  function update(world: WorldState): void {
    const modalOpen = world.moralChoiceOpen || world.reefBones.open;
    if (modalOpen !== lastModalOpen) {
      lastModalOpen = modalOpen;
      root.classList.toggle('is-modal-open', modalOpen);
      if (modalOpen) {
        resetAllActivePointers();
      }
    }

    const protagonist = world.activeProtagonist;
    if (protagonist !== lastProtagonist) {
      // Clear held actions for the cluster we are leaving to avoid stuck controls
      state.actions.throttleHeld = false;
      state.actions.driftHeld = false;
      state.actions.nitroHeld = false;
      releaseHarpoonReel();
      for (let i = 0; i < holdBindings.length; i++) {
        const b = holdBindings[i];
        b.pointerId = -1;
        b.el.classList.remove('is-pressed');
      }

      lastProtagonist = protagonist;
      const isLux = protagonist === 'LUX';
      clusterLux.hidden = !isLux;
      clusterVane.hidden = isLux;
      swapUi.subEl.textContent = isLux ? 'VANE' : 'LUX';
      hintN.textContent = isLux ? 'GAS' : 'FWD';
      hintS.textContent = isLux ? 'BRK' : 'BACK';
    }

    // Contextual PREP / HIJACK pill
    let nextContext = CONTEXT_NONE;
    if (world.quest.beastSlain && !world.quest.tankerHijacked) {
      nextContext = CONTEXT_HIJACK;
    } else if (world.quest.phase === 'ACT1_FORENSIC_PREP') {
      nextContext = CONTEXT_PREP;
    }
    if (nextContext !== lastContextMode) {
      lastContextMode = nextContext;
      contextMode = nextContext;
      if (nextContext === CONTEXT_NONE) {
        contextUi.btn.hidden = true;
        contextUi.btn.classList.remove('is-prep');
        contextUi.btn.classList.remove('is-hijack');
      } else if (nextContext === CONTEXT_HIJACK) {
        contextUi.btn.hidden = false;
        contextUi.labelEl.textContent = 'HIJACK';
        contextUi.btn.classList.remove('is-prep');
        contextUi.btn.classList.add('is-hijack');
      } else {
        contextUi.btn.hidden = false;
        contextUi.labelEl.textContent = 'PREP';
        contextUi.btn.classList.remove('is-hijack');
        contextUi.btn.classList.add('is-prep');
      }
    }

    if (protagonist === 'LUX') {
      const hs = world.harpoon.status;
      let nextHarpoon = HARPOON_MODE_STOWED;
      if (hs === 'LATCHED_PLATE' || hs === 'LATCHED_BEAST' || hs === 'LATCHED_PILLAR') {
        nextHarpoon = HARPOON_MODE_LATCHED;
      } else if (hs === 'FLYING' || hs === 'RETRACTING') {
        nextHarpoon = HARPOON_MODE_FLYING;
      }

      if (nextHarpoon !== lastHarpoonMode) {
        lastHarpoonMode = nextHarpoon;
        harpoonMode = nextHarpoon;
        if (nextHarpoon === HARPOON_MODE_LATCHED) {
          harpoonUi.labelEl.textContent = 'REEL';
          harpoonUi.subEl.textContent = 'HOLD';
          harpoonUi.btn.classList.remove('is-flying');
          harpoonUi.btn.classList.add('is-latched');
          cutUi.btn.hidden = false;
        } else if (nextHarpoon === HARPOON_MODE_FLYING) {
          harpoonUi.labelEl.textContent = 'CABLE';
          harpoonUi.subEl.textContent = 'LIVE';
          harpoonUi.btn.classList.remove('is-latched');
          harpoonUi.btn.classList.add('is-flying');
          cutUi.btn.hidden = true;
          releaseHarpoonReel();
        } else {
          harpoonUi.labelEl.textContent = 'HARPOON';
          harpoonUi.subEl.textContent = 'FIRE';
          harpoonUi.btn.classList.remove('is-latched');
          harpoonUi.btn.classList.remove('is-flying');
          cutUi.btn.hidden = true;
          releaseHarpoonReel();
        }
      }

      const rideMode = world.rig.rideMode;
      if (rideMode !== lastRideMode) {
        lastRideMode = rideMode;
        const isCoral = rideMode === 'CORAL_DUNE';
        rideUi.subEl.textContent = isCoral ? 'CORAL' : 'ASPH';
        rideUi.btn.classList.toggle('is-coral', isCoral);
      }
    } else {
      const st = world.stalker;
      const tuning = world.tuning;
      updateSignVisual(sign1Ui, st.signCooldowns.ARC_SNAP, tuning.signCooldownArcSnapSec);
      updateSignVisual(sign2Ui, st.signCooldowns.SLAG_FLARE, tuning.signCooldownSlagFlareSec);
      updateSignVisual(sign3Ui, st.signCooldowns.KINETIC_WARD, tuning.signCooldownKineticWardSec);
      updateSignVisual(sign4Ui, st.signCooldowns.SIREN_HEX, tuning.signCooldownSirenHexSec);

      const wardActive = st.kineticWardCharges > 0;
      if (wardActive !== lastWardActive) {
        lastWardActive = wardActive;
        sign3Ui.btn.classList.toggle('is-ward-active', wardActive);
      }

      if (st.witchSightActive !== lastWitchSight) {
        lastWitchSight = st.witchSightActive;
        sightUi.btn.classList.toggle('is-pressed', st.witchSightActive);
      }

      if (st.berserkActive !== lastBerserk) {
        lastBerserk = st.berserkActive;
        strikeUi.btn.classList.toggle('is-berserk', st.berserkActive);
        heavyUi.btn.classList.toggle('is-berserk', st.berserkActive);
      }
    }
  }

  function setTouchMode(enabled: boolean): void {
    state.scheme = enabled ? 'TOUCH' : 'DESKTOP';
    syncViewportAndMode();
  }

  function toggleTouchMode(): boolean {
    setTouchMode(!state.touchActive);
    return state.touchActive;
  }

  function dispose(): void {
    resetAllActivePointers();
    for (let i = 0; i < cleanupFns.length; i++) {
      cleanupFns[i]();
    }
    cleanupFns.length = 0;
    document.body.classList.remove('lh-touch-active');
    if (root.parentElement) {
      root.parentElement.removeChild(root);
    }
  }

  return {
    state,
    update,
    toggleTouchMode,
    setTouchMode,
    dispose
  };
}
