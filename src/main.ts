import './tweak-hud/styles.css';
import './mobile/touchControls.css';
import {
  FIXED_DT,
  FIXED_DT_MS,
  clearTouchQueuedActions,
  clamp,
  type FixedTickContext
} from '../contracts';
import { createSynthAudio } from './audio/synthAudio';
import { applyMobileInputToWorld, mountTouchControls } from './mobile/touchControls';
import { createSceneRenderer } from './render/sceneRenderer';
import { fireHarpoonAtTarget } from './rig';
import {
  commitMoralChoice,
  jumpToAct,
  loadLedgerIntoWorld,
  runQuickPrep,
  stepCausewayJob
} from './slice/causewayJob';
import { triggerHotSwap } from './stalker';
import { mountHudAndTweakUI } from './tweak-hud';
import { clearWorldFrameEvents, createInitialWorldState, stepWorldFixedTick } from './worldFactory';

const appRoot = document.getElementById('app');
if (!appRoot) {
  throw new Error('Missing #app container');
}

const world = createInitialWorldState();
loadLedgerIntoWorld(world);

const renderer = createSceneRenderer(appRoot, world);
const audio = createSynthAudio();

const keysHeld = new Set<string>();
let tickCounter = 0;

const touchControls = mountTouchControls(appRoot, {
  onResumeAudio: () => audio.resume(),
  onHotSwap: () => {
    audio.resume();
    triggerHotSwap(world, tickCounter);
  },
  onQuickPrep: () => {
    audio.resume();
    runQuickPrep(world, tickCounter);
  }
});

const hud = mountHudAndTweakUI(world, {
  onHotSwap: () => {
    audio.resume();
    triggerHotSwap(world, tickCounter);
  },
  onQuickPrep: () => {
    audio.resume();
    runQuickPrep(world, tickCounter);
  },
  onJumpAct: (act) => {
    audio.resume();
    jumpToAct(world, act, tickCounter);
    renderer.resetTemporalHistory();
  },
  onCommitMoralChoice: (outcome) => {
    audio.resume();
    commitMoralChoice(world, outcome, tickCounter);
  },
  onToggleMute: () => audio.toggleMute(),
  onResumeAudio: () => audio.resume(),
  onToggleTouchMode: () => touchControls.toggleTouchMode(),
  onCycleGraphicsQuality: () => renderer.cycleQualityTier()
});

function isTypingTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  const tag = el.tagName;
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') {
    const type = (el as HTMLInputElement).type;
    return type !== 'range' && type !== 'button';
  }
  return el.isContentEditable;
}

window.addEventListener('keydown', (e: KeyboardEvent) => {
  if (isTypingTarget(e.target)) return;
  audio.resume();

  const code = e.code;
  if (
    code === 'Tab' ||
    code === 'Space' ||
    code === 'ArrowUp' ||
    code === 'ArrowDown' ||
    code === 'ArrowLeft' ||
    code === 'ArrowRight'
  ) {
    e.preventDefault();
  }

  const firstPress = !keysHeld.has(code);
  keysHeld.add(code);
  if (!firstPress) return;

  switch (code) {
    case 'Tab':
      world.input.hotSwapPressed = true;
      break;
    case 'KeyF':
      fireHarpoonAtTarget(world);
      break;
    case 'KeyX':
      world.input.harpoonReleasePressed = true;
      break;
    case 'KeyC':
      world.input.rideHeightTogglePressed = true;
      break;
    case 'KeyV':
      world.input.witchSightTogglePressed = true;
      break;
    case 'KeyG':
      runQuickPrep(world, tickCounter);
      break;
    case 'KeyE':
      world.input.interactPressed = true;
      break;
    case 'KeyJ':
      world.input.lightAttackPressed = true;
      break;
    case 'KeyK':
      world.input.heavyAttackPressed = true;
      break;
    case 'KeyL':
    case 'Space':
      if (world.activeProtagonist === 'VANE') {
        world.input.dodgePressed = true;
      }
      break;
    case 'KeyQ':
      world.input.parryPressed = true;
      break;
    case 'KeyP': {
      const nextLabel = renderer.cycleQualityTier();
      const gfxBtn = document.getElementById('btn-gfx-tier');
      if (gfxBtn) gfxBtn.textContent = nextLabel;
      break;
    }
    case 'Digit1':
      world.input.sign1Pressed = true;
      break;
    case 'Digit2':
      world.input.sign2Pressed = true;
      break;
    case 'Digit3':
      world.input.sign3Pressed = true;
      break;
    case 'Digit4':
      world.input.sign4Pressed = true;
      break;
    default:
      break;
  }
});

window.addEventListener('keyup', (e: KeyboardEvent) => {
  keysHeld.delete(e.code);
});

