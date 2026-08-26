// Web Audio API Emergency Siren & SOS Acoustic Beacon Generator

export class SirenAudioService {
  private static audioCtx: AudioContext | null = null;
  private static osc1: OscillatorNode | null = null;
  private static osc2: OscillatorNode | null = null;
  private static gainNode: GainNode | null = null;
  private static isPlaying = false;
  private static pulseInterval: any = null;

  public static initContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  public static startEmergencySiren(volume: number = 0.5): boolean {
    try {
      this.initContext();
      if (!this.audioCtx) return false;
      if (this.isPlaying) return true;

      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.setValueAtTime(volume, this.audioCtx.currentTime);
      this.gainNode.connect(this.audioCtx.destination);

      this.osc1 = this.audioCtx.createOscillator();
      this.osc1.type = 'sawtooth';
      this.osc1.frequency.setValueAtTime(750, this.audioCtx.currentTime);
      this.osc1.connect(this.gainNode);
      this.osc1.start();

      let freqToggle = true;
      this.pulseInterval = setInterval(() => {
        if (!this.audioCtx || !this.osc1) return;
        const targetFreq = freqToggle ? 1150 : 650;
        this.osc1.frequency.setTargetAtTime(targetFreq, this.audioCtx.currentTime, 0.15);
        freqToggle = !freqToggle;
      }, 350);

      this.isPlaying = true;
      return true;
    } catch (err) {
      console.warn('Unable to play audio siren:', err);
      return false;
    }
  }

  public static playMorseSOS(): boolean {
    try {
      this.initContext();
      if (!this.audioCtx) return false;
      this.stop();

      const ctx = this.audioCtx;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.connect(ctx.destination);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.connect(gain);
      osc.start();

      // SOS Morse pattern: ... --- ... (dot=100ms, dash=300ms)
      const dot = 0.12;
      const dash = 0.36;
      let t = ctx.currentTime + 0.05;

      const scheduleTone = (duration: number) => {
        gain.gain.setValueAtTime(0.4, t);
        gain.gain.setValueAtTime(0.0, t + duration);
        t += duration + 0.08;
      };

      // 3 dots
      scheduleTone(dot);
      scheduleTone(dot);
      scheduleTone(dot);
      t += 0.2;
      // 3 dashes
      scheduleTone(dash);
      scheduleTone(dash);
      scheduleTone(dash);
      t += 0.2;
      // 3 dots
      scheduleTone(dot);
      scheduleTone(dot);
      scheduleTone(dot);

      setTimeout(() => {
        osc.stop();
        osc.disconnect();
      }, (t - ctx.currentTime + 0.2) * 1000);

      return true;
    } catch (err) {
      console.warn('Morse SOS audio error:', err);
      return false;
    }
  }

  public static stop() {
    if (this.pulseInterval) {
      clearInterval(this.pulseInterval);
      this.pulseInterval = null;
    }
    if (this.osc1) {
      try {
        this.osc1.stop();
        this.osc1.disconnect();
      } catch (e) {}
      this.osc1 = null;
    }
    if (this.osc2) {
      try {
        this.osc2.stop();
        this.osc2.disconnect();
      } catch (e) {}
      this.osc2 = null;
    }
    if (this.gainNode) {
      try {
        this.gainNode.disconnect();
      } catch (e) {}
      this.gainNode = null;
    }
    this.isPlaying = false;
  }

  public static getIsPlaying(): boolean {
    return this.isPlaying;
  }
}
