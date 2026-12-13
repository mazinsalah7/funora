class SoundEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playTone(
    frequency: number,
    durationMs = 180,
    type: OscillatorType = 'sine',
    volume = 0.14,
    muted = false
  ): void {
    if (muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + durationMs / 1000);
    } catch {
      // Audio playback blocked or unavailable
    }
  }

  public playSuccess(muted = false): void {
    if (muted) return;
    this.playTone(523.25, 110, 'triangle', 0.12, muted);
    setTimeout(() => this.playTone(659.25, 160, 'triangle', 0.12, muted), 90);
  }

  public playError(muted = false): void {
    if (muted) return;
    this.playTone(196, 220, 'sawtooth', 0.08, muted);
  }
}

export const soundEngine = new SoundEngine();
