// Advanced Audio Engine for Instrumental Tools
class AudioEngine {
    constructor() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.audioBuffers = new Map();
        this.loadedSamples = new Map();
        this.isInitialized = false;
        this.masterGain = this.audioContext.createGain();
        this.masterGain.connect(this.audioContext.destination);
        this.masterGain.gain.value = 0.7;
        
        // Initialize reverb
        this.reverbNode = this.createReverb();
        this.reverbGain = this.audioContext.createGain();
        this.reverbGain.gain.value = 0.3;
        this.reverbNode.connect(this.reverbGain);
        this.reverbGain.connect(this.masterGain);
        
        this.initializeAudio();
    }

    async initializeAudio() {
        try {
            if (this.audioContext.state === 'suspended') {
                await this.audioContext.resume();
            }
            this.isInitialized = true;
        } catch (error) {
            console.warn('Audio initialization failed:', error);
        }
    }

    createReverb() {
        const convolver = this.audioContext.createConvolver();
        const length = this.audioContext.sampleRate * 2;
        const impulse = this.audioContext.createBuffer(2, length, this.audioContext.sampleRate);
        
        for (let channel = 0; channel < 2; channel++) {
            const channelData = impulse.getChannelData(channel);
            for (let i = 0; i < length; i++) {
                channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
            }
        }
        
        convolver.buffer = impulse;
        return convolver;
    }

    async loadAudioFile(url, name) {
        try {
            const response = await fetch(url);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
            this.audioBuffers.set(name, audioBuffer);
            return audioBuffer;
        } catch (error) {
            console.warn(`Failed to load audio file ${url}:`, error);
            return null;
        }
    }

    playAudioBuffer(bufferName, options = {}) {
        const buffer = this.audioBuffers.get(bufferName);
        if (!buffer) return null;

        const source = this.audioContext.createBufferSource();
        const gainNode = this.audioContext.createGain();
        
        source.buffer = buffer;
        source.connect(gainNode);
        
        if (options.reverb) {
            gainNode.connect(this.reverbNode);
        }
        
        gainNode.connect(this.masterGain);
        
        const volume = options.volume || 0.7;
        const pitch = options.pitch || 1;
        
        gainNode.gain.value = volume;
        source.playbackRate.value = pitch;
        
        const now = this.audioContext.currentTime;
        source.start(now);
        
        if (options.duration) {
            source.stop(now + options.duration);
        }
        
        return source;
    }

    // Guitar Sounds
    playGuitarChord(chordName, type = 'acoustic') {
        const chords = {
            'C': [261.63, 329.63, 392.00, 523.25],
            'G': [196.00, 246.94, 293.66, 392.00],
            'Am': [220.00, 261.63, 329.63, 440.00],
            'F': [174.61, 220.00, 261.63, 349.23],
            'D': [146.83, 185.00, 220.00, 293.66],
            'Em': [164.81, 196.00, 246.94, 329.63]
        };

        const frequencies = chords[chordName];
        if (!frequencies) return;

        const now = this.audioContext.currentTime;
        
        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                this.playGuitarNote(freq, type, { 
                    volume: 0.15,
                    duration: 2,
                    reverb: type === 'acoustic'
                });
            }, index * 30);
        });
    }

    playGuitarNote(frequency, type = 'acoustic', options = {}) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        
        if (options.reverb) {
            gainNode.connect(this.reverbNode);
        }
        gainNode.connect(this.masterGain);

        const now = this.audioContext.currentTime;
        
        if (type === 'acoustic') {
            oscillator.type = 'triangle';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2000, now);
            filter.Q.setValueAtTime(1, now);
        } else if (type === 'electric') {
            oscillator.type = 'sawtooth';
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1500, now);
            filter.Q.setValueAtTime(3, now);
        } else if (type === 'bass') {
            oscillator.type = 'sine';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(500, now);
        }

        oscillator.frequency.setValueAtTime(frequency, now);
        
        const volume = options.volume || 0.3;
        const duration = options.duration || 1.5;
        
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(volume, now + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

        oscillator.start(now);
        oscillator.stop(now + duration);
        
        return oscillator;
    }

    // Piano Sounds
    playPianoNote(frequency, options = {}) {
        const fundamental = this.audioContext.createOscillator();
        const harmonic1 = this.audioContext.createOscillator();
        const harmonic2 = this.audioContext.createOscillator();
        
        const gainNode = this.audioContext.createGain();
        const harmonic1Gain = this.audioContext.createGain();
        const harmonic2Gain = this.audioContext.createGain();
        
        fundamental.connect(gainNode);
        harmonic1.connect(harmonic1Gain);
        harmonic2.connect(harmonic2Gain);
        
        harmonic1Gain.connect(gainNode);
        harmonic2Gain.connect(gainNode);
        
        if (options.reverb) {
            gainNode.connect(this.reverbNode);
        }
        gainNode.connect(this.masterGain);

        const now = this.audioContext.currentTime;
        
        fundamental.type = 'triangle';
        harmonic1.type = 'sine';
        harmonic2.type = 'sine';
        
        fundamental.frequency.setValueAtTime(frequency, now);
        harmonic1.frequency.setValueAtTime(frequency * 2, now);
        harmonic2.frequency.setValueAtTime(frequency * 3, now);
        
        harmonic1Gain.gain.value = 0.3;
        harmonic2Gain.gain.value = 0.1;
        
        const volume = options.volume || 0.4;
        const duration = options.duration || 2;
        
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(volume, now + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

        fundamental.start(now);
        harmonic1.start(now);
        harmonic2.start(now);
        
        fundamental.stop(now + duration);
        harmonic1.stop(now + duration);
        harmonic2.stop(now + duration);
        
        return { fundamental, harmonic1, harmonic2 };
    }

    // Drum Sounds
    playDrumSound(type, options = {}) {
        const now = this.audioContext.currentTime;
        
        switch(type) {
            case 'kick':
                return this.playKick(now, options);
            case 'snare':
                return this.playSnare(now, options);
            case 'hihat':
                return this.playHiHat(now, options);
            case 'crash':
                return this.playCrash(now, options);
            case 'tom':
                return this.playTom(now, options);
            default:
                return null;
        }
    }

    playKick(time, options = {}) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.masterGain);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(60, time);
        oscillator.frequency.exponentialRampToValueAtTime(0.1, time + 0.5);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(100, time);
        
        const volume = options.volume || 0.8;
        gainNode.gain.setValueAtTime(volume, time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.5);
        
        oscillator.start(time);
        oscillator.stop(time + 0.5);
        
        return oscillator;
    }

    playSnare(time, options = {}) {
        // Noise component
        const bufferSize = this.audioContext.sampleRate * 0.2;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.audioContext.createBufferSource();
        noise.buffer = buffer;
        
        const noiseGain = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.masterGain);
        
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(1000, time);
        
        const volume = options.volume || 0.6;
        noiseGain.gain.setValueAtTime(volume, time);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
        
        noise.start(time);
        
        return noise;
    }

    playHiHat(time, options = {}) {
        const bufferSize = this.audioContext.sampleRate * 0.1;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.audioContext.createBufferSource();
        noise.buffer = buffer;
        
        const noiseGain = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.masterGain);
        
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(7000, time);
        
        const volume = options.volume || 0.4;
        noiseGain.gain.setValueAtTime(volume, time);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.1);
        
        noise.start(time);
        
        return noise;
    }

    playCrash(time, options = {}) {
        const bufferSize = this.audioContext.sampleRate * 2;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.audioContext.createBufferSource();
        noise.buffer = buffer;
        
        const noiseGain = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.masterGain);
        
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(5000, time);
        filter.Q.setValueAtTime(0.5, time);
        
        const volume = options.volume || 0.5;
        noiseGain.gain.setValueAtTime(volume, time);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 2);
        
        noise.start(time);
        
        return noise;
    }

    playTom(time, options = {}) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.masterGain);
        
        const frequency = options.frequency || 200;
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, time);
        oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.5, time + 0.3);
        
        const volume = options.volume || 0.6;
        gainNode.gain.setValueAtTime(volume, time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.3);
        
        oscillator.start(time);
        oscillator.stop(time + 0.3);
        
        return oscillator;
    }

    // String Instruments
    playStringInstrument(frequency, type = 'violin', options = {}) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        const lfo = this.audioContext.createOscillator();
        const lfoGain = this.audioContext.createGain();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        
        // Add vibrato
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        
        if (options.reverb) {
            gainNode.connect(this.reverbNode);
        }
        gainNode.connect(this.masterGain);

        const now = this.audioContext.currentTime;
        
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(frequency, now);
        
        // Vibrato settings
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(5, now);
        lfoGain.gain.setValueAtTime(2, now);
        
        filter.type = 'lowpass';
        if (type === 'violin') {
            filter.frequency.setValueAtTime(3000, now);
        } else if (type === 'cello') {
            filter.frequency.setValueAtTime(2000, now);
        } else if (type === 'viola') {
            filter.frequency.setValueAtTime(2500, now);
        }
        
        const volume = options.volume || 0.3;
        const duration = options.duration || 2;
        
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(volume, now + 0.2);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

        oscillator.start(now);
        lfo.start(now);
        oscillator.stop(now + duration);
        lfo.stop(now + duration);
        
        return { oscillator, lfo };
    }

    // Wind Instruments
    playWindInstrument(frequency, type = 'flute', options = {}) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        
        if (options.reverb) {
            gainNode.connect(this.reverbNode);
        }
        gainNode.connect(this.masterGain);

        const now = this.audioContext.currentTime;
        
        if (type === 'flute') {
            oscillator.type = 'sine';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(4000, now);
        } else if (type === 'saxophone') {
            oscillator.type = 'sawtooth';
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1500, now);
            filter.Q.setValueAtTime(2, now);
        } else if (type === 'clarinet') {
            oscillator.type = 'square';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2000, now);
        }
        
        oscillator.frequency.setValueAtTime(frequency, now);
        
        const volume = options.volume || 0.3;
        const duration = options.duration || 1.5;
        
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(volume, now + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

        oscillator.start(now);
        oscillator.stop(now + duration);
        
        return oscillator;
    }

    // Brass Instruments
    playBrassInstrument(frequency, type = 'trumpet', options = {}) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        
        if (options.reverb) {
            gainNode.connect(this.reverbNode);
        }
        gainNode.connect(this.masterGain);

        const now = this.audioContext.currentTime;
        
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(frequency, now);
        
        filter.type = 'bandpass';
        if (type === 'trumpet') {
            filter.frequency.setValueAtTime(2000, now);
            filter.Q.setValueAtTime(5, now);
        } else if (type === 'trombone') {
            filter.frequency.setValueAtTime(1000, now);
            filter.Q.setValueAtTime(3, now);
        } else if (type === 'horn') {
            filter.frequency.setValueAtTime(1500, now);
            filter.Q.setValueAtTime(4, now);
        }
        
        const volume = options.volume || 0.4;
        const duration = options.duration || 1;
        
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(volume, now + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

        oscillator.start(now);
        oscillator.stop(now + duration);
        
        return oscillator;
    }

    // Utility Methods
    setMasterVolume(volume) {
        this.masterGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
    }

    setReverbLevel(level) {
        this.reverbGain.gain.setValueAtTime(level, this.audioContext.currentTime);
    }

    // Preload common audio samples
    async preloadSamples() {
        const samples = [
            { name: 'guitar-acoustic', url: 'music/guitars/acoustic-strum.mp3' },
            { name: 'guitar-electric', url: 'music/guitars/electric-chord.mp3' },
            { name: 'piano-c4', url: 'music/pianos/piano-c4.mp3' },
            { name: 'drum-kick', url: 'music/drums/kick.mp3' },
            { name: 'drum-snare', url: 'music/drums/snare.mp3' },
            { name: 'violin-a4', url: 'music/strings/violin-a4.mp3' },
            { name: 'flute-c5', url: 'music/woodwinds/flute-c5.mp3' },
            { name: 'trumpet-c4', url: 'music/brass/trumpet-c4.mp3' }
        ];

        const loadPromises = samples.map(sample => 
            this.loadAudioFile(sample.url, sample.name)
        );

        try {
            await Promise.all(loadPromises);
            console.log('Audio samples preloaded successfully');
        } catch (error) {
            console.warn('Some audio samples failed to load:', error);
        }
    }
}

// Initialize global audio engine
const audioEngine = new AudioEngine();

// Auto-initialize on user interaction
document.addEventListener('click', () => {
    if (!audioEngine.isInitialized) {
        audioEngine.initializeAudio();
        audioEngine.preloadSamples();
    }
}, { once: true });

// Export for use in other files
window.audioEngine = audioEngine;