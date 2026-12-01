/**
 * Cinematic Horror / Dark Sci-Fi Thriller Terminal Sound Engine
 * Synthesized in real time via Web Audio API (zero external audio files).
 */

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

interface DroneNodes {
  osc1: OscillatorNode;
  osc2: OscillatorNode;
  subOsc: OscillatorNode;
  lfo: OscillatorNode;
  masterGain: GainNode;
}

class TerminalAudioEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private noiseBuffer: AudioBuffer | null = null;
  private drone: DroneNodes | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as AudioWindow).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.4); // 400ms buffer for impacts & clicks
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stopAmbience(0.15);
    }
  }

  public isLocked(): boolean {
    const ctx = this.getContext();
    return !ctx || ctx.state === 'suspended';
  }

  public async unlock(): Promise<boolean> {
    const ctx = this.getContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    return ctx.state === 'running';
  }

  private canPlay(): AudioContext | null {
    if (this.muted) return null;
    const ctx = this.getContext();
    if (!ctx) return null;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
      return null;
    }
    return ctx;
  }

  /** Continuous dark horror/thriller sub-bass tension drone */
  public startAmbience(): void {
    const ctx = this.canPlay();
    if (!ctx || this.drone) return;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.065, now + 0.9);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(175, now);
    lowpass.Q.setValueAtTime(2.5, now);

    // Subtle breathing LFO modulating filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.28, now);
    lfoGain.gain.setValueAtTime(55, now);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);

    // Eerie detuned dark oscillators + deep sub
    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(55, now); // A1

    const osc2 = ctx.createOscillator();
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(56.4, now); // slow ominous beating

    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(38.89, now); // Eb1 eerie tritone sub undertone

    osc1.connect(lowpass);
    osc2.connect(lowpass);
    subOsc.connect(masterGain);
    lowpass.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    subOsc.start(now);
    lfo.start(now);

    this.drone = { osc1, osc2, subOsc, lfo, masterGain };
  }

  public stopAmbience(fadeSec = 0.45): void {
    if (!this.drone || !this.ctx) return;
    const { osc1, osc2, subOsc, lfo, masterGain } = this.drone;
    this.drone = null;

    const now = this.ctx.currentTime;
    try {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);

      const stopAt = now + fadeSec + 0.05;
      osc1.stop(stopAt);
      osc2.stop(stopAt);
      subOsc.stop(stopAt);
      lfo.stop(stopAt);
    } catch {
      // ignore already stopped nodes
    }
  }

  /** Phase 1: Movie-trailer sub-impact boom + eerie metallic horror shimmer */
  public playStartup(): void {
    const ctx = this.canPlay();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Deep cinematic sub-drop boom
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(115, now);
    sub.frequency.exponentialRampToValueAtTime(30, now + 0.75);

    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.exponentialRampToValueAtTime(0.18, now + 0.025);
    subGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.85);

    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.9);

    // 2. Dark air-burst noise whoosh
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const nFilter = ctx.createBiquadFilter();
    nFilter.type = 'lowpass';
    nFilter.frequency.setValueAtTime(650, now);
    nFilter.frequency.exponentialRampToValueAtTime(90, now + 0.35);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.09, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    noise.connect(nFilter);
    nFilter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.38);

    // 3. Eerie horror tritone glass whisper
    [587.33, 830.61].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + 0.04);

      gain.gain.setValueAtTime(0.0001, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.018, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0003, now + 0.75);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + 0.04);
      osc.stop(now + 0.78);
    });
  }

  /** Dark tactile mechanical keyboard switch + ominous low cabinet thump */
  public playKeyClick(isSpace = false): void {
    const ctx = this.canPlay();
    if (!ctx) return;

    const now = ctx.currentTime;
    const jitter = 0.9 + Math.random() * 0.2;

    // Tactile switch transient
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime((isSpace ? 1150 : 1950) * jitter, now);
    filter.Q.setValueAtTime(2.6, now);

    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(isSpace ? 0.085 : 0.07, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

    noise.connect(filter);
    filter.connect(clickGain);
    clickGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.022);

    // Deep hollow key thock
    const osc = ctx.createOscillator();
    const thockGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime((isSpace ? 105 : 135) * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.032);

    thockGain.gain.setValueAtTime(isSpace ? 0.065 : 0.048, now);
    thockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(thockGain);
    thockGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.038);
  }

  /** Heavy relay Enter clack + low sub pulse */
  public playEnterKey(): void {
    const ctx = this.canPlay();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.08);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  /** Subtle haunted CRT telemetry tick during rapid status output */
  public playDataTick(): void {
    const ctx = this.canPlay();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1350 + Math.random() * 350, now);

    osc.frequency.setValueAtTime(620 + Math.random() * 180, now);

    gain.gain.setValueAtTime(0.011, now);
    gain.gain.exponentialRampToValueAtTime(0.0004, now + 0.014);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.016);
  }

  /** [INFO] — Eerie movie sonar/radar echo ping */
  public playInfo(): void {
    const ctx = this.canPlay();
    if (!ctx) return;

    const now = ctx.currentTime;
    const echoes = [
      { delay: 0, gain: 0.042, freq: 880 },
      { delay: 0.14, gain: 0.018, freq: 874 },
      { delay: 0.28, gain: 0.007, freq: 868 },
    ];

    echoes.forEach(({ delay, gain: peak, freq }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const t = now + delay;
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.96, t + 0.12);

      g.gain.setValueAtTime(0.0005, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0004, t + 0.16);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }

  /** [OK] / Module — Dark thriller synth lock-in stab */
  public playOk(): void {
    const ctx = this.canPlay();
    if (!ctx) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(280, now + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.exponentialRampToValueAtTime(0.036, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.16);

    filter.connect(gain);
    gain.connect(ctx.destination);

    // Dark minor third interval
    [220, 261.63].forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 0.18);
    });
  }

  /** [SUCCESS] / Finale — Cinematic dark trailer braam + eerie high resonance */
  public playSuccess(): void {
    const ctx = this.canPlay();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Dark cinema braam (detuned low brassy sawtooths through sweeping filter)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(140, now);
    filter.frequency.exponentialRampToValueAtTime(1150, now + 0.18);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.85);
    filter.Q.setValueAtTime(3.0, now);

    const braamGain = ctx.createGain();
    braamGain.gain.setValueAtTime(0.0005, now);
    braamGain.gain.exponentialRampToValueAtTime(0.07, now + 0.06);
    braamGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.92);

    filter.connect(braamGain);
    braamGain.connect(ctx.destination);

    [55, 55.4, 110, 164.81].forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 0.95);
    });

    // 2. High crystalline dark-heroic chime
    [440, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.08;
      osc.frequency.setValueAtTime(freq, t);

      g.gain.setValueAtTime(0.0005, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0004, t + 0.65);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.68);
    });
  }

  /** Phase 5: Horror power-down sub sweep into the homepage */
  public playExit(): void {
    this.stopAmbience(0.35);

    const ctx = this.canPlay();
    if (!ctx) return;

    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.45);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.48);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);
  }
}

export const terminalAudio = new TerminalAudioEngine();
