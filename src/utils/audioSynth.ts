// Web Audio API Synthesizer for "The Story of You"
// Safe for client-side execution in Next.js

class AudioSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientNode: { oscillator: OscillatorNode; gain: GainNode } | null = null;
  private ambientNode2: { oscillator: OscillatorNode; gain: GainNode } | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isMuted: boolean = false;
  private globalVolume: number = 0.5;

  constructor() {
    // Context is initialized lazily on user interaction
  }

  private initContext() {
    if (this.ctx) return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtxClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.globalVolume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {
      console.error("Web Audio API is not supported in this browser:", e);
    }
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    this.initContext();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.linearRampToValueAtTime(
        muted ? 0 : this.globalVolume,
        this.ctx.currentTime + 0.1
      );
    }
  }

  public setVolume(volume: number) {
    this.globalVolume = Math.max(0, Math.min(1, volume));
    this.initContext();
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setValueAtTime(this.globalVolume, this.ctx.currentTime);
    }
  }

  public getVolume() {
    return this.globalVolume;
  }

  public getMuted() {
    return this.isMuted;
  }

  // Play a soft piano note
  public playNote(freq: number, duration: number = 1.5, type: OscillatorType = 'triangle') {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    
    // Create multiple oscillators for a richer, more realistic sound (overtones)
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);

    // Warm overtone
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, t);

    // Filter to warm up the sound and reduce high-end digital harshness
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.exponentialRampToValueAtTime(150, t + duration);

    // Gain envelope (soft attack, decay, sustain, release)
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.3, t + 0.05); // attack
    gain.gain.exponentialRampToValueAtTime(0.01, t + duration); // decay/release

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc2.start(t);
    
    osc.stop(t + duration + 0.1);
    osc2.stop(t + duration + 0.1);
  }

  // Play a beautiful piano chord
  public playChord(frequencies: number[], duration: number = 2.0) {
    frequencies.forEach((freq, idx) => {
      // Stagger slightly for a realistic "strummed" piano feel
      setTimeout(() => {
        this.playNote(freq, duration);
      }, idx * 45);
    });
  }

  // Soft piano chord progressions
  // E.g., Cmaj9 -> Am9 -> Fmaj7 -> G11
  public playChordNostalgia() {
    // A minor 9: A2 (110), C3 (130.81), E3 (164.81), G3 (196.00), B3 (246.94)
    this.playChord([110.0, 130.81, 164.81, 196.00, 246.94], 3.0);
  }

  public playChordWarm() {
    // F Major 7: F2 (87.31), A3 (220), C4 (261.63), E4 (329.63)
    this.playChord([87.31, 220.00, 261.63, 329.63], 3.0);
  }

  public playChordDrama() {
    // D Minor 9: D2 (73.42), F3 (174.61), A3 (220.00), C4 (261.63), E4 (329.63)
    this.playChord([73.42, 174.61, 220.00, 261.63, 329.63], 4.0);
  }

  public playChordDreamy() {
    // G Major 11: G2 (98), B3 (246.94), D4 (293.66), F#4 (369.99), A4 (440.00), C5 (523.25)
    this.playChord([98.00, 246.94, 293.66, 369.99, 440.00], 3.0);
  }

  // Keyboard typing click
  public playClick() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Very fast pitch drop to simulate a mechanical key hit
    osc.frequency.setValueAtTime(1000, t);
    osc.frequency.exponentialRampToValueAtTime(150, t + 0.03);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.08, t + 0.002);
    gain.gain.linearRampToValueAtTime(0, t + 0.02);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.05);
  }

  // Futuristic scan beep
  public playScanBeep() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, t);
    osc.frequency.linearRampToValueAtTime(1760, t + 0.15);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.1, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  // Futuristic signal unlock sound
  public playUnlock() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, t); // C5
    osc.frequency.setValueAtTime(659.25, t + 0.08); // E5
    osc.frequency.setValueAtTime(783.99, t + 0.16); // G5
    osc.frequency.setValueAtTime(1046.50, t + 0.24); // C6

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(130.81, t); // C3
    osc2.frequency.linearRampToValueAtTime(261.63, t + 0.4); // C4

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.15, t + 0.05);
    gain.gain.setValueAtTime(0.15, t + 0.24);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc2.start(t);
    osc.stop(t + 0.7);
    osc2.stop(t + 0.7);
  }

  // Play a sub-bass kick/beat pulse (CapCut beat)
  public playBeat() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Deep sub drop
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.15);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.4, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.35);
  }

  // CapCut whoosh / transition sweep
  public playWhoosh() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    
    // We synthesize white noise for a realistic whoosh
    const bufferSize = this.ctx.sampleRate * 0.8; // 0.8 seconds
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    // Bandpass frequency sweeps up and down
    filter.frequency.setValueAtTime(100, t);
    filter.frequency.exponentialRampToValueAtTime(2500, t + 0.4);
    filter.frequency.exponentialRampToValueAtTime(150, t + 0.8);
    filter.Q.setValueAtTime(3.0, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.4);
    gain.gain.linearRampToValueAtTime(0, t + 0.8);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start(t);
    noise.stop(t + 0.8);
  }

  // Funny spring boing sound
  public playFunnyBoing() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, t);
    
    // Pitch oscillation like a spring
    for (let i = 0; i < 15; i++) {
      const time = t + (i * 0.03);
      const targetFreq = 220 + (i % 2 === 0 ? 150 - (i * 8) : -100 + (i * 5));
      osc.frequency.linearRampToValueAtTime(targetFreq, time);
    }

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.6);
  }

  // Starts the continuous ambient background drone
  public startAmbientLoop() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.ambientNode) return;

    const t = this.ctx.currentTime;
    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(280, t);

    // Warm, thick base drone (A1 = 55Hz)
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(55.0, t);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.05, t + 3.0); // Slow fade in

    // Second harmonic drone (E2 = 82.41Hz) for nice minor drone feel
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(82.41, t);

    const gain2 = this.ctx.createGain();
    gain2.gain.setValueAtTime(0, t);
    gain2.gain.linearRampToValueAtTime(0.07, t + 4.0); // Slow fade in

    // Connect nodes
    osc.connect(this.filterNode);
    osc2.connect(this.filterNode);
    this.filterNode.connect(gain);
    gain.connect(this.masterGain);
    
    // Connect osc2 gain directly
    gain2.connect(this.masterGain);
    osc2.connect(gain2);

    osc.start(t);
    osc2.start(t);

    this.ambientNode = { oscillator: osc, gain: gain };
    this.ambientNode2 = { oscillator: osc2, gain: gain2 };

    // Apply slow modulation (LFO effect) to the filter cutoff to make it dynamic
    this.modulateFilter();
  }

  private modulateFilter() {
    if (!this.ctx || !this.filterNode) return;
    const t = this.ctx.currentTime;
    
    // Modulate filter frequency slowly up and down between 200Hz and 450Hz
    this.filterNode.frequency.linearRampToValueAtTime(380, t + 8);
    this.filterNode.frequency.linearRampToValueAtTime(220, t + 16);
    
    // Repeat loop recursively
    setTimeout(() => {
      if (this.ambientNode) this.modulateFilter();
    }, 16000);
  }

  // Crossfade the ambient background music to a romantic K-drama string backdrop
  public setChapterMood(mood: 'signal' | 'nostalgia' | 'vogue' | 'funny' | 'drama' | 'capcut' | 'reveal') {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;
    
    const t = this.ctx.currentTime;

    // Adjust the ambient filter and harmonics based on chapter mood
    if (this.filterNode) {
      if (mood === 'signal') {
        this.filterNode.frequency.exponentialRampToValueAtTime(180, t + 1);
        if (this.ambientNode) this.ambientNode.gain.gain.setValueAtTime(0.04, t);
      } else if (mood === 'nostalgia') {
        // Higher cutoff, warmer
        this.filterNode.frequency.exponentialRampToValueAtTime(450, t + 1.5);
      } else if (mood === 'funny') {
        // Open filter, make it bright and slightly chaotic
        this.filterNode.frequency.exponentialRampToValueAtTime(850, t + 1);
      } else if (mood === 'drama') {
        // Deep and rich
        this.filterNode.frequency.exponentialRampToValueAtTime(350, t + 2);
      } else if (mood === 'capcut') {
        // Punchy, low-pass filtered sub-beats
        this.filterNode.frequency.exponentialRampToValueAtTime(150, t + 0.5);
      } else if (mood === 'reveal') {
        // Open up, shimmering bright
        this.filterNode.frequency.exponentialRampToValueAtTime(1200, t + 3);
      }
    }
  }

  // Play a little romantic K-Drama theme melody
  // Notes: E4 -> F#4 -> G#4 -> B4 -> A4 -> G#4 -> E4 -> F#4 -> G#4 -> E4
  public playKDramaTheme() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const notes = [
      { f: 329.63, d: 0.4 }, // E4
      { f: 369.99, d: 0.4 }, // F#4
      { f: 415.30, d: 0.8 }, // G#4
      { f: 493.88, d: 0.8 }, // B4
      { f: 440.00, d: 0.4 }, // A4
      { f: 415.30, d: 0.4 }, // G#4
      { f: 329.63, d: 0.6 }, // E4
      { f: 369.99, d: 0.6 }, // F#4
      { f: 415.30, d: 0.4 }, // G#4
      { f: 329.63, d: 1.2 }  // E4
    ];

    const t = this.ctx.currentTime;
    let accumulatedTime = 0;

    notes.forEach((note) => {
      setTimeout(() => {
        this.playNote(note.f, note.d + 0.5, 'sine');
      }, accumulatedTime * 1000);
      accumulatedTime += note.d;
    });
  }

  // Play a simple celebratory chime sequence (reveal fireworks)
  public playCelebrationChimes() {
    const frequencies = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00];
    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        this.playNote(freq, 0.8, 'sine');
      }, index * 120);
    });
  }

  public stopAll() {
    if (this.ambientNode) {
      try {
        this.ambientNode.oscillator.stop();
        this.ambientNode = null;
      } catch(e) {}
    }
    if (this.ambientNode2) {
      try {
        this.ambientNode2.oscillator.stop();
        this.ambientNode2 = null;
      } catch(e) {}
    }
  }
}

// Export a singleton instance for client-side use
let synthInstance: AudioSynth | null = null;

export const getSynth = (): AudioSynth => {
  if (typeof window === "undefined") {
    // Return dummy object for Server Side Rendering (SSR)
    return {
      setMute: () => {},
      setVolume: () => {},
      getVolume: () => 0.5,
      getMuted: () => false,
      playNote: () => {},
      playChord: () => {},
      playChordNostalgia: () => {},
      playChordWarm: () => {},
      playChordDrama: () => {},
      playChordDreamy: () => {},
      playClick: () => {},
      playScanBeep: () => {},
      playUnlock: () => {},
      playBeat: () => {},
      playWhoosh: () => {},
      playFunnyBoing: () => {},
      startAmbientLoop: () => {},
      setChapterMood: () => {},
      playKDramaTheme: () => {},
      playCelebrationChimes: () => {},
      stopAll: () => {}
    } as any;
  }
  
  if (!synthInstance) {
    synthInstance = new AudioSynth();
  }
  return synthInstance;
};
