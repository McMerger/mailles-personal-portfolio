import type { Stop } from '../data/portfolio';

/**
 * Muted-by-default FM receiver audio engine playing real, curated CC0 / CC BY /
 * CC BY-SA shoegaze, ambient guitar, acoustic dusk, and velvet neo-soul recordings.
 *
 * - Zero audio files fetched and zero AudioContext created until user opt-in.
 * - Smooth Web Audio crossfades (1.1s) between bay tracks with a brief, subtle
 *   analog FM air sweep when changing stations.
 * - Gentle stereo look-around panning + AFTERLIGHT 3D vinyl turntable pause sync.
 * - Automatically fades down when the browser tab is hidden.
 */

interface TrackSlot {
  el: HTMLAudioElement;
  gain: GainNode;
  src: string;
  pauseTimer?: number;
}

class ObservatorySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private toneFilter: BiquadFilterNode | null = null;
  private panner: StereoPannerNode | null = null;
  private slots = new Map<string, TrackSlot>();

  private currentSrc: string | null = null;
  private activeStop: Stop | null = null;
  private enabled = false;
  private turntableSpinning = true;
  private volume = 0.7;
  private visBound = false;

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();

    // Subtle analog mastering warmth + transparent peak protection
    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.value = 18000;
    toneFilter.Q.value = 0.55;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 16;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.012;
    compressor.release.value = 0.25;

    const panner = ctx.createStereoPanner();
    panner.pan.value = 0;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    toneFilter.connect(compressor);
    compressor.connect(panner);
    panner.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.toneFilter = toneFilter;
    this.panner = panner;
    this.masterGain = masterGain;

    if (!this.visBound) {
      this.visBound = true;
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx || !this.masterGain || !this.enabled) return;
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(
          document.hidden ? 0.0001 : 0.68 * this.volume,
          now,
          0.25
        );
      });
    }
  }

  private getOrCreateSlot(src: string): TrackSlot | null {
    if (!this.ctx || !this.toneFilter) return null;
    const existing = this.slots.get(src);
    if (existing) return existing;

    const el = new Audio(src);
    el.loop = true;
    el.preload = 'auto';
    el.crossOrigin = 'anonymous';

    const source = this.ctx.createMediaElementSource(el);
    const gain = this.ctx.createGain();
    gain.gain.value = 0.0001;

    source.connect(gain);
    gain.connect(this.toneFilter);

    const slot: TrackSlot = { el, gain, src };
    this.slots.set(src, slot);
    return slot;
  }

  private playTuningAir() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.2);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(700, now);
    bp.frequency.exponentialRampToValueAtTime(1950, now + 0.18);
    bp.Q.value = 2.4;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.032, now + 0.05);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

    src.connect(bp).connect(env).connect(this.masterGain);
    src.start(now);
  }

  private isPausedByTurntable(): boolean {
    return this.activeStop?.id === 'afterlight' && !this.turntableSpinning;
  }

  private crossfadeTo(stop: Stop, withGlide: boolean) {
    if (!this.ctx || !this.toneFilter) return;
    const now = this.ctx.currentTime;
    const nextSrc = stop.audio.src;
    const nextGainTarget = stop.audio.gain;
    const paused = this.isPausedByTurntable();

    if (this.currentSrc && this.currentSrc !== nextSrc) {
      const prevSlot = this.slots.get(this.currentSrc);
      if (prevSlot) {
        if (prevSlot.pauseTimer) window.clearTimeout(prevSlot.pauseTimer);
        prevSlot.gain.gain.cancelScheduledValues(now);
        prevSlot.gain.gain.setTargetAtTime(0.0001, now, 0.34);
        prevSlot.pauseTimer = window.setTimeout(() => {
          if (this.currentSrc !== prevSlot.src || !this.enabled) {
            prevSlot.el.pause();
          }
        }, 1250);
      }
      if (withGlide) {
        this.playTuningAir();
      }
    }

    const slot = this.getOrCreateSlot(nextSrc);
    if (!slot) return;
    if (slot.pauseTimer) {
      window.clearTimeout(slot.pauseTimer);
      slot.pauseTimer = undefined;
    }

    this.currentSrc = nextSrc;

    // Gentle low-pass warm sweep when switching bays or pausing the AFTERLIGHT turntable
    this.toneFilter.frequency.cancelScheduledValues(now);
    if (paused) {
      this.toneFilter.frequency.setTargetAtTime(340, now, 0.2);
      slot.gain.gain.cancelScheduledValues(now);
      slot.gain.gain.setTargetAtTime(0.0001, now, 0.25);
      slot.pauseTimer = window.setTimeout(() => {
        if (this.isPausedByTurntable()) slot.el.pause();
      }, 700);
      return;
    }

    if (withGlide) {
      this.toneFilter.frequency.setTargetAtTime(1400, now, 0.08);
      this.toneFilter.frequency.setTargetAtTime(18000, now + 0.18, 0.45);
    } else {
      this.toneFilter.frequency.setTargetAtTime(18000, now, 0.2);
    }

    slot.gain.gain.cancelScheduledValues(now);
    slot.gain.gain.setTargetAtTime(nextGainTarget, now, withGlide ? 0.42 : 0.32);
    void slot.el.play().catch(() => {
      // Browser autoplay restriction ignored gracefully until next interaction
    });
  }

  public async setEnabled(next: boolean, stop: Stop, volume = this.volume) {
    this.enabled = next;
    this.volume = volume;
    this.activeStop = stop;

    if (next) {
      this.ensureContext();
      if (!this.ctx || !this.masterGain) return;
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.68 * this.volume, now, 0.35);
      this.crossfadeTo(stop, false);
    } else if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.22);
      this.slots.forEach((slot) => {
        if (slot.pauseTimer) window.clearTimeout(slot.pauseTimer);
        slot.pauseTimer = window.setTimeout(() => {
          if (!this.enabled) slot.el.pause();
        }, 750);
      });
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.68 * this.volume, now, 0.08);
  }

  public setTurntableSpinning(spinning: boolean) {
    this.turntableSpinning = spinning;
    if (!this.enabled || !this.activeStop || this.activeStop.id !== 'afterlight') return;
    this.crossfadeTo(this.activeStop, false);
  }

  public tuneToStop(stop: Stop, withGlide = true) {
    const prevSrc = this.currentSrc;
    this.activeStop = stop;
    if (!this.enabled || !this.ctx) return;
    this.crossfadeTo(stop, withGlide && prevSrc !== stop.audio.src);
  }

  public setLookPan(normalizedYaw: number) {
    if (!this.enabled || !this.ctx || !this.panner) return;
    const clamped = Math.max(-0.28, Math.min(0.28, normalizedYaw * 0.28));
    this.panner.pan.setTargetAtTime(clamped, this.ctx.currentTime, 0.14);
  }
}

export const soundEngine = new ObservatorySoundEngine();
