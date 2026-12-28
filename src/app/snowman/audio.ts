/* =========================================================================
 *  Cheerful Web Audio engine for Snowman's Secret. Everything is synthesised
 *  so there are no sound files to ship. A bright major-key sleigh tune plays
 *  under tactile one-shots (snow crunch, pops, fabric, rolls, bells, chimes).
 *  All sound routes through a master gain the user can mute, and stays off
 *  until the first tap (browser autoplay rules).
 * ========================================================================= */

export class SnowAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicNodes: OscillatorNode[] = [];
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
      this.musicGain.gain.value = 0.3;
      this.musicGain.connect(this.master);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.9;
      this.sfxGain.connect(this.master);

      // airy sparkle tail
      const delay = this.ctx.createDelay();
      delay.delayTime.value = 0.21;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.18;
      this.sfxGain.connect(delay);
      delay.connect(fb);
      fb.connect(delay);
      delay.connect(this.master);
    }
    return this.ctx;
  }

  async resume() {
    const ctx = this.ensure();
    if (ctx.state === "suspended") await ctx.resume();
  }

  private rampMaster(target: number, time = 0.6) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
    this.master.gain.exponentialRampToValueAtTime(Math.max(target, 0.0001), now + time);
  }

  async toggleMute(): Promise<boolean> {
    await this.resume();
    this._muted = !this._muted;
    this.rampMaster(this._muted ? 0.0001 : 0.85);
    if (!this._muted && !this._started) this.startMusic();
    return this._muted;
  }

  async unmute() {
    if (this._muted) await this.toggleMute();
  }

  /* ------------------------------ music ------------------------------ */
  private startMusic() {
    const ctx = this.ensure();
    if (!this.musicGain) return;
    this._started = true;

    // soft bell-pad: C major triad through a gentle lowpass
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    filter.Q.value = 0.5;
    filter.connect(this.musicGain);

    [261.63, 329.63, 392.0].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = f;
      o.detune.value = i === 1 ? 5 : -4;
      const g = ctx.createGain();
      g.gain.value = 0.08;
      o.connect(g);
      g.connect(filter);
      o.start();
      this.musicNodes.push(o);
    });

    // bright, bouncy sleigh melody (scale degrees over C major)
    const melody = [0, 2, 4, 7, 4, 2, 0, 4, 5, 7, 9, 7, 4, 2, 4, 0];
    const semis = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16];
    const freq = (deg: number) => 523.25 * Math.pow(2, (semis[deg] ?? 0) / 12);
    let step = 0;
    const tick = () => {
      this.bell(freq(melody[step % melody.length]), 0.1);
      if (step % 2 === 0) this.jingle();
      step++;
    };
    tick();
    this.musicTimer = window.setInterval(tick, 430);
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

  /* ---------------------------- one-shots ---------------------------- */
  bell(freq = 880, gain = 0.28) {
    const ctx = this.ensure();
    if (!this.sfxGain) return;
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = freq * 2.0;
    const g = ctx.createGain();
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    const g2 = ctx.createGain();
    g2.gain.value = 0.25;
    o.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(this.sfxGain);
    o.start();
    o2.start();
    o.stop(now + 1.2);
    o2.stop(now + 1.2);
  }

  /** little high shimmer */
  chime() {
    const base = 1400 + Math.random() * 1200;
    this.bell(base, 0.12);
  }

  /** bright sleigh-bell shiver */
  jingle() {
    [1760, 2093, 2637].forEach((f, i) =>
      window.setTimeout(() => this.bell(f, 0.05), i * 20)
    );
  }

  /** happy rising arpeggio for the reveal */
  fanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
      window.setTimeout(() => this.bell(f, 0.2), i * 110)
    );
  }

  private noise(
    duration: number,
    type: BiquadFilterType,
    freq: number,
    gain: number,
    q = 1
  ) {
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
    filter.Q.value = q;
    const g = ctx.createGain();
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start();
    src.stop(now + duration + 0.05);
  }

  /** crunchy snow */
  crunch() {
    this.noise(0.22, "lowpass", 1200, 0.3, 0.8);
  }
  /** soft pop (carrot nose, buttons) */
  pop() {
    const ctx = this.ensure();
    if (!this.sfxGain) return;
    const o = ctx.createOscillator();
    o.type = "sine";
    const g = ctx.createGain();
    const now = ctx.currentTime;
    o.frequency.setValueAtTime(180, now);
    o.frequency.exponentialRampToValueAtTime(680, now + 0.08);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.4, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    o.connect(g);
    g.connect(this.sfxGain);
    o.start();
    o.stop(now + 0.2);
  }
  /** knitted fabric rustle (scarf) */
  fabric() {
    this.noise(0.34, "bandpass", 3200, 0.22, 1.4);
  }
  /** rolling snowball rumble */
  roll() {
    this.noise(0.5, "lowpass", 360, 0.3, 0.7);
  }
  /** twig snap */
  snap() {
    this.noise(0.1, "highpass", 2600, 0.3);
  }
}

export const audio = new SnowAudio();
