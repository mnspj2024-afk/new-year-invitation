/**
 * Lightweight, zero-dependency Web Audio synthesizer creating a warm,
 * cozy 1970s retro disco-lounge electric piano chord groove.
 * Always OFF by default and only started via explicit user click.
 */

class RetroPartyMusic {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private step = 0;
  private playing = false;

  // Warm 70s disco-soul progression (Hz)
  private readonly chords: number[][] = [
    [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
    [196.0, 246.94, 293.66, 349.23, 440.0], // G9
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [164.81, 207.65, 246.94, 293.66, 369.99], // E7(#9/add) feel
  ];

  private readonly bassline: number[] = [110.0, 98.0, 87.31, 82.41];

  public start(): void {
    if (this.playing) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.playing = true;
    this.step = 0;

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.14, now + 0.35);
    }

    const playTick = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const barIndex = Math.floor(this.step / 4) % this.chords.length;
      const beat = this.step % 4;

      // Soft electric piano chord on beats 0 & 2.5 feel (syncopated 70s comp)
      if (beat === 0 || beat === 2) {
        const freqs = this.chords[barIndex];
        freqs.forEach((f, idx) => {
          this.playEpTone(f, now + idx * 0.014, beat === 0 ? 0.95 : 0.62, 0.14);
        });
      }

      // Warm disco octave bass on each beat
      const bassFreq = this.bassline[barIndex] * (beat % 2 === 1 ? 2 : 1);
      this.playBass(bassFreq, now, 0.28, beat === 0 ? 0.32 : 0.18);

      // Gentle brushed shimmer hi-hat
      this.playHat(now + 0.24, 0.045);

      this.step += 1;
    };

    playTick();
    // ~108 BPM quarter-note pulse (555ms)
    this.loopTimer = window.setInterval(playTick, 555);
  }

  public stop(): void {
    this.playing = false;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0, now + 0.25);
    }
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }

  private playEpTone(freq: number, startTime: number, duration: number, peak: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  private playBass(freq: number, startTime: number, duration: number, peak: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(380, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  private playHat(startTime: number, peak: number): void {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const highpass = this.ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 6500;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peak, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

    noise.connect(highpass);
    highpass.connect(gain);
    gain.connect(this.masterGain);
    noise.start(startTime);
  }
}

export const retroMusic = new RetroPartyMusic();
