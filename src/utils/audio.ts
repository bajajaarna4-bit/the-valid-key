// Lightweight Web Audio API soundscape & cue synthesizer (no external assets, off by default)
class SoundEngine {
  private ctx: AudioContext | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private enabled = false;

  public setEnabled(on: boolean, phase: 'threat' | 'defence' = 'threat') {
    this.enabled = on;
    if (typeof window === 'undefined') return;

    if (on) {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.startDrone(phase);
    } else {
      this.stopDrone();
    }
  }

  public setPhase(phase: 'threat' | 'defence') {
    if (!this.enabled || !this.ctx || !this.droneOsc) return;
    const targetFreq = phase === 'threat' ? 55 : 73.42; // A1 (tense) vs D2 (resolved)
    this.droneOsc.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.8);
  }

  public playCue(type: 'chapter' | 'shield' | 'alert' = 'chapter') {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type === 'alert' ? 'triangle' : 'sine';
    const freq = type === 'shield' ? 523.25 : type === 'alert' ? 220 : 329.63;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  private startDrone(phase: 'threat' | 'defence') {
    if (!this.ctx || this.droneOsc) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    osc.type = 'sine';
    osc.frequency.value = phase === 'threat' ? 55 : 73.42;
    filter.type = 'lowpass';
    filter.frequency.value = 180;
    gain.gain.value = 0.025;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.droneOsc = osc;
    this.droneGain = gain;
  }

  private stopDrone() {
    if (this.droneOsc) {
      try {
        this.droneOsc.stop();
        this.droneOsc.disconnect();
      } catch {
        // ignore
      }
      this.droneOsc = null;
    }
    if (this.droneGain) {
      this.droneGain.disconnect();
      this.droneGain = null;
    }
  }
}

export const soundEngine = new SoundEngine();
