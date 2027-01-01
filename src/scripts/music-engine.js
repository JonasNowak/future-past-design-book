import { TRACKS, EQ_BANDS, OUTPUT_ROUTES } from '../data/tracks.js';

/**
 * Shared synchronized Vanilla JS Music Engine.
 * Drives all 6 design-language music mockups simultaneously via pub/sub.
 * Supports mute-safe deterministic playback + optional live Web Audio API synthesis.
 */
class MusicEngine {
  constructor() {
    this.tracks = TRACKS;
    this.eqBands = EQ_BANDS;
    this.outputRoutes = OUTPUT_ROUTES;
    this.state = {
      isPlaying: true,
      currentIndex: 0,
      elapsedSec: 64.0,
      volume: 0.78,
      shuffle: false,
      repeat: 'all', // 'off' | 'all' | 'one'
      searchQuery: '',
      eq: [2.5, 1.0, -0.5, 2.0, 3.0], // dB range [-12, +12]
      filterCutoff: 0.76, // 0..1
      outputRoute: 'dac-usb',
      audioEnabled: false,
      rendition: 1, // 1 = Now Playing, 2 = Library & Queue, 3 = Signal & EQ
      themeMode: 'dark', // 'dark' | 'light'
      simulatedState: 'rest', // 'rest' | 'focus' | 'active' | 'alert'
    };

    this._listeners = new Set();
    this._tickHandle = null;
    this._lastTs = 0;

    // Optional Web Audio API nodes
    this._ctx = null;
    this._masterGain = null;
    this._filter = null;
    this._analyser = null;
    this._oscs = [];
    this._freqBuf = null;

    if (typeof window !== 'undefined') {
      this._startClock();
    }
  }

  getState() {
    const track = this.tracks[this.state.currentIndex];
    const query = this.state.searchQuery.trim().toLowerCase();
    const filteredTracks = query
      ? this.tracks.filter(
          (t) =>
            t.title.toLowerCase().includes(query) ||
            t.artist.toLowerCase().includes(query) ||
            t.album.toLowerCase().includes(query) ||
            t.tags.some((tag) => tag.includes(query))
        )
      : this.tracks;

    return {
      ...this.state,
      track,
      tracks: this.tracks,
      filteredTracks,
      eqBands: this.eqBands,
      outputRoutes: this.outputRoutes,
      progress: track ? Math.min(1, this.state.elapsedSec / track.durationSec) : 0,
    };
  }

  subscribe(fn) {
    this._listeners.add(fn);
    fn(this.getState());
    return () => this._listeners.delete(fn);
  }

  _emit() {
    const snap = this.getState();
    for (const fn of this._listeners) {
      try {
        fn(snap);
      } catch (err) {
        console.error('[MusicEngine listener error]', err);
      }
    }
  }

  _startClock() {
    if (this._tickHandle) return;
    this._lastTs = performance.now();
    this._tickHandle = window.setInterval(() => {
      const now = performance.now();
      const dt = (now - this._lastTs) / 1000;
      this._lastTs = now;
      if (this.state.isPlaying) {
        const track = this.tracks[this.state.currentIndex];
        this.state.elapsedSec += dt;
        if (this.state.elapsedSec >= track.durationSec) {
          if (this.state.repeat === 'one') {
            this.state.elapsedSec = 0;
          } else {
            this.next();
            return;
          }
        }
        this._emit();
      }
    }, 250);
  }

  togglePlay() {
    this.state.isPlaying = !this.state.isPlaying;
    this._syncAudio();
    this._emit();
  }

  setPlaying(val) {
    this.state.isPlaying = Boolean(val);
    this._syncAudio();
    this._emit();
  }

  selectTrack(index) {
    const len = this.tracks.length;
    this.state.currentIndex = ((index % len) + len) % len;
    this.state.elapsedSec = 0;
    this.state.isPlaying = true;
    this._syncAudio();
    this._emit();
  }

  next() {
    if (this.state.shuffle) {
      const nextIdx = (this.state.currentIndex + 1 + Math.floor(Math.random() * (this.tracks.length - 1))) % this.tracks.length;
      this.selectTrack(nextIdx);
    } else {
      this.selectTrack(this.state.currentIndex + 1);
    }
  }

  prev() {
    if (this.state.elapsedSec > 4) {
      this.state.elapsedSec = 0;
      this._emit();
    } else {
      this.selectTrack(this.state.currentIndex - 1);
    }
  }

  seekRatio(ratio) {
    const clamped = Math.max(0, Math.min(1, Number(ratio) || 0));
    const track = this.tracks[this.state.currentIndex];
    this.state.elapsedSec = clamped * track.durationSec;
    this._emit();
  }

  setVolume(val) {
    this.state.volume = Math.max(0, Math.min(1, Number(val) || 0));
    this._syncAudio();
    this._emit();
  }

  toggleShuffle() {
    this.state.shuffle = !this.state.shuffle;
    this._emit();
  }

  cycleRepeat() {
    const order = ['off', 'all', 'one'];
    const idx = (order.indexOf(this.state.repeat) + 1) % order.length;
    this.state.repeat = order[idx];
    this._emit();
  }

