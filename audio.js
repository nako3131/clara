// Procedural Web Audio API Soundtrack & Cinematic SFX for "CLARA · 2027"

class StoryAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.mood = 'chase';
    this.step = 0;
    this.timer = null;
    this.master = null;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.2;
    this.master.connect(this.ctx.destination);
  }

  toggle() {
    if (!this.ctx) this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.enabled = !this.enabled;
    if (this.enabled) this.startLoop();
    else this.stopLoop();
    return this.enabled;
  }

  setMood(mood) {
    this.mood = mood;
  }

  startLoop() {
    this.stopLoop();
    this.tick();
    this.timer = setInterval(() => this.tick(), 680);
  }

  stopLoop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  playTone(freq, dur = 0.65, type = 'sine', vol = 0.2, delay = 0) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  playSfx(kind) {
    if (!this.enabled || !this.ctx || !this.master) return;
    if (kind === 'pop') {
      this.playTone(440, 0.14, 'triangle', 0.2);
      this.playTone(620, 0.16, 'triangle', 0.18, 0.06);
    } else if (kind === 'thunder') {
      this.playTone(135, 0.35, 'sawtooth', 0.24);
      this.playTone(98, 0.5, 'sawtooth', 0.22, 0.1);
    } else if (kind === 'ping') {
      this.playTone(784, 0.18, 'sine', 0.22);
      this.playTone(1046.5, 0.28, 'sine', 0.2, 0.09);
    } else if (kind === 'delete') {
      this.playTone(310, 0.16, 'triangle', 0.18);
      this.playTone(220, 0.24, 'triangle', 0.16, 0.08);
    } else if (kind === 'bonk') {
      this.playTone(320, 0.09, 'square', 0.22);
      this.playTone(180, 0.14, 'sawtooth', 0.2, 0.07);
      this.playTone(460, 0.1, 'triangle', 0.2, 0.16);
    } else if (kind === 'wish') {
      [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((f, i) => {
        this.playTone(f, 0.9, 'sine', 0.18, i * 0.075);
      });
    }
  }

  tick() {
    if (!this.enabled) return;
    const scales = {
      chase:         [220.0, 261.6, 293.7, 329.6, 293.7, 261.6],
      silence:       [196.0, 246.9, 293.7, 329.6, 246.9, 220.0],
      betrayal_news: [185.0, 220.0, 261.6, 277.2, 220.0, 185.0],
      breakup_news:  [261.6, 329.6, 392.0, 493.9, 392.0, 329.6],
      bad_crowd:     [174.6, 207.7, 233.1, 261.6, 207.7, 174.6],
      wish2027:      [293.7, 370.0, 440.0, 554.4, 587.3, 659.3],
      flower:        [293.7, 349.2, 440.0, 523.3, 587.3, 659.3],
    };
    const notes = scales[this.mood] || scales.chase;
    const n = notes[this.step % notes.length];
    const wave = (this.mood === 'betrayal_news' || this.mood === 'bad_crowd') ? 'triangle' : 'sine';
    this.playTone(n, 1.0, wave, 0.15);
    if (this.step % 2 === 0) {
      this.playTone(n * 0.5, 1.3, 'sine', 0.1);
    }
    if (this.mood === 'wish2027' && this.step % 3 === 0) {
      this.playTone(n * 2, 0.75, 'sine', 0.08, 0.16);
    }
    this.step++;
  }
}
