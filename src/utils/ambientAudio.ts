/**
 * Lightweight Web Audio API ambient soundbed and tactile button click engine.
 * Always disabled by default and only started after an explicit user click.
 */

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private oscillators: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  public start(): boolean {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return false;

      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      if (this.isPlaying && this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.028, ctx.currentTime, 0.35);
        return true;
      }

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.028, ctx.currentTime + 1.2);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, ctx.currentTime);
      filter.Q.setValueAtTime(0.6, ctx.currentTime);

      // Slow subtle filter breathing LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
      lfoGain.gain.setValueAtTime(75, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      // Warm, quiet open fifth chord (D2 + A2 + F#3) at very low volume
      const freqs = [110, 164.81, 220];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime(idx === 1 ? -4 : idx === 2 ? 3 : 0, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.55 : idx === 1 ? 0.25 : 0.14, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        return osc;
      });

      filter.connect(master);
      master.connect(ctx.destination);

      this.masterGain = master;
      this.oscillators = oscs;
      this.lfo = lfo;
      this.isPlaying = true;
      return true;
    } catch {
      return false;
    }
  }

  public stop(): void {
    try {
      if (!this.ctx || !this.masterGain) {
        this.isPlaying = false;
        return;
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

      const oscsToStop = this.oscillators;
      const lfoToStop = this.lfo;
      this.oscillators = [];
      this.lfo = null;
      this.masterGain = null;
      this.isPlaying = false;

      window.setTimeout(() => {
        oscsToStop.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // already stopped
          }
        });
        if (lfoToStop) {
          try {
            lfoToStop.stop();
            lfoToStop.disconnect();
          } catch {
            // already stopped
          }
        }
      }, 420);
    } catch {
      this.isPlaying = false;
    }
  }

  public playClick(): void {
    if (!this.isPlaying) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);

      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // ignore playback failures
    }
  }
}

export const ambientAudio = new AmbientAudioEngine();