  setSearch(q) {
    this.state.searchQuery = String(q ?? '');
    this._emit();
  }

  setEqBand(bandIndex, dbVal) {
    if (bandIndex < 0 || bandIndex >= this.state.eq.length) return;
    const clamped = Math.max(-12, Math.min(12, Number(dbVal) || 0));
    this.state.eq = this.state.eq.map((v, i) => (i === bandIndex ? Math.round(clamped * 2) / 2 : v));
    this._syncAudio();
    this._emit();
  }

  setFilterCutoff(norm) {
    this.state.filterCutoff = Math.max(0.05, Math.min(1, Number(norm) || 0.5));
    this._syncAudio();
    this._emit();
  }

  setOutputRoute(routeId) {
    this.state.outputRoute = routeId;
    this._emit();
  }

  setRendition(num) {
    const n = Number(num);
    if (n === 1 || n === 2 || n === 3) {
      this.state.rendition = n;
      this._emit();
    }
  }

  setThemeMode(mode) {
    if (mode === 'dark' || mode === 'light') {
      this.state.themeMode = mode;
      this._emit();
    }
  }

  setSimulatedState(st) {
    if (['rest', 'focus', 'active', 'alert'].includes(st)) {
      this.state.simulatedState = st;
      this._emit();
    }
  }

  toggleAudioSynth() {
    this.state.audioEnabled = !this.state.audioEnabled;
    this._syncAudio();
    this._emit();
  }

  _syncAudio() {
    if (typeof window === 'undefined') return;
    if (!this.state.audioEnabled || !this.state.isPlaying) {
      if (this._masterGain && this._ctx) {
        this._masterGain.gain.setTargetAtTime(0.0001, this._ctx.currentTime, 0.05);
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!this._ctx) {
      this._ctx = new AudioCtx();
      this._filter = this._ctx.createBiquadFilter();
      this._filter.type = 'lowpass';
      this._masterGain = this._ctx.createGain();
      this._masterGain.gain.value = 0.0001;
      this._analyser = this._ctx.createAnalyser();
      this._analyser.fftSize = 64;
      this._freqBuf = new Uint8Array(this._analyser.frequencyBinCount);

      this._filter.connect(this._masterGain);
      this._masterGain.connect(this._analyser);
      this._analyser.connect(this._ctx.destination);

      const track = this.tracks[this.state.currentIndex];
      this._oscs = track.chord.map((freq, idx) => {
        const osc = this._ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        const g = this._ctx.createGain();
        g.gain.value = 0.18 / (idx + 1);
        osc.connect(g);
        g.connect(this._filter);
        osc.start();
        return osc;
      });
    }

    if (this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }

    const track = this.tracks[this.state.currentIndex];
    const now = this._ctx.currentTime;
    this._oscs.forEach((osc, idx) => {
      const target = track.chord[idx] || track.baseFreq * (idx + 1);
      osc.frequency.setTargetAtTime(target, now, 0.08);
    });
    const cutoffHz = 220 + Math.pow(this.state.filterCutoff, 2) * 5800;
    this._filter.frequency.setTargetAtTime(cutoffHz, now, 0.05);
    this._masterGain.gain.setTargetAtTime(this.state.volume * 0.18, now, 0.06);
  }

  /**
   * Returns normalized [0..1] array of length `bins` for live visualizers.
   * Uses real Web Audio FFT when enabled, or deterministic tempo-locked harmonics otherwise.
   */
  getSpectrumFrame(bins = 16) {
    if (this.state.audioEnabled && this.state.isPlaying && this._analyser && this._freqBuf) {
      this._analyser.getByteFrequencyData(this._freqBuf);
      const out = new Array(bins);
      const step = Math.max(1, Math.floor(this._freqBuf.length / bins));
      for (let i = 0; i < bins; i++) {
        out[i] = Math.min(1, (this._freqBuf[i * step] || 0) / 220);
      }
      return out;
    }

    const track = this.tracks[this.state.currentIndex];
    const t = typeof performance !== 'undefined' ? performance.now() / 1000 : 0;
    const beatHz = (track.bpm || 120) / 60;
    const out = new Array(bins);
    for (let i = 0; i < bins; i++) {
      if (!this.state.isPlaying) {
        out[i] = 0.06 + 0.03 * Math.sin(i * 0.7);
        continue;
      }
      const norm = i / Math.max(1, bins - 1);
      const eqIdx = Math.min(4, Math.floor(norm * 5));
      const eqBoost = 1 + (this.state.eq[eqIdx] || 0) / 20;
      const cutoffAtten = norm > this.state.filterCutoff ? Math.max(0.18, 1 - (norm - this.state.filterCutoff) * 2.2) : 1;
      const wave =
        0.42 +
        0.28 * Math.sin(t * beatHz * Math.PI * 2 + i * 0.55) +
        0.18 * Math.cos(t * beatHz * Math.PI * 1.5 - i * 0.9) +
        0.12 * Math.sin(t * 7.3 + i * 1.7);
      out[i] = Math.max(0.05, Math.min(1, wave * eqBoost * cutoffAtten * (0.4 + 0.6 * this.state.volume)));
    }
    return out;
  }
}

export const musicEngine = new MusicEngine();
