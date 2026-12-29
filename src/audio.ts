export type SfxName =
  | 'tap'
  | 'zoom'
  | 'discover'
  | 'correct'
  | 'wrong'
  | 'dispatch'
  | 'clear';

/**
 * Procedural SFX-only audio controller (no BGM).
 * 音はWeb Audioでその場で合成し、外部の音声ファイルやサービスは使わない。
 * 消音の設定はゲームのセーブデータ（端末内）に保存される。
 */
export class SoundEffects {
  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  private muted: boolean;

  constructor(initialMuted = false) {
    this.muted = initialMuted;
  }

  public unlock(): void {
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.bus = this.ctx.createGain();
      this.bus.gain.value = 0.65;
      this.bus.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    return this.muted;
  }

  public play(name: SfxName): void {
    if (this.muted) return;
    this.unlock();
    const ctx = this.ctx;
    const bus = this.bus;
    if (!ctx || !bus) return;

    const now = ctx.currentTime;

    switch (name) {
      case 'tap':
        this.tone(ctx, bus, 'triangle', 540, 620, now, 0.065, 0.22);
        break;
      case 'zoom':
        this.tone(ctx, bus, 'sine', 380, 560, now, 0.14, 0.16);
        break;
      case 'discover':
        this.tone(ctx, bus, 'triangle', 587.33, 587.33, now, 0.11, 0.28);
        this.tone(ctx, bus, 'triangle', 880, 880, now + 0.1, 0.18, 0.26);
        break;
      case 'correct':
        this.tone(ctx, bus, 'triangle', 523.25, 523.25, now, 0.1, 0.25);
        this.tone(ctx, bus, 'triangle', 659.25, 659.25, now + 0.09, 0.11, 0.25);
        this.tone(ctx, bus, 'triangle', 783.99, 783.99, now + 0.18, 0.22, 0.28);
        break;
      case 'wrong':
        this.tone(ctx, bus, 'sine', 290, 240, now, 0.13, 0.24);
        this.tone(ctx, bus, 'sine', 235, 195, now + 0.13, 0.16, 0.22);
        break;
      case 'dispatch':
        // Gentle stylized two-tone emergency dispatch chime (short & kid-friendly)
        this.tone(ctx, bus, 'sine', 660, 660, now, 0.18, 0.18);
        this.tone(ctx, bus, 'sine', 523.25, 523.25, now + 0.19, 0.18, 0.18);
        this.tone(ctx, bus, 'sine', 660, 660, now + 0.38, 0.18, 0.15);
        this.tone(ctx, bus, 'sine', 523.25, 523.25, now + 0.57, 0.2, 0.13);
        break;
      case 'clear':
        this.tone(ctx, bus, 'triangle', 523.25, 523.25, now, 0.12, 0.25);
        this.tone(ctx, bus, 'triangle', 659.25, 659.25, now + 0.11, 0.12, 0.25);
        this.tone(ctx, bus, 'triangle', 783.99, 783.99, now + 0.22, 0.14, 0.25);
        this.tone(ctx, bus, 'triangle', 1046.5, 1046.5, now + 0.34, 0.32, 0.28);
        break;
    }
  }

  private tone(
    ctx: AudioContext,
    dest: AudioNode,
    type: OscillatorType,
    freqStart: number,
    freqEnd: number,
    startTime: number,
    duration: number,
    peakGain: number,
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, startTime);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}
