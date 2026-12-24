import type { WorldState } from '../../contracts';

export interface SynthAudioController {
  resume: () => void;
  toggleMute: () => boolean;
  update: (world: WorldState, dt: number) => void;
  dispose: () => void;
}

export function createSynthAudio(): SynthAudioController {
  let ctx: AudioContext | null = null;
  let masterGain: GainNode | null = null;
  let engineOsc: OscillatorNode | null = null;
  let engineGain: GainNode | null = null;
  let engineFilter: BiquadFilterNode | null = null;
  let toxFilter: BiquadFilterNode | null = null;
  let windGain: GainNode | null = null;
  let muted = false;
  let heartbeatTimer = 0;
  let lastLightning = 0;

  function ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (ctx) return ctx;
    const AudioCtor =
      'AudioContext' in window
        ? window.AudioContext
        : 'webkitAudioContext' in window
          ? (window as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
          : undefined;
    if (!AudioCtor) return null;

    try {
      ctx = new AudioCtor();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.28;

      toxFilter = ctx.createBiquadFilter();
      toxFilter.type = 'lowpass';
      toxFilter.frequency.value = 18000;
      toxFilter.connect(masterGain);
      masterGain.connect(ctx.destination);

      engineOsc = ctx.createOscillator();
      engineOsc.type = 'sawtooth';
      engineOsc.frequency.value = 48;
      engineFilter = ctx.createBiquadFilter();
      engineFilter.type = 'lowpass';
      engineFilter.frequency.value = 320;
      engineGain = ctx.createGain();
      engineGain.gain.value = 0.0;
      engineOsc.connect(engineFilter);
      engineFilter.connect(engineGain);
      engineGain.connect(toxFilter);
      engineOsc.start();

      // Storm wind / tire spray pink-ish noise buffer
      const bufSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let b0 = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.94 * b0 + white * 0.06;
        data[i] = b0 * 2.4;
      }
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 420;
      windGain = ctx.createGain();
      windGain.gain.value = 0.0;
      noiseSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(toxFilter);
      noiseSrc.start();

      return ctx;
    } catch (err) {
      console.warn('Web Audio init skipped:', err);
      return null;
    }
  }

  function playTone(freqStart: number, freqEnd: number, durationSec: number, gainPeak: number, type: OscillatorType): void {
    if (!ctx || !toxFilter || muted || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + durationSec);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    osc.connect(g);
    g.connect(toxFilter);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  function consumeAudioEvents(world: WorldState): void {
    if (!ctx || muted || ctx.state !== 'running') return;
    const bus = world.events;
    const start = (bus.head - bus.count + bus.capacity) % bus.capacity;
    for (let i = 0; i < bus.count; i++) {
      const ev = bus.events[(start + i) % bus.capacity];
      switch (ev.type) {
        case 'HARPOON_FIRED':
          playTone(280, 90, 0.16, 0.25, 'sawtooth');
          break;
        case 'HARPOON_LATCHED':
          playTone(540, 140, 0.11, 0.22, 'triangle');
          break;
        case 'ARMOR_PLATE_RIPPED':
          playTone(150, 38, 0.34, 0.45, 'sawtooth');
          break;
        case 'MELEE_HIT':
          playTone(190, 52, 0.14, 0.34, 'square');
          break;
        case 'PARRY_SUCCESS':
          playTone(980, 620, 0.24, 0.28, 'sine');
          break;
        case 'PERFECT_DODGE':
          playTone(420, 840, 0.12, 0.18, 'sine');
          break;
        case 'SIGN_CAST':
          playTone(320, 740, 0.22, 0.22, 'triangle');
          break;
        case 'HOT_SWAP':
          playTone(300, 600, 0.14, 0.16, 'sine');
          break;
        case 'BEAST_DISMEMBERED':
        case 'BEAST_SLAIN':
          playTone(140, 30, 0.48, 0.42, 'sawtooth');
          break;
        case 'TANKER_HIJACKED':
          playTone(440, 660, 0.35, 0.26, 'sawtooth');
          break;
        default:
          break;
      }
    }
  }

  return {
    resume(): void {
      const c = ensureContext();
      if (c && c.state === 'suspended') {
        void c.resume();
      }
    },
    toggleMute(): boolean {
      muted = !muted;
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(muted ? 0 : 0.28, ctx.currentTime, 0.04);
      }
      return muted;
    },
    update(world: WorldState, dt: number): void {
      if (!ctx || !engineOsc || !engineGain || !engineFilter || !windGain || !toxFilter) {
        return;
      }
      if (ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const mph = world.rig.speedMph;
      const rpmPitch = 42 + mph * 1.45 + (world.rig.nitroActive ? 38 : 0);
      engineOsc.frequency.setTargetAtTime(rpmPitch, now, 0.05);
      engineFilter.frequency.setTargetAtTime(world.rig.nitroActive ? 880 : 280 + mph * 4, now, 0.08);
      const targetEngineGain = world.activeProtagonist === 'LUX' ? 0.18 + Math.min(0.14, mph * 0.001) : 0.06;
      engineGain.gain.setTargetAtTime(targetEngineGain, now, 0.08);

      const windTarget = 0.05 + world.weather.stormIntensity * 0.22 + (world.rig.drifting ? 0.14 : 0);
      windGain.gain.setTargetAtTime(windTarget, now, 0.12);

      // Toxicity >75% muffled low-pass sweep + heartbeat
      const cutoff = world.stalker.berserkActive
        ? 950 - world.stalker.hudWarpIntensity * 450
        : 18000;
      toxFilter.frequency.setTargetAtTime(cutoff, now, 0.15);

      if (world.stalker.berserkActive) {
        heartbeatTimer -= dt;
        if (heartbeatTimer <= 0) {
          playTone(68, 38, 0.12, 0.28, 'sine');
          heartbeatTimer = 0.72;
        }
      }

      if (world.weather.lightningFlash > 0.7 && lastLightning <= 0.7) {
        playTone(95, 28, 0.55, 0.35, 'sawtooth');
      }
      lastLightning = world.weather.lightningFlash;

      consumeAudioEvents(world);
    },
    dispose(): void {
      if (ctx) {
        void ctx.close();
        ctx = null;
      }
    }
  };
}
