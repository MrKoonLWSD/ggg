// Fully procedural audio: synthesized weapons, impacts, UI blips and a tiny
// step-sequencer soundtrack driven by each level's theme.music descriptor.

const A4 = 440;
const midiToFreq = (m) => A4 * Math.pow(2, (m - 69) / 12);

export class AudioSys {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.noiseBuf = null;
    this.muted = false;
    this.music = null;
    this.volume = 0.85;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      const ctx = this.ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 6;
      comp.attack.value = 0.004; comp.release.value = 0.22;
      this.master.connect(comp);
      comp.connect(ctx.destination);

      this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = 0.9; this.sfxBus.connect(this.master);
      this.musicBus = ctx.createGain(); this.musicBus.gain.value = 0.46; this.musicBus.connect(this.master);

      // shared noise buffer
      const len = Math.floor(ctx.sampleRate * 2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    } catch (e) {
      this.ctx = null;
    }
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
  }

  // -------------------------------------------------------------------------
  // Low-level voices
  // -------------------------------------------------------------------------
  _tone(o) {
    if (!this.ctx) return;
    try {
      const ctx = this.ctx, t0 = ctx.currentTime + (o.delay || 0);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = o.type || 'sine';
      osc.frequency.setValueAtTime(Math.max(20, o.freq), t0);
      if (o.freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.freqEnd), t0 + o.dur);
      if (o.detune) osc.detune.value = o.detune;
      const peak = o.gain ?? 0.2, a = o.attack ?? 0.004;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + a);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
      let node = osc;
      if (o.lp) {
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; f.Q.value = o.q ?? 0.8;
        node.connect(f); node = f;
      }
      node.connect(g); g.connect(o.bus || this.sfxBus);
      osc.start(t0); osc.stop(t0 + o.dur + 0.05);
    } catch (e) { /* ignore */ }
  }

  _noise(o) {
    if (!this.ctx || !this.noiseBuf) return;
    try {
      const ctx = this.ctx, t0 = ctx.currentTime + (o.delay || 0);
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      src.playbackRate.value = o.rate ?? 1;
      const f = ctx.createBiquadFilter();
      f.type = o.type || 'bandpass';
      f.frequency.setValueAtTime(o.freq ?? 1200, t0);
      if (o.freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(30, o.freqEnd), t0 + o.dur);
      f.Q.value = o.q ?? 0.8;
      const g = ctx.createGain();
      const peak = o.gain ?? 0.3, a = o.attack ?? 0.003;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + a);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
      src.connect(f); f.connect(g); g.connect(o.bus || this.sfxBus);
      src.start(t0, Math.random() * 1.5); src.stop(t0 + o.dur + 0.05);
    } catch (e) { /* ignore */ }
  }

  // -------------------------------------------------------------------------
  // SFX library
  // -------------------------------------------------------------------------
  play(name, opts = {}) {
    if (!this.ctx) return;
    const r = opts.rate ?? 1;
    const v = opts.vol ?? 1;
    switch (name) {
      case 'pistol':
        this._noise({ dur: 0.11, freq: 1500 * r, type: 'highpass', gain: 0.42 * v });
        this._tone({ type: 'square', freq: 190 * r, freqEnd: 70, dur: 0.09, gain: 0.28 * v, lp: 1200 });
        this._noise({ dur: 0.16, freq: 500, freqEnd: 180, type: 'lowpass', gain: 0.25 * v, delay: 0.01 });
        break;
      case 'rifle':
        this._noise({ dur: 0.085, freq: 1700 * r, type: 'bandpass', q: 0.7, gain: 0.36 * v });
        this._tone({ type: 'sawtooth', freq: 150 * r, freqEnd: 48, dur: 0.07, gain: 0.24 * v, lp: 900 });
        this._noise({ dur: 0.14, freq: 420, freqEnd: 160, type: 'lowpass', gain: 0.2 * v, delay: 0.01 });
        break;
      case 'shotgun':
        this._noise({ dur: 0.34, freq: 1300 * r, freqEnd: 240, type: 'lowpass', gain: 0.85 * v });
        this._noise({ dur: 0.1, freq: 3200, type: 'highpass', gain: 0.35 * v });
        this._tone({ type: 'sine', freq: 110 * r, freqEnd: 34, dur: 0.26, gain: 0.6 * v });
        break;
      case 'rail':
        this._tone({ type: 'sawtooth', freq: 2400 * r, freqEnd: 140, dur: 0.3, gain: 0.3 * v, lp: 3500 });
        this._noise({ dur: 0.24, freq: 3000, freqEnd: 600, type: 'bandpass', q: 1.4, gain: 0.32 * v });
        this._tone({ type: 'sine', freq: 72, freqEnd: 28, dur: 0.42, gain: 0.55 * v });
        this._tone({ type: 'triangle', freq: 1500, freqEnd: 300, dur: 0.16, gain: 0.14 * v, delay: 0.02 });
        break;
      case 'empty':
        this._tone({ type: 'square', freq: 900, freqEnd: 500, dur: 0.035, gain: 0.08 * v });
        break;
      case 'reloadStart':
        this._tone({ type: 'square', freq: 380, freqEnd: 220, dur: 0.05, gain: 0.1 * v });
        this._noise({ dur: 0.05, freq: 2400, type: 'bandpass', gain: 0.1 * v, delay: 0.03 });
        break;
      case 'reloadEnd':
        this._tone({ type: 'square', freq: 520, freqEnd: 780, dur: 0.05, gain: 0.11 * v });
        this._noise({ dur: 0.06, freq: 3000, type: 'bandpass', gain: 0.14 * v, delay: 0.04 });
        this._tone({ type: 'square', freq: 880, freqEnd: 1200, dur: 0.05, gain: 0.08 * v, delay: 0.09 });
        break;
      case 'pump':
        this._noise({ dur: 0.06, freq: 1800, type: 'bandpass', q: 2, gain: 0.18 * v });
        this._noise({ dur: 0.07, freq: 1300, type: 'bandpass', q: 2, gain: 0.2 * v, delay: 0.13 });
        break;
      case 'switch':
        this._noise({ dur: 0.07, freq: 2200, type: 'bandpass', q: 1.5, gain: 0.12 * v });
        this._tone({ type: 'square', freq: 300, freqEnd: 460, dur: 0.05, gain: 0.06 * v, delay: 0.04 });
        break;
      case 'hit':
        this._tone({ type: 'triangle', freq: 1050, freqEnd: 820, dur: 0.05, gain: 0.16 * v });
        this._noise({ dur: 0.035, freq: 2400, type: 'bandpass', gain: 0.1 * v });
        break;
      case 'headshot':
        this._tone({ type: 'triangle', freq: 1650, freqEnd: 1250, dur: 0.09, gain: 0.2 * v });
        this._tone({ type: 'sine', freq: 2300, freqEnd: 1900, dur: 0.1, gain: 0.1 * v, delay: 0.02 });
        this._noise({ dur: 0.04, freq: 3200, type: 'bandpass', gain: 0.12 * v });
        break;
      case 'kill':
        this._tone({ type: 'triangle', freq: 780, freqEnd: 1100, dur: 0.07, gain: 0.2 * v });
        this._tone({ type: 'triangle', freq: 1180, freqEnd: 1560, dur: 0.12, gain: 0.18 * v, delay: 0.06 });
        break;
      case 'enemyShoot':
        this._noise({ dur: 0.07, freq: 2100 * r, freqEnd: 900, type: 'bandpass', q: 1.6, gain: 0.16 * v });
        this._tone({ type: 'square', freq: 330 * r, freqEnd: 140, dur: 0.06, gain: 0.07 * v });
        break;
      case 'bossShoot':
        this._noise({ dur: 0.16, freq: 900 * r, freqEnd: 240, type: 'lowpass', gain: 0.34 * v });
        this._tone({ type: 'sawtooth', freq: 140 * r, freqEnd: 42, dur: 0.18, gain: 0.28 * v, lp: 700 });
        break;
      case 'hurt':
        this._noise({ dur: 0.18, freq: 520, freqEnd: 160, type: 'lowpass', gain: 0.42 * v });
        this._tone({ type: 'sine', freq: 140, freqEnd: 60, dur: 0.16, gain: 0.34 * v });
        break;
      case 'armorHit':
        this._noise({ dur: 0.1, freq: 2800, freqEnd: 1400, type: 'bandpass', q: 2, gain: 0.2 * v });
        this._tone({ type: 'square', freq: 700, freqEnd: 380, dur: 0.07, gain: 0.1 * v });
        break;
      case 'explosion':
        this._noise({ dur: 0.9, freq: 900, freqEnd: 60, type: 'lowpass', gain: 0.9 * v });
        this._tone({ type: 'sine', freq: 95, freqEnd: 24, dur: 0.8, gain: 0.75 * v });
        this._noise({ dur: 0.25, freq: 2200, freqEnd: 500, type: 'bandpass', gain: 0.3 * v });
        break;
      case 'farBoom':
        this._noise({ dur: 1.6, freq: 420, freqEnd: 45, type: 'lowpass', gain: 0.85 * v });
        this._tone({ type: 'sine', freq: 70, freqEnd: 22, dur: 1.3, gain: 0.65 * v });
        break;
      case 'rocket':
        this._noise({ dur: 0.8, freq: 300, freqEnd: 2600, type: 'bandpass', q: 2.5, gain: 0.22 * v, attack: 0.2 });
        this._tone({ type: 'sawtooth', freq: 110, freqEnd: 420, dur: 0.75, gain: 0.1 * v, attack: 0.15 });
        break;
      case 'stomp':
        this._tone({ type: 'sine', freq: 120, freqEnd: 28, dur: 0.55, gain: 0.7 * v });
        this._noise({ dur: 0.4, freq: 700, freqEnd: 80, type: 'lowpass', gain: 0.55 * v });
        break;
      case 'pickup':
        this._tone({ type: 'triangle', freq: 660, dur: 0.09, gain: 0.16 * v });
        this._tone({ type: 'triangle', freq: 990, dur: 0.11, gain: 0.16 * v, delay: 0.07 });
        this._tone({ type: 'triangle', freq: 1320, dur: 0.16, gain: 0.14 * v, delay: 0.14 });
        break;
      case 'weaponPickup':
        this._tone({ type: 'square', freq: 440, freqEnd: 660, dur: 0.1, gain: 0.1 * v });
        this._tone({ type: 'triangle', freq: 880, dur: 0.12, gain: 0.16 * v, delay: 0.08 });
        this._tone({ type: 'triangle', freq: 1320, dur: 0.2, gain: 0.15 * v, delay: 0.15 });
        break;
      case 'heal':
        this._tone({ type: 'sine', freq: 520, freqEnd: 880, dur: 0.2, gain: 0.14 * v });
        this._tone({ type: 'sine', freq: 780, freqEnd: 1180, dur: 0.24, gain: 0.12 * v, delay: 0.1 });
        break;
      case 'step':
        this._noise({ dur: 0.05, freq: 260 + Math.random() * 120, type: 'lowpass', gain: 0.085 * v });
        break;
      case 'jump':
        this._tone({ type: 'sine', freq: 180, freqEnd: 300, dur: 0.1, gain: 0.08 * v });
        break;
      case 'land':
        this._noise({ dur: 0.09, freq: 200, type: 'lowpass', gain: 0.2 * v });
        break;
      case 'ui':
        this._tone({ type: 'square', freq: 920, freqEnd: 1100, dur: 0.035, gain: 0.05 * v });
        break;
      case 'select':
        this._tone({ type: 'triangle', freq: 660, freqEnd: 990, dur: 0.09, gain: 0.11 * v });
        break;
      case 'confirm':
        this._tone({ type: 'triangle', freq: 520, dur: 0.08, gain: 0.12 * v });
        this._tone({ type: 'triangle', freq: 780, dur: 0.1, gain: 0.12 * v, delay: 0.07 });
        this._tone({ type: 'triangle', freq: 1040, dur: 0.18, gain: 0.12 * v, delay: 0.14 });
        break;
      case 'deny':
        this._tone({ type: 'square', freq: 200, freqEnd: 140, dur: 0.14, gain: 0.1 * v });
        break;
      case 'radio':
        this._noise({ dur: 0.09, freq: 2400, type: 'bandpass', q: 3, gain: 0.08 * v });
        this._tone({ type: 'sine', freq: 1250, dur: 0.05, gain: 0.05 * v, delay: 0.03 });
        break;
      case 'alarm':
        for (let i = 0; i < 3; i++) {
          this._tone({ type: 'square', freq: 740, dur: 0.18, gain: 0.09 * v, delay: i * 0.32, lp: 1800 });
          this._tone({ type: 'square', freq: 560, dur: 0.18, gain: 0.09 * v, delay: i * 0.32 + 0.16, lp: 1800 });
        }
        break;
      case 'missile':
        this._noise({ dur: 2.0, freq: 500, freqEnd: 2800, type: 'bandpass', q: 3, gain: 0.3 * v, attack: 1.6 });
        this._tone({ type: 'sawtooth', freq: 220, freqEnd: 900, dur: 1.9, gain: 0.07 * v, attack: 1.4 });
        break;
      case 'sniper':
        this._noise({ dur: 0.18, freq: 3200, freqEnd: 600, type: 'highpass', gain: 0.5 * v });
        this._tone({ type: 'sine', freq: 220, freqEnd: 50, dur: 0.22, gain: 0.35 * v });
        break;
      case 'rocketImpact':
        this._tone({ type: 'sawtooth', freq: 200, freqEnd: 900, dur: 0.7, gain: 0.18 * v, attack: 0.5 });
        this._noise({ dur: 0.8, freq: 400, freqEnd: 3000, type: 'bandpass', q: 3, gain: 0.35 * v, attack: 0.55 });
        break;
      case 'rotor':
        this._noise({ dur: 1.2, freq: 180, type: 'lowpass', gain: 0.3 * v, attack: 0.2 });
        for (let i = 0; i < 8; i++) this._noise({ dur: 0.05, freq: 240, type: 'lowpass', gain: 0.2 * v, delay: i * 0.14 });
        break;
      case 'hologram':
        this._tone({ type: 'sawtooth', freq: 310, freqEnd: 180, dur: 0.9, gain: 0.08 * v, lp: 1400, attack: 0.1 });
        this._tone({ type: 'square', freq: 1240, freqEnd: 620, dur: 0.5, gain: 0.05 * v, delay: 0.15 });
        this._noise({ dur: 0.5, freq: 2800, freqEnd: 900, type: 'bandpass', q: 4, gain: 0.1 * v });
        break;
      case 'bossRoar':
        this._tone({ type: 'sawtooth', freq: 82, freqEnd: 46, dur: 1.4, gain: 0.5 * v, lp: 500, attack: 0.08 });
        this._tone({ type: 'square', freq: 61, freqEnd: 38, dur: 1.3, gain: 0.28 * v, lp: 380, attack: 0.08 });
        this._noise({ dur: 1.2, freq: 320, freqEnd: 120, type: 'lowpass', gain: 0.4 * v, attack: 0.06 });
        break;
      case 'death':
        this._tone({ type: 'sawtooth', freq: 300, freqEnd: 50, dur: 1.2, gain: 0.2 * v, lp: 900 });
        this._noise({ dur: 0.9, freq: 600, freqEnd: 80, type: 'lowpass', gain: 0.35 * v });
        break;
      case 'fireCrackle':
        for (let i = 0; i < 7; i++) {
          this._noise({ dur: 0.05 + Math.random() * 0.07, freq: 1400 + Math.random() * 2200, type: 'bandpass', q: 1.2, gain: (0.1 + Math.random() * 0.14) * v, delay: i * 0.09 + Math.random() * 0.05 });
        }
        this._noise({ dur: 1.0, freq: 420, type: 'lowpass', gain: 0.18 * v, attack: 0.25 });
        break;
      case 'trainBrake':
        this._tone({ type: 'sawtooth', freq: 1650, freqEnd: 520, dur: 1.1, gain: 0.12 * v, lp: 2600, attack: 0.03 });
        this._noise({ dur: 1.3, freq: 2600, freqEnd: 900, type: 'bandpass', q: 4, gain: 0.26 * v, attack: 0.04 });
        this._tone({ type: 'sine', freq: 90, freqEnd: 40, dur: 0.6, gain: 0.4 * v, delay: 0.55 });
        break;
      case 'boatEngine':
        this._tone({ type: 'sawtooth', freq: 62, freqEnd: 88, dur: 1.4, gain: 0.24 * v, lp: 340, attack: 0.25 });
        this._tone({ type: 'square', freq: 31, dur: 1.4, gain: 0.16 * v, lp: 180, attack: 0.2 });
        this._noise({ dur: 1.4, freq: 320, type: 'lowpass', gain: 0.24 * v, attack: 0.3 });
        break;
      default:
        break;
    }
  }

  // -------------------------------------------------------------------------
  // Music sequencer
  // -------------------------------------------------------------------------
  startMusic(music, mood = 'normal') {
    if (!this.ctx) return;
    this.stopMusic();
    const m = {
      bpm: music.bpm, root: music.root, mode: music.mode, style: music.style,
    };
    const bpm = mood === 'boss' ? Math.min(168, music.bpm + 26) : mood === 'ending' ? 84 : music.bpm;
    const st = {
      bpm, root: m.root, mode: m.mode, style: mood === 'boss' ? 'boss' : mood === 'ending' ? 'ending' : m.style, mood,
      step: 0, nextTime: this.ctx.currentTime + 0.08, timer: null, stopped: false,
    };
    const beat = 60 / bpm / 4; // 16th note
    st.beat = beat;
    const tick = () => {
      if (st.stopped || !this.ctx) return;
      try {
        while (st.nextTime < this.ctx.currentTime + 0.14) {
          this._scheduleStep(st);
          st.step++;
          st.nextTime += beat;
        }
      } catch (e) { /* ignore */ }
    };
    st.timer = setInterval(tick, 40);
    this.music = st;
    tick();
  }

  stopMusic() {
    if (this.music) {
      this.music.stopped = true;
      clearInterval(this.music.timer);
      this.music = null;
    }
  }

  _noteFreq(st, semis) {
    // root is frequency of the tonic; semis can be any integer
    return st.root * Math.pow(2, semis / 12);
  }

  _mnote(st, stepIndex, semis, dur, type, gain, opts = {}) {
    if (!this.ctx) return;
    const ctx = this.ctx, t0 = st.nextTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    osc.type = type;
    osc.frequency.value = this._noteFreq(st, semis);
    if (opts.detune) osc.detune.value = opts.detune;
    f.type = opts.filter || 'lowpass';
    f.frequency.setValueAtTime(opts.cut ?? 900, t0);
    if (opts.cutEnd) f.frequency.exponentialRampToValueAtTime(opts.cutEnd, t0 + dur);
    f.Q.value = opts.q ?? 0.9;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0003, gain), t0 + (opts.attack ?? 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(f); f.connect(g); g.connect(this.musicBus);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }

  _mdrum(st, kind, gain, opts = {}) {
    if (!this.ctx || !this.noiseBuf) return;
    const ctx = this.ctx, t0 = st.nextTime;
    if (kind === 'kick') {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(opts.f0 ?? 150, t0);
      o.frequency.exponentialRampToValueAtTime(42, t0 + 0.11);
      g.gain.setValueAtTime(gain, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + (opts.dur ?? 0.16));
      o.connect(g); g.connect(this.musicBus);
      o.start(t0); o.stop(t0 + 0.2);
    } else {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf; src.loop = true;
      src.playbackRate.value = opts.rate ?? 1;
      const f = ctx.createBiquadFilter();
      f.type = kind === 'snare' ? 'bandpass' : 'highpass';
      f.frequency.value = kind === 'snare' ? (opts.freq ?? 1800) : (opts.freq ?? 7000);
      if (kind === 'snare') f.Q.value = 0.7;
      const g = ctx.createGain();
      const dur = opts.dur ?? (kind === 'snare' ? 0.14 : 0.035);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(this.musicBus);
      src.start(t0, Math.random()); src.stop(t0 + dur + 0.02);
      if (kind === 'snare') {
        const o = ctx.createOscillator(), g2 = ctx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(190, t0); o.frequency.exponentialRampToValueAtTime(110, t0 + 0.08);
        g2.gain.setValueAtTime(gain * 0.6, t0); g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
        o.connect(g2); g2.connect(this.musicBus); o.start(t0); o.stop(t0 + 0.12);
      }
    }
  }

  _scheduleStep(st) {
    const s = st.step % 16, bar = Math.floor(st.step / 16);
    const mode = st.mode, style = st.style;
    // chord root movement per 4 bars (semitones)
    const barRoots = { neon: [0, 0, -2, -4], chase: [0, 0, 3, -2], stealth: [0, 0, 5, 3], bazaar: [0, 0, 1, -2], finale: [0, 0, -2, -4], boss: [0, 0, 1, -2], ending: [0, 4, 5, 2] };
    const prog = barRoots[style] || barRoots.neon;
    const root = prog[bar % 4];
    const deg = (i) => mode[((i % mode.length) + mode.length) % mode.length];
    const bassN = root - 12;

    const kickPat = {
      neon: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      chase: [1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0],
      stealth: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      bazaar: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      finale: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
      boss: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0],
      ending: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    }[style];
    const snarePat = {
      neon: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      chase: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      stealth: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      bazaar: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      finale: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      boss: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      ending: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    }[style];
    const bassPat = {
      neon: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
      chase: [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0],
      stealth: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      bazaar: [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1],
      finale: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
      boss: [1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
      ending: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    }[style];
    const arpPat = {
      neon: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
      chase: [1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0],
      stealth: [1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0],
      bazaar: [1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1],
      finale: [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1],
      boss: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      ending: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
    }[style];

    // Drums
    if (kickPat[s]) this._mdrum(st, 'kick', style === 'ending' ? 0.34 : 0.5, { f0: style === 'boss' ? 170 : 148 });
    if (snarePat[s]) this._mdrum(st, 'snare', style === 'ending' ? 0.12 : 0.26, { freq: style === 'boss' ? 2100 : 1700 });
    const hatGain = s % 4 === 2 ? 0.11 : s % 2 === 0 ? 0.06 : 0.035;
    if (style !== 'ending' && (s % 2 === 0 || style === 'chase' || style === 'boss')) this._mdrum(st, 'hat', hatGain * (st.mood === 'boss' ? 1.2 : 1), { dur: 0.03 });

    // Bass
    if (bassPat[s]) {
      const oct = s === 6 || s === 14 ? 12 : 0;
      this._mnote(st, s, bassN + oct, st.beat * (style === 'stealth' ? 3.5 : 1.75), 'sawtooth', style === 'ending' ? 0.12 : 0.2, {
        filter: 'lowpass', cut: style === 'boss' ? 760 : 520, cutEnd: 180, q: 2.4,
      });
    }

    // Arp / lead
    if (arpPat[s]) {
      const order = [0, 2, 1, 3, 2, 4, 1, 2];
      const n = order[(st.step + bar * 3) % order.length];
      const octave = style === 'stealth' ? 24 : style === 'boss' ? 12 : 12;
      const g = style === 'ending' ? 0.06 : st.mood === 'boss' ? 0.055 : 0.048;
      this._mnote(st, s, root + deg(n) + octave, st.beat * 1.3, style === 'boss' ? 'sawtooth' : 'triangle', g, {
        filter: 'lowpass', cut: style === 'stealth' ? 4200 : 2600, cutEnd: 900, q: 1.2, detune: style === 'boss' ? -6 : 0,
      });
    }

    // Pad chord at the top of each bar
    if (s === 0) {
      const chord = [0, 2, 4];
      for (const c of chord) {
        this._mnote(st, s, root + deg(c) + 12, st.beat * 15, 'triangle', style === 'ending' ? 0.06 : 0.038, {
          filter: 'lowpass', cut: 1600, q: 0.6, attack: 0.25,
        });
      }
    }
    // Extra stab every 2 bars at the end of the loop for finale/boss
    if ((style === 'boss' || style === 'finale') && s === 12 && bar % 2 === 1) {
      this._mnote(st, s, root + deg(0) + 12, st.beat * 2.5, 'sawtooth', 0.06, { filter: 'lowpass', cut: 2200, cutEnd: 500, q: 1.4 });
    }
  }
}
