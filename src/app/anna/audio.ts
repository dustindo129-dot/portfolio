/* =========================================================================
 *  AudioManager — all sound is synthesised with the Web Audio API so the
 *  experience stays self-contained (no external audio files to ship).
 *
 *  - Gentle ambient pad + slow bell motif for background music.
 *  - Tactile one-shots: ribbon slide, paper rustle, lid creak, sparkle, bells.
 *  - Everything routes through a master gain the user can mute.
 * ========================================================================= */

type Osc = OscillatorNode;

export class AudioManager {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicNodes: Osc[] = [];
  private musicTimer: number | null = null;
  private _muted = true;
  private _started = false;

  get muted() {
    return this._muted;
  }

  private ensure(): AudioContext {
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0001;
      this.master.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.35;
      this.musicGain.connect(this.master);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.9;
      this.sfxGain.connect(this.master);

      // soft reverb-ish via a short feedback delay on sfx
      const delay = this.ctx.createDelay();
      delay.delayTime.value = 0.18;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.22;
      this.sfxGain.connect(delay);
      delay.connect(fb);
      fb.connect(delay);
      delay.connect(this.master);
    }
    return this.ctx;
  }

  /** Call from a user gesture to unlock audio on mobile/desktop. */
  async resume() {
    const ctx = this.ensure();
    if (ctx.state === "suspended") await ctx.resume();
  }

  private rampMaster(target: number, time = 0.6) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(
      Math.max(this.master.gain.value, 0.0001),
      now
    );
    this.master.gain.exponentialRampToValueAtTime(
      Math.max(target, 0.0001),
      now + time
    );
  }

  async toggleMute(): Promise<boolean> {
    await this.resume();
    this._muted = !this._muted;
    this.rampMaster(this._muted ? 0.0001 : 0.9);
    if (!this._muted && !this._started) this.startMusic();
    return this._muted;
  }

  async unmute() {
    if (this._muted) await this.toggleMute();
  }

  /* ----------------------------- music ----------------------------- */
  private startMusic() {
    const ctx = this.ensure();
    if (!this.musicGain) return;
    this._started = true;

    // warm sustained pad (two detuned saws through a lowpass)
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 650;
    filter.Q.value = 0.6;
    filter.connect(this.musicGain);

    const padFreqs = [130.81, 164.81, 196.0]; // C3 E3 G3
    padFreqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = f;
      o.detune.value = i === 1 ? 6 : -5;
      const g = ctx.createGain();
      g.gain.value = 0.12;
      o.connect(g);
      g.connect(filter);
      o.start();
      this.musicNodes.push(o);
    });

    // slow lullaby bell motif
    const motif = [0, 4, 7, 12, 7, 4, 2, 0];
    let step = 0;
    const base = 523.25; // C5
    const semitone = (n: number) => base * Math.pow(2, n / 12);
    const tick = () => {
      this.bell(semitone(motif[step % motif.length]), 0.18);
      step++;
    };
    tick();
    this.musicTimer = window.setInterval(tick, 2400);
  }

  stopMusic() {
    this.musicNodes.forEach((o) => {
      try {
        o.stop();
      } catch {
        /* noop */
      }
    });
    this.musicNodes = [];
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    this._started = false;
  }

  /* --------------------------- one-shots --------------------------- */
  bell(freq = 880, gain = 0.3) {
    const ctx = this.ensure();
    if (!this.sfxGain) return;
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = freq * 2.01;
    const g = ctx.createGain();
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    const g2 = ctx.createGain();
    g2.gain.value = 0.3;
    o.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(this.sfxGain);
    o.start();
    o2.start();
    o.stop(now + 1.9);
    o2.stop(now + 1.9);
  }

  /** bright shimmer for sparkles / reveal */
  sparkle() {
    const base = 1200 + Math.random() * 1400;
    this.bell(base, 0.12);
  }

  chord() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      window.setTimeout(() => this.bell(f, 0.22), i * 90)
    );
  }

  /** filtered-noise swoosh used for ribbon / paper / lid */
  private noise(duration: number, type: BiquadFilterType, freq: number, gain: number) {
    const ctx = this.ensure();
    if (!this.sfxGain) return;
    const len = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    const g = ctx.createGain();
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start();
    src.stop(now + duration + 0.05);
  }

  ribbon() {
    this.noise(0.4, "bandpass", 2600, 0.25);
  }
  paper() {
    this.noise(0.28, "highpass", 1800, 0.35);
  }
  lid() {
    this.noise(0.5, "lowpass", 500, 0.3);
  }
  seal() {
    this.noise(0.18, "bandpass", 900, 0.4);
  }
}

export const audio = new AudioManager();
