export class SacredMusicGenerator {
  private audioContext: AudioContext | null = null;
  private oscillators: OscillatorNode[] = [];
  private gainNodes: GainNode[] = [];
  private masterGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private lfoNodes: OscillatorNode[] = [];
  private bellIntervalId: number | null = null;

  start() {
    if (this.isPlaying) return;

    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.masterGain = this.audioContext.createGain();
    this.masterGain.connect(this.audioContext.destination);
    this.masterGain.gain.setValueAtTime(0, this.audioContext.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.2, this.audioContext.currentTime + 3);

    const solfeggioFrequencies = [
      { freq: 396, name: 'Liberation' },
      { freq: 417, name: 'Change' },
      { freq: 528, name: 'Miracles' },
      { freq: 639, name: 'Connection' },
      { freq: 741, name: 'Awakening' },
      { freq: 852, name: 'Intuition' }
    ];

    solfeggioFrequencies.forEach((tone, index) => {
      const oscillator = this.audioContext!.createOscillator();
      const gainNode = this.audioContext!.createGain();
      const lfo = this.audioContext!.createOscillator();
      const lfoGain = this.audioContext!.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(tone.freq, this.audioContext!.currentTime);

      lfo.frequency.setValueAtTime(0.08 + index * 0.02, this.audioContext!.currentTime);
      lfoGain.gain.setValueAtTime(0.5, this.audioContext!.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(oscillator.frequency);

      const baseGain = 0.04 - index * 0.005;
      gainNode.gain.setValueAtTime(0, this.audioContext!.currentTime);
      gainNode.gain.linearRampToValueAtTime(baseGain, this.audioContext!.currentTime + 4 + index * 0.5);

      oscillator.connect(gainNode);
      gainNode.connect(this.masterGain!);

      oscillator.start();
      lfo.start();

      this.oscillators.push(oscillator);
      this.gainNodes.push(gainNode);
      this.lfoNodes.push(lfo);
    });

    this.addHarmonics();
    this.addDeepReverbEffect();
    this.startBellTones();
    this.addDrone();
    this.isPlaying = true;
  }

  private addHarmonics() {
    if (!this.audioContext || !this.masterGain) return;

    const harmonicFreqs = [216, 432, 864];

    harmonicFreqs.forEach((freq, index) => {
      const osc = this.audioContext!.createOscillator();
      const gain = this.audioContext!.createGain();

      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, this.audioContext!.currentTime);
      gain.gain.linearRampToValueAtTime(0.015, this.audioContext!.currentTime + 5 + index);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start();

      this.oscillators.push(osc);
      this.gainNodes.push(gain);
    });
  }

  private addDrone() {
    if (!this.audioContext || !this.masterGain) return;

    const droneOsc = this.audioContext.createOscillator();
    const droneGain = this.audioContext.createGain();
    const droneLfo = this.audioContext.createOscillator();
    const droneLfoGain = this.audioContext.createGain();

    droneOsc.type = 'sawtooth';
    droneOsc.frequency.setValueAtTime(108, this.audioContext.currentTime);

    droneLfo.frequency.setValueAtTime(0.05, this.audioContext.currentTime);
    droneLfoGain.gain.setValueAtTime(2, this.audioContext.currentTime);

    droneLfo.connect(droneLfoGain);
    droneLfoGain.connect(droneOsc.frequency);

    droneGain.gain.setValueAtTime(0, this.audioContext.currentTime);
    droneGain.gain.linearRampToValueAtTime(0.02, this.audioContext.currentTime + 6);

    const droneFilter = this.audioContext.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 300;
    droneFilter.Q.value = 2;

    droneOsc.connect(droneFilter);
    droneFilter.connect(droneGain);
    droneGain.connect(this.masterGain);

    droneOsc.start();
    droneLfo.start();

    this.oscillators.push(droneOsc);
    this.lfoNodes.push(droneLfo);
    this.gainNodes.push(droneGain);
  }

  private startBellTones() {
    if (!this.audioContext || !this.masterGain) return;

    const bellFrequencies = [528, 396, 639, 741];
    let bellIndex = 0;

    const playBell = () => {
      if (!this.audioContext || !this.masterGain || !this.isPlaying) return;

      const freq = bellFrequencies[bellIndex % bellFrequencies.length];
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);

      gain.gain.setValueAtTime(0.08, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 4);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(this.audioContext.currentTime);
      osc.stop(this.audioContext.currentTime + 4);

      bellIndex++;
    };

    setTimeout(() => {
      playBell();
      this.bellIntervalId = window.setInterval(playBell, 12000);
    }, 8000);
  }

  private addDeepReverbEffect() {
    if (!this.audioContext || !this.masterGain) return;

    const convolver = this.audioContext.createConvolver();
    const reverbGain = this.audioContext.createGain();
    reverbGain.gain.value = 0.5;

    const sampleRate = this.audioContext.sampleRate;
    const length = sampleRate * 6;
    const impulse = this.audioContext.createBuffer(2, length, sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const channelData = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 1.5);
      }
    }

    convolver.buffer = impulse;
    this.masterGain.connect(convolver);
    convolver.connect(reverbGain);
    reverbGain.connect(this.audioContext.destination);
  }

  stop() {
    if (!this.isPlaying || !this.audioContext || !this.masterGain) return;

    if (this.bellIntervalId !== null) {
      clearInterval(this.bellIntervalId);
      this.bellIntervalId = null;
    }

    this.masterGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 3);

    setTimeout(() => {
      this.oscillators.forEach(osc => {
        try {
          osc.stop();
          osc.disconnect();
        } catch (e) {
          console.error('Error stopping oscillator:', e);
        }
      });

      this.lfoNodes.forEach(lfo => {
        try {
          lfo.stop();
          lfo.disconnect();
        } catch (e) {
          console.error('Error stopping LFO:', e);
        }
      });

      this.gainNodes.forEach(gain => gain.disconnect());

      if (this.audioContext) {
        this.audioContext.close();
      }

      this.oscillators = [];
      this.gainNodes = [];
      this.lfoNodes = [];
      this.audioContext = null;
      this.masterGain = null;
      this.isPlaying = false;
    }, 3000);
  }

  setVolume(volume: number) {
    if (this.masterGain && this.audioContext) {
      this.masterGain.gain.setValueAtTime(
        volume * 0.2,
        this.audioContext.currentTime
      );
    }
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }
}