window.addEventListener('pointerdown', (e: PointerEvent) => {
  if (e.pointerType === 'touch') return; // Touch combat/harpoon handled by touch clusters & canvas orbit
  audio.resume();
  if (e.target !== appRoot.querySelector('canvas')) return;
  if (world.activeProtagonist === 'VANE') {
    if (e.button === 0) world.input.lightAttackPressed = true;
    else if (e.button === 2) world.input.heavyAttackPressed = true;
  } else if (e.button === 0 || e.button === 2) {
    fireHarpoonAtTarget(world);
  }
});

window.addEventListener('contextmenu', (e: MouseEvent) => {
  if (e.target === appRoot.querySelector('canvas')) {
    e.preventDefault();
  }
});

window.addEventListener('resize', () => {
  renderer.resize(window.innerWidth, window.innerHeight);
});

window.addEventListener('orientationchange', () => {
  renderer.resize(window.innerWidth, window.innerHeight);
});

function pollHeldInputs(): void {
  const inp = world.input;
  const up = keysHeld.has('KeyW') || keysHeld.has('ArrowUp');
  const down = keysHeld.has('KeyS') || keysHeld.has('ArrowDown');
  const left = keysHeld.has('KeyA') || keysHeld.has('ArrowLeft');
  const right = keysHeld.has('KeyD') || keysHeld.has('ArrowRight');

  inp.throttle = up ? 1 : 0;
  inp.brake = down ? 1 : 0;
  inp.steer = (right ? 1 : 0) - (left ? 1 : 0);
  inp.handbrake = keysHeld.has('Space') && world.activeProtagonist === 'LUX';
  inp.nitro = keysHeld.has('ShiftLeft') || keysHeld.has('ShiftRight');
  inp.harpoonReelHeld = keysHeld.has('KeyR');

  inp.moveX = (right ? 1 : 0) - (left ? 1 : 0);
  inp.moveZ = (up ? 1 : 0) - (down ? 1 : 0);
  inp.sprint = keysHeld.has('ShiftLeft') || keysHeld.has('ShiftRight');

  // Merge capacitive multi-touch dual-stick & cluster input cleanly
  applyMobileInputToWorld(touchControls.state, inp, world.activeProtagonist);
  inp.throttle = clamp(inp.throttle, 0, 1);
  inp.brake = clamp(inp.brake, 0, 1);
  inp.steer = clamp(inp.steer, -1, 1);
}

// Read-only diagnostics handles for automated verification
Object.defineProperty(window, '__LEVIATHAN_WORLD__', {
  value: world,
  configurable: false,
  writable: false
});
Object.defineProperty(window, '__LEVIATHAN_MOBILE__', {
  value: touchControls.state,
  configurable: false,
  writable: false
});
Object.defineProperty(window, '__LEVIATHAN_GFX__', {
  value: renderer.getSettings(),
  configurable: false,
  writable: false
});

const tickCtx: FixedTickContext = {
  tick: 0,
  dt: FIXED_DT,
  dtMs: FIXED_DT_MS,
  elapsedSec: 0
};

let accumulator = 0;
let lastTime = performance.now();
let fpsFrames = 0;
let fpsTimer = 0;

function frame(now: number): void {
  const rawDt = Math.min(0.1, Math.max(0, (now - lastTime) * 0.001));
  lastTime = now;

  pollHeldInputs();
  accumulator += rawDt;

  let steps = 0;
  while (accumulator >= FIXED_DT && steps < 4) {
    tickCounter++;
    tickCtx.tick = tickCounter;
    tickCtx.elapsedSec = tickCounter * FIXED_DT;

    if (steps === 0 && touchControls.state.actions.harpoonFireQueued) {
      fireHarpoonAtTarget(world);
    }

    const t0 = performance.now();
    stepWorldFixedTick(world, tickCtx);
    stepCausewayJob(world, FIXED_DT, tickCounter);
    world.perfFixedTickMs = world.perfFixedTickMs * 0.85 + (performance.now() - t0) * 0.15;

    audio.update(world, FIXED_DT);
    clearWorldFrameEvents(world);

    if (steps === 0) {
      clearTouchQueuedActions(touchControls.state.actions);
    }

    accumulator -= FIXED_DT;
    steps++;
  }

  renderer.render(world, rawDt);

  fpsFrames++;
  fpsTimer += rawDt;
  if (fpsTimer >= 0.4) {
    world.perfFps = Math.round(fpsFrames / fpsTimer);
    world.perfFrameMs = (fpsTimer / Math.max(1, fpsFrames)) * 1000;
    fpsFrames = 0;
    fpsTimer = 0;
  }

  touchControls.update(world);
  hud.update(world);
  requestAnimationFrame(frame);
}

renderer.resize(window.innerWidth, window.innerHeight);
requestAnimationFrame(frame);
