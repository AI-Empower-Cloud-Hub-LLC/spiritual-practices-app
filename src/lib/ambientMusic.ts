export class AmbientMusicGenerator {
  private audioContext: AudioContext | null = null;
  private oscillators: OscillatorNode[] = [];
  private gainNodes: GainNode[] = [];
  private masterGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private lfoNodes: OscillatorNode[] = [];

  start() {
    if (this.isPlaying) return;

    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.masterGain = this.audioContext.createGain();
    this.masterGain.connect(this.audioContext.destination);
    this.masterGain.gain.setValueAtTime(0, this.audioContext.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.15, this.audioContext.currentTime + 2);

    const healingFrequencies = [
      { freq: 432, detune: 0 },
      { freq: 528, detune: 0 },
      { freq: 639, detune: 0 },
      { freq: 174, detune: 0 }
    ];

    healingFrequencies.forEach((tone, index) => {
      const oscillator = this.audioContext!.createOscillator();
      const gainNode = this.audioContext!.createGain();
      const lfo = this.audioContext!.createOscillator();
      const lfoGain = this.audioContext!.createGain();

      oscillator.type = index % 2 === 0 ? 'sine' : 'triangle';
      oscillator.frequency.setValueAtTime(tone.freq, this.audioContext!.currentTime);

      lfo.frequency.setValueAtTime(0.1 + index * 0.05, this.audioContext!.currentTime);
      lfoGain.gain.setValueAtTime(0.003, this.audioContext!.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(oscillator.frequency);

      const baseGain = 0.06 - index * 0.01;
      gainNode.gain.setValueAtTime(0, this.audioContext!.currentTime);
      gainNode.gain.linearRampToValueAtTime(baseGain, this.audioContext!.currentTime + 3 + index);

      oscillator.connect(gainNode);
      gainNode.connect(this.masterGain!);

      oscillator.start();
      lfo.start();

      this.oscillators.push(oscillator);
      this.gainNodes.push(gainNode);
      this.lfoNodes.push(lfo);
    });

    this.addReverbEffect();
    this.addWhiteNoise();
    this.isPlaying = true;
  }

  private addReverbEffect() {
    if (!this.audioContext || !this.masterGain) return;

    const convolver = this.audioContext.createConvolver();
    const reverbGain = this.audioContext.createGain();
    reverbGain.gain.value = 0.3;

    const sampleRate = this.audioContext.sampleRate;
    const length = sampleRate * 3;
    const impulse = this.audioContext.createBuffer(2, length, sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const channelData = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
      }
    }

    convolver.buffer = impulse;
    this.masterGain.connect(convolver);
    convolver.connect(reverbGain);
    reverbGain.connect(this.audioContext.destination);
  }

  private addWhiteNoise() {
    if (!this.audioContext || !this.masterGain) return;

    const bufferSize = this.audioContext.sampleRate * 2;
    const noiseBuffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.audioContext.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const noiseFilter = this.audioContext.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 400;

    const noiseGain = this.audioContext.createGain();
    noiseGain.gain.setValueAtTime(0, this.audioContext.currentTime);
    noiseGain.gain.linearRampToValueAtTime(0.015, this.audioContext.currentTime + 4);

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    whiteNoise.start();
  }

  stop() {
    if (!this.isPlaying || !this.audioContext || !this.masterGain) return;

    this.masterGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 2);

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
    }, 2000);
  }

  setVolume(volume: number) {
    if (this.masterGain && this.audioContext) {
      this.masterGain.gain.setValueAtTime(
        volume * 0.15,
        this.audioContext.currentTime
      );
    }
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }
}
