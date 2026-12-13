/**
 * Subtle synthesized Web Audio feedback for tactile scrapbook interactions.
 * Safe across browsers; fails silently if AudioContext is unavailable.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.06,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playTap() {
    this.playTone(520, 0.07, 'triangle', 0.035);
  }

  public playFlip() {
    this.playTone(420, 0.08, 'sine', 0.04);
    this.playTone(620, 0.08, 'sine', 0.03, 0.03);
  }

  public playCollect() {
    this.playTone(587.33, 0.14, 'sine', 0.055, 0);
    this.playTone(880, 0.18, 'sine', 0.055, 0.07);
  }

  public playError() {
    this.playTone(230, 0.16, 'triangle', 0.055, 0);
    this.playTone(195, 0.2, 'triangle', 0.045, 0.09);
  }

  public playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.28, 'sine', 0.055, i * 0.08);
    });
  }

  public playEnvelopeOpen() {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.42, 'sine', 0.05, i * 0.09);
    });
  }
}

export const sound = new SoundEngine();
