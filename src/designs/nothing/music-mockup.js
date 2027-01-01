import { formatTime } from '../../data/tracks.js';

/* ==========================================================================
 * INLINE GEOMETRIC SVG ICONS (1.75–2px stroke, round caps — ZERO emoji)
 * ========================================================================== */

const ICON_PLAY = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>`;
const ICON_PAUSE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/></svg>`;
const ICON_PREV = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="5" x2="6" y2="19"/><polygon points="18,6 10,12 18,18" fill="currentColor" stroke="none"/></svg>`;
const ICON_NEXT = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="5" x2="18" y2="19"/><polygon points="6,6 14,12 6,18" fill="currentColor" stroke="none"/></svg>`;
const ICON_SHUFFLE = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`;
const ICON_REPEAT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`;
const ICON_VOL = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const ICON_SEARCH = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;
const ICON_CLEAR = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;

const GLYPH_RING_DOTS = 36;
const RAIL_DOTS = 28;

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildGlyphRingSVG() {
  const cx = 100;
  const cy = 100;
  const outerR = 84;
  const innerR = 68;
  const dots = [];
  const innerDots = [];

  for (let i = 0; i < GLYPH_RING_DOTS; i++) {
    const angle = (i / GLYPH_RING_DOTS) * Math.PI * 2 - Math.PI / 2;
    const x = (cx + Math.cos(angle) * outerR).toFixed(2);
    const y = (cy + Math.sin(angle) * outerR).toFixed(2);
    dots.push(`<circle class="nt-glyph-dot" data-ring-idx="${i}" cx="${x}" cy="${y}" r="3.2"/>`);
  }

  // Subtle inner reference lattice (12 cardinal ticks)
  for (let j = 0; j < 12; j++) {
    const angle = (j / 12) * Math.PI * 2 - Math.PI / 2;
    const x = (cx + Math.cos(angle) * innerR).toFixed(2);
    const y = (cy + Math.sin(angle) * innerR).toFixed(2);
    innerDots.push(`<circle cx="${x}" cy="${y}" r="1.25" fill="currentColor" opacity="0.22"/>`);
  }

  return `
    <svg class="nt-glyph-svg" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="93" fill="none" stroke="currentColor" stroke-width="0.75" opacity="0.1"/>
      <g>${innerDots.join('')}</g>
      <g data-nt-ring-dots>${dots.join('')}</g>
      <circle data-nt-ring-signal cx="100" cy="6.5" r="3.2" fill="#D71921"/>
    </svg>
  `;
}

function buildRailDotsHTML() {
  let out = '';
  for (let i = 0; i < RAIL_DOTS; i++) {
    out += `<span class="nt-dot-rail__dot" data-rail-idx="${i}"></span>`;
  }
  return out;
}

function formatDb(val) {
  const n = Number(val) || 0;
  const sign = n > 0 ? '+' : '';
  return `${sign}${n.toFixed(1)}`;
}

function formatCutoffHz(norm) {
  const hz = Math.round(220 + Math.pow(norm, 2) * 5800);
  return hz >= 1000 ? `${(hz / 1000).toFixed(1)} kHz` : `${hz} Hz`;
}

/**
 * Mounts the Nothing OS 5 3-Rendition Music Deck.
 * @param {HTMLElement} container
 * @param {object} engine MusicEngine singleton
 * @param {object} options { rendition?: 1|2|3, mode?: 'dark'|'light', compact?: boolean, showRenditionTabs?: boolean }
 */
export function mountMusicMockup(container, engine, options = {}) {
  if (!container || !engine) {
    return {
      setRendition() {},
      setMode() {},
      setSimulatedState() {},
      destroy() {},
    };
  }

  const initialSnap = engine.getState();
  const compact = Boolean(options.compact);
  const showRenditionTabs = options.showRenditionTabs !== false;
  let activeRendition = [1, 2, 3].includes(Number(options.rendition))
    ? Number(options.rendition)
    : initialSnap.rendition || 1;
  let activeMode = options.mode === 'light' || options.mode === 'dark'
    ? options.mode
    : initialSnap.themeMode || 'dark';
  let activeSim = initialSnap.simulatedState || 'rest';

  container.dataset.lang = 'nothing';
  container.dataset.mode = activeMode;
  container.dataset.sim = activeSim;

  const eqBands = initialSnap.eqBands || [];
  const outputRoutes = initialSnap.outputRoutes || [];

  const eqColumnsHTML = eqBands
    .map(
      (b, idx) => `
      <div class="nt-eq-band" data-eq-col="${idx}">
        <span class="nt-eq-db" data-eq-val="${idx}">0.0</span>
        <div
          class="nt-eq-fader"
          role="slider"
          tabindex="0"
          aria-label="${escapeHtml(b.label)} EQ band"
          aria-valuemin="-12"
          aria-valuemax="12"
          aria-valuenow="0"
          data-eq-fader="${idx}"
        >
          <div class="nt-eq-track">
            <span class="nt-eq-zero" aria-hidden="true"></span>
            <span class="nt-eq-fill" data-eq-fill="${idx}"></span>
            <span class="nt-eq-thumb" data-eq-thumb="${idx}"></span>
          </div>
        </div>
        <span class="nt-eq-lbl">${escapeHtml(b.short)}</span>
      </div>
    `
    )
    .join('');

  const routeBtnsHTML = outputRoutes
    .map(
      (r, idx) => `
      <button
        type="button"
        class="nt-seg__btn"
        role="tab"
        aria-selected="${idx === 0 ? 'true' : 'false'}"
        data-route-id="${escapeHtml(r.id)}"
        data-route-idx="${idx}"
      >${escapeHtml(r.short)}</button>
    `
    )
    .join('');

  const tabsHTML = showRenditionTabs
    ? `
      <div class="nt-seg" role="tablist" aria-label="Music deck rendition" style="--nt-seg-count: 3; --nt-seg-index: ${activeRendition - 1};" data-nt-rend-seg>
        <span class="nt-seg__thumb" aria-hidden="true"></span>
        <button type="button" class="nt-seg__btn" role="tab" aria-selected="${activeRendition === 1}" data-rend-btn="1">01 Play</button>
        <button type="button" class="nt-seg__btn" role="tab" aria-selected="${activeRendition === 2}" data-rend-btn="2">02 Queue</button>
        <button type="button" class="nt-seg__btn" role="tab" aria-selected="${activeRendition === 3}" data-rend-btn="3">03 EQ</button>
      </div>
    `
    : '';

  container.innerHTML = `
    <div class="nt-deck${compact ? ' nt-deck--compact' : ''}" data-nt-deck>
      <!-- Header -->
      <header class="nt-deck-top">
        <div class="nt-brand-lockup">
          <span class="nt-led-dot nt-led-dot--signal" data-nt-live-dot></span>
          <span class="nt-brand-word">AUDIO ( 5 )</span>
          <span class="nt-brand-sub" data-nt-header-fmt>FLAC</span>
        </div>
        <button type="button" class="nt-synth-pill" aria-pressed="false" data-nt-synth-btn>
          <span>SYNTH</span>
          <span data-nt-synth-state>OFF</span>
        </button>
      </header>

      <!-- Simulated Alert Strip (visible in data-sim="alert") -->
      <div class="nt-alert-strip" role="status" aria-live="polite">
        <span style="display:inline-flex;align-items:center;gap:7px;">
          <span class="nt-led-dot nt-led-dot--signal"></span>
          <span>SIGNAL CLIP · BUFFER UNDERRUN</span>
        </span>
        <span class="nt-mono">-0.0 dBFS</span>
      </div>

      ${tabsHTML}

      <div class="nt-panels">
        <!-- ============================================================
             RENDITION 1: NOW PLAYING / GLYPH LED RING
             ============================================================ -->
        <section class="nt-panel${activeRendition === 1 ? ' is-active' : ''}" data-nt-panel="1" aria-label="Now Playing">
          <div class="nt-r1-layout">
            <!-- Hero Circular Glyph LED Ring -->
            <div class="nt-glyph-stage">
              <div
                class="nt-glyph-ring-box"
                role="slider"
                tabindex="0"
                aria-label="Circular Glyph playback scrub ring"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow="25"
                data-nt-glyph-ring
              >
                ${buildGlyphRingSVG()}
                <div class="nt-glyph-center">
                  <div class="nt-doto-timer" data-nt-doto-time>01:04</div>
                  <div class="nt-timer-sub">
                    <span class="nt-led-dot nt-led-dot--signal" style="width:5px;height:5px;" data-nt-center-dot></span>
                    <span data-nt-play-status>PLAYING</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Telemetry Card, Dot Rail, Transport & Volume -->
            <div class="nt-r1-col">
              <div class="nt-card nt-track-meta">
                <div class="nt-track-head">
                  <div style="min-width:0;">
                    <h3 class="nt-track-title" data-nt-title>—</h3>
                    <p class="nt-track-artist" data-nt-artist>—</p>
                  </div>
                  <span class="nt-track-num" data-nt-num>01</span>
                </div>
                <div class="nt-telemetry-strip">
                  <span class="nt-telem-tag" data-nt-bpm>118 BPM</span>
                  <span class="nt-telem-tag" data-nt-key>A MIN</span>
                  <span class="nt-telem-tag" data-nt-format>FLAC 24/48</span>
                </div>
              </div>

              <!-- Scrubbable Dot Progress Rail -->
              <div class="nt-scrub-box">
                <div class="nt-dot-rail-wrap">
                  <div class="nt-dot-rail" data-nt-rail-dots>${buildRailDotsHTML()}</div>
                  <input
                    type="range"
                    class="nt-dot-rail-input"
                    min="0"
                    max="1000"
                    value="0"
                    aria-label="Seek track position"
                    data-nt-seek-input
                  />
                </div>
                <div class="nt-time-row">
                  <span data-nt-elapsed>00:00</span>
                  <span data-nt-duration>00:00</span>
                </div>
              </div>

              <!-- Tactile Transport Controls -->
              <div class="nt-transport">
                <button type="button" class="nt-icon-btn nt-icon-btn--ghost" aria-label="Toggle shuffle" aria-pressed="false" data-nt-shuffle>
                  ${ICON_SHUFFLE}
                </button>
                <button type="button" class="nt-icon-btn" aria-label="Previous track" data-nt-prev>
                  ${ICON_PREV}
                </button>
                <button type="button" class="nt-play-capsule" aria-label="Play or pause" data-nt-play>
                  <span data-nt-play-icon style="display:inline-flex;">${ICON_PAUSE}</span>
                  <span data-nt-play-lbl>PAUSE</span>
                </button>
                <button type="button" class="nt-icon-btn" aria-label="Next track" data-nt-next>
                  ${ICON_NEXT}
                </button>
                <button type="button" class="nt-icon-btn nt-icon-btn--ghost" aria-label="Cycle repeat mode" aria-pressed="false" data-nt-repeat>
                  ${ICON_REPEAT}
                  <span class="nt-repeat-badge" data-nt-repeat-badge></span>
                </button>
              </div>

              <!-- Volume Bar -->
              <div class="nt-vol-row">
                <span class="nt-vol-icon">${ICON_VOL}</span>
                <div class="nt-slider-track" style="--nt-pct: 78%;" data-nt-vol-track>
                  <div class="nt-slider-rail"><div class="nt-slider-fill"></div></div>
                  <input
                    type="range"
                    class="nt-range"
                    min="0"
                    max="100"
                    value="78"
                    aria-label="Output volume"
                    data-nt-vol-input
                  />
                </div>
                <span class="nt-vol-val" data-nt-vol-val>78%</span>
              </div>
            </div>
          </div>
        </section>

        <!-- ============================================================
             RENDITION 2: LIBRARY & QUEUE
             ============================================================ -->
        <section class="nt-panel${activeRendition === 2 ? ' is-active' : ''}" data-nt-panel="2" aria-label="Library and Queue">
          <div class="nt-r2-bar">
            <div class="nt-input-wrap">
              <span class="nt-input-icon">${ICON_SEARCH}</span>
              <input
                type="search"
                class="nt-input"
                placeholder="Search tracks, artists, tags..."
                aria-label="Search music library"
                data-nt-search-input
              />
              <button type="button" class="nt-input-clear" aria-label="Clear search" data-nt-search-clear hidden>
                ${ICON_CLEAR}
              </button>
            </div>
            <span class="nt-r2-count" data-nt-track-count>06/06</span>
          </div>

          <div class="nt-track-list" role="list" data-nt-track-list></div>

          <div class="nt-r2-footer">
            <div class="nt-r2-now">
              <span class="nt-led-dot nt-led-dot--signal" data-nt-r2-dot></span>
              <span class="nt-r2-now-title" data-nt-r2-title>—</span>
            </div>
            <div style="display:inline-flex;align-items:center;gap:8px;flex-shrink:0;">
              <span class="nt-mono" style="font-size:0.6875rem;color:var(--nt-text-dim);" data-nt-r2-time>00:00</span>
              <button type="button" class="nt-icon-btn" style="width:30px;height:30px;" aria-label="Toggle playback" data-nt-r2-play>
                ${ICON_PAUSE}
              </button>
            </div>
          </div>
        </section>

        <!-- ============================================================
             RENDITION 3: SIGNAL & EQ CONSOLE
             ============================================================ -->
        <section class="nt-panel${activeRendition === 3 ? ' is-active' : ''}" data-nt-panel="3" aria-label="Signal and EQ Console">
          <!-- Live 16-Band Dot-Matrix Canvas Spectrum -->
          <div class="nt-spec-card">
            <div class="nt-spec-head">
              <span class="nt-kicker">GLYPH FFT MATRIX · 16-CH</span>
              <span class="nt-mono nt-kicker" data-nt-spec-meta>118 BPM · 24/48</span>
            </div>
            <canvas class="nt-spec-canvas" data-nt-spec-canvas aria-label="Live dot-matrix audio spectrum visualizer"></canvas>
          </div>

          <div class="nt-r3-controls">
            <!-- 5-Band Tactile EQ Sliders -->
            <div class="nt-card nt-eq-card">
              <div class="nt-spec-head">
                <span class="nt-kicker">5-BAND EQUALIZER</span>
                <button type="button" class="nt-btn nt-btn--outline nt-btn--sm" style="min-height:24px;padding:2px 9px;font-size:0.6rem;" data-nt-eq-flat>
                  FLAT
                </button>
              </div>
              <div class="nt-eq-grid">
                ${eqColumnsHTML}
              </div>
            </div>

            <!-- Filter Cutoff & Output Route -->
            <div class="nt-r3-side">
              <div class="nt-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="nt-spec-head">
                  <span class="nt-kicker">LOWPASS FILTER</span>
                  <span class="nt-mono" style="font-size:0.75rem;" data-nt-cutoff-val>3.6 kHz</span>
                </div>
                <div class="nt-slider-track" style="--nt-pct: 76%;" data-nt-cutoff-track>
                  <div class="nt-slider-rail"><div class="nt-slider-fill"></div></div>
                  <div class="nt-slider-notches" aria-hidden="true">
                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                  </div>
                  <input
                    type="range"
                    class="nt-range"
                    min="5"
                    max="100"
                    value="76"
                    aria-label="Lowpass filter cutoff"
                    data-nt-cutoff-input
                  />
                </div>
              </div>

              <div class="nt-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="nt-spec-head">
                  <span class="nt-kicker">OUTPUT ROUTE</span>
                  <span class="nt-led-dot nt-led-dot--signal" style="width:6px;height:6px;"></span>
                </div>
                <div
                  class="nt-seg"
                  role="tablist"
                  aria-label="Audio output route"
                  style="--nt-seg-count: ${Math.max(1, outputRoutes.length)}; --nt-seg-index: 0;"
                  data-nt-route-seg
                >
                  <span class="nt-seg__thumb" aria-hidden="true"></span>
                  ${routeBtnsHTML}
                </div>
                <div class="nt-route-detail">
                  <span data-nt-route-label>USB-C DAC · 48kHz</span>
                  <span data-nt-route-rate>LOCKED</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;

  /* ========================================================================
   * DOM REFERENCES (Persistent — updated in-place on every engine snapshot)
   * ======================================================================== */

  const liveDot = container.querySelector('[data-nt-live-dot]');
  const headerFmt = container.querySelector('[data-nt-header-fmt]');
  const synthBtn = container.querySelector('[data-nt-synth-btn]');
  const synthStateEl = container.querySelector('[data-nt-synth-state]');

  const rendSeg = container.querySelector('[data-nt-rend-seg]');
  const rendBtns = Array.from(container.querySelectorAll('[data-rend-btn]'));
  const panels = new Map(
    [1, 2, 3].map((n) => [n, container.querySelector(`[data-nt-panel="${n}"]`)])
  );

  // Rendition 1 refs
  const glyphRingBox = container.querySelector('[data-nt-glyph-ring]');
  const ringDots = Array.from(container.querySelectorAll('[data-ring-idx]'));
  const ringSignalDot = container.querySelector('[data-nt-ring-signal]');
  const dotoTimeEl = container.querySelector('[data-nt-doto-time]');
  const centerDot = container.querySelector('[data-nt-center-dot]');
  const playStatusEl = container.querySelector('[data-nt-play-status]');
  const titleEl = container.querySelector('[data-nt-title]');
  const artistEl = container.querySelector('[data-nt-artist]');
  const numEl = container.querySelector('[data-nt-num]');
  const bpmEl = container.querySelector('[data-nt-bpm]');
  const keyEl = container.querySelector('[data-nt-key]');
  const formatEl = container.querySelector('[data-nt-format]');
  const railDots = Array.from(container.querySelectorAll('[data-rail-idx]'));
  const seekInput = container.querySelector('[data-nt-seek-input]');
  const elapsedEl = container.querySelector('[data-nt-elapsed]');
  const durationEl = container.querySelector('[data-nt-duration]');
  const shuffleBtn = container.querySelector('[data-nt-shuffle]');
  const prevBtn = container.querySelector('[data-nt-prev]');
  const playBtn = container.querySelector('[data-nt-play]');
  const playIconEl = container.querySelector('[data-nt-play-icon]');
  const playLblEl = container.querySelector('[data-nt-play-lbl]');
  const nextBtn = container.querySelector('[data-nt-next]');
  const repeatBtn = container.querySelector('[data-nt-repeat]');
  const repeatBadge = container.querySelector('[data-nt-repeat-badge]');
  const volTrack = container.querySelector('[data-nt-vol-track]');
  const volInput = container.querySelector('[data-nt-vol-input]');
  const volValEl = container.querySelector('[data-nt-vol-val]');

  // Rendition 2 refs
  const searchInput = container.querySelector('[data-nt-search-input]');
  const searchClear = container.querySelector('[data-nt-search-clear]');
  const trackCountEl = container.querySelector('[data-nt-track-count]');
  const trackListEl = container.querySelector('[data-nt-track-list]');
  const r2Dot = container.querySelector('[data-nt-r2-dot]');
  const r2Title = container.querySelector('[data-nt-r2-title]');
  const r2Time = container.querySelector('[data-nt-r2-time]');
  const r2PlayBtn = container.querySelector('[data-nt-r2-play]');

  // Rendition 3 refs
  const specMetaEl = container.querySelector('[data-nt-spec-meta]');
  const specCanvas = container.querySelector('[data-nt-spec-canvas]');
  const eqFlatBtn = container.querySelector('[data-nt-eq-flat]');
  const eqFaders = eqBands.map((_, idx) => ({
    fader: container.querySelector(`[data-eq-fader="${idx}"]`),
    fill: container.querySelector(`[data-eq-fill="${idx}"]`),
    thumb: container.querySelector(`[data-eq-thumb="${idx}"]`),
    val: container.querySelector(`[data-eq-val="${idx}"]`),
  }));
  const cutoffTrack = container.querySelector('[data-nt-cutoff-track]');
  const cutoffInput = container.querySelector('[data-nt-cutoff-input]');
  const cutoffValEl = container.querySelector('[data-nt-cutoff-val]');
  const routeSeg = container.querySelector('[data-nt-route-seg]');
  const routeBtns = Array.from(container.querySelectorAll('[data-route-id]'));
  const routeLabelEl = container.querySelector('[data-nt-route-label]');

  /* ========================================================================
   * INTERACTION STATE & SPECTRUM CANVAS LOOP
   * ======================================================================== */

  let isDestroyed = false;
  let isScrubbing = false;
  let scrubRatio = 0;
  let lastSnap = initialSnap;
  let lastListSignature = '';

  let rafId = null;
  const peakHolds = new Float32Array(16);
  let canvasCssW = 0;
  let canvasCssH = 0;

  function syncCanvasSize() {
    if (!specCanvas) return;
    const rect = specCanvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (w !== canvasCssW || h !== canvasCssH || specCanvas.width !== Math.round(w * dpr)) {
      canvasCssW = w;
      canvasCssH = h;
      specCanvas.width = Math.round(w * dpr);
      specCanvas.height = Math.round(h * dpr);
    }
  }

  function drawSpectrumFrame() {
    if (isDestroyed) return;
    if (activeRendition !== 3) {
      rafId = null;
      return;
    }

    syncCanvasSize();
    const ctx = specCanvas.getContext('2d');
    if (ctx && canvasCssW > 0 && canvasCssH > 0) {
      const dpr = specCanvas.width / canvasCssW;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, canvasCssW, canvasCssH);

      const bins = 16;
      const rows = 9;
      const frame = engine.getSpectrumFrame(bins);
      const isLight = container.dataset.mode === 'light';
      const unlitColor = isLight ? 'rgba(10, 10, 10, 0.11)' : 'rgba(255, 255, 255, 0.11)';
      const litColor = isLight ? '#0A0A0A' : '#FFFFFF';
      const peakColor = '#D71921';

      const padX = 8;
      const padY = 8;
      const innerW = canvasCssW - padX * 2;
      const innerH = canvasCssH - padY * 2;
      const colStep = innerW / bins;
      const rowStep = innerH / rows;
      const radius = Math.max(1.8, Math.min(colStep, rowStep) * 0.31);

      for (let c = 0; c < bins; c++) {
        const v = Math.max(0, Math.min(1, frame[c] || 0));
        if (v >= peakHolds[c]) {
          peakHolds[c] = v;
        } else {
          peakHolds[c] = Math.max(v, peakHolds[c] - 0.015);
        }

        const litRows = Math.round(v * rows);
        const peakRow = Math.min(rows - 1, Math.max(0, Math.round(peakHolds[c] * rows) - 1));
        const cx = padX + colStep * (c + 0.5);

        for (let r = 0; r < rows; r++) {
          // r = 0 at bottom, r = rows - 1 at top
          const cy = padY + innerH - rowStep * (r + 0.5);
          const isLit = r < litRows;
          const isPeak = peakHolds[c] > 0.14 && r === peakRow;
          const isHot = r >= rows - 2;

          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);

          if (isPeak && (isHot || peakHolds[c] > 0.72)) {
            ctx.fillStyle = peakColor;
          } else if (isLit) {
            ctx.fillStyle = isHot && litRows === rows ? peakColor : litColor;
          } else if (isPeak) {
            ctx.fillStyle = litColor;
          } else {
            ctx.fillStyle = unlitColor;
          }
          ctx.fill();
        }
      }
      ctx.restore();
    }

    rafId = window.requestAnimationFrame(drawSpectrumFrame);
  }

  function ensureSpectrumLoop() {
    if (isDestroyed) return;
    if (activeRendition === 3) {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(drawSpectrumFrame);
      }
    } else if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  let resizeObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      if (activeRendition === 3) syncCanvasSize();
    });
    resizeObserver.observe(specCanvas);
  }

  /* ========================================================================
   * IN-PLACE UI UPDATES
   * ======================================================================== */

  function updateProgressVisuals(ratio, durationSec, isPlaying) {
    const clamped = Math.max(0, Math.min(1, ratio || 0));
    const displaySec = clamped * (durationSec || 0);

    // Update circular 36-dot SVG Glyph Ring
    const litRingCount = Math.round(clamped * GLYPH_RING_DOTS);
    ringDots.forEach((dot, i) => {
      const lit = i < litRingCount;
      const head = litRingCount > 0 && i === litRingCount - 1;
      dot.classList.toggle('is-lit', lit);
      dot.classList.toggle('is-head', head);
      dot.setAttribute('r', head ? '4.1' : lit ? '3.3' : '2.7');
    });
    if (ringSignalDot) {
      ringSignalDot.setAttribute('opacity', isPlaying ? '1' : '0.35');
    }
    if (glyphRingBox) {
      glyphRingBox.setAttribute('aria-valuenow', String(Math.round(clamped * 100)));
    }

    // Update hero Doto timer & elapsed readout
    const formatted = formatTime(displaySec);
    if (dotoTimeEl.textContent !== formatted) dotoTimeEl.textContent = formatted;
    if (elapsedEl.textContent !== formatted) elapsedEl.textContent = formatted;
    if (r2Time.textContent !== formatted) r2Time.textContent = formatted;

    // Update scrubbable 28-dot horizontal rail
    const litRailCount = Math.round(clamped * RAIL_DOTS);
    railDots.forEach((dot, i) => {
      const lit = i < litRailCount;
      const head = litRailCount > 0 && i === litRailCount - 1;
      dot.classList.toggle('is-lit', lit && !head);
      dot.classList.toggle('is-head', head);
    });

    if (!isScrubbing) {
      seekInput.value = String(Math.round(clamped * 1000));
    }
  }

  function renderTrackListIfNeeded(snap) {
    const activeId = snap.track ? snap.track.id : '';
    const sig = `${snap.filteredTracks.map((t) => t.id).join(',')}|${activeId}|${snap.isPlaying ? '1' : '0'}`;
    if (sig === lastListSignature) return;
    lastListSignature = sig;

    if (snap.filteredTracks.length === 0) {
      trackListEl.innerHTML = `
        <div class="nt-empty-state">
          <span>No matching tracks for "${escapeHtml(snap.searchQuery)}"</span>
          <button type="button" class="nt-btn nt-btn--outline nt-btn--sm" data-nt-reset-search>Reset Filter</button>
        </div>
      `;
      const resetBtn = trackListEl.querySelector('[data-nt-reset-search]');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          engine.setSearch('');
          searchInput.focus();
        });
      }
      return;
    }

    trackListEl.innerHTML = snap.filteredTracks
      .map((t) => {
        const isCurrent = t.id === activeId;
        const realIdx = snap.tracks.findIndex((item) => item.id === t.id);
        const idxMarkup = isCurrent
          ? `<span class="nt-led-dot ${snap.isPlaying ? 'nt-led-dot--signal' : 'nt-led-dot--dim'}"></span>`
          : escapeHtml(t.number);
        return `
          <button
            type="button"
            class="nt-track-row${isCurrent ? ' is-active' : ''}"
            role="listitem"
            data-track-real-idx="${realIdx}"
          >
            <span class="nt-track-row__idx">${idxMarkup}</span>
            <span class="nt-track-row__info">
              <span class="nt-track-row__title">${escapeHtml(t.title)}</span>
              <span class="nt-track-row__sub">${escapeHtml(t.artist)} · ${escapeHtml(t.album)}</span>
            </span>
            <span class="nt-track-row__stats">
              <span class="nt-track-row__bpm">${t.bpm} BPM</span>
              <span>${formatTime(t.durationSec)}</span>
            </span>
          </button>
        `;
      })
      .join('');
  }

  function updateFromEngine(snap) {
    if (isDestroyed) return;
    lastSnap = snap;
    const track = snap.track;

    // Header status
    liveDot.className = `nt-led-dot ${snap.isPlaying ? 'nt-led-dot--signal' : 'nt-led-dot--dim'}`;
    if (track) {
      headerFmt.textContent = track.format;
    }
    synthBtn.setAttribute('aria-pressed', String(Boolean(snap.audioEnabled)));
    synthStateEl.textContent = snap.audioEnabled ? 'LIVE' : 'OFF';

    // Rendition 1: Track telemetry
    if (track) {
      if (titleEl.textContent !== track.title) titleEl.textContent = track.title;
      const subText = `${track.artist} · ${track.album}`;
      if (artistEl.textContent !== subText) artistEl.textContent = subText;
      if (numEl.textContent !== track.number) numEl.textContent = track.number;
      bpmEl.textContent = `${track.bpm} BPM`;
      keyEl.textContent = track.key.toUpperCase();
      formatEl.textContent = track.format;
      durationEl.textContent = formatTime(track.durationSec);
      r2Title.textContent = track.title;
      specMetaEl.textContent = `${track.bpm} BPM · ${track.format}`;
    }

    // Play / Pause states
    playStatusEl.textContent = snap.isPlaying ? 'PLAYING' : 'PAUSED';
    centerDot.className = `nt-led-dot ${snap.isPlaying ? 'nt-led-dot--signal' : 'nt-led-dot--dim'}`;
    r2Dot.className = `nt-led-dot ${snap.isPlaying ? 'nt-led-dot--signal' : 'nt-led-dot--dim'}`;
    playIconEl.innerHTML = snap.isPlaying ? ICON_PAUSE : ICON_PLAY;
    playLblEl.textContent = snap.isPlaying ? 'PAUSE' : 'PLAY';
    r2PlayBtn.innerHTML = snap.isPlaying ? ICON_PAUSE : ICON_PLAY;

    // Progress (preserve scrub preview while dragging)
    updateProgressVisuals(
      isScrubbing ? scrubRatio : snap.progress,
      track ? track.durationSec : 0,
      snap.isPlaying
    );

    // Shuffle / Repeat
    shuffleBtn.setAttribute('aria-pressed', String(Boolean(snap.shuffle)));
    repeatBtn.setAttribute('aria-pressed', String(snap.repeat !== 'off'));
    repeatBadge.textContent = snap.repeat === 'one' ? '1' : '';

    // Volume
    const volPct = Math.round((snap.volume ?? 0.78) * 100);
    volTrack.style.setProperty('--nt-pct', `${volPct}%`);
    if (document.activeElement !== volInput) {
      volInput.value = String(volPct);
    }
    volValEl.textContent = `${volPct}%`;

    // Rendition 2: Search input (preserve focus!) & Track list
    if (document.activeElement !== searchInput && searchInput.value !== snap.searchQuery) {
      searchInput.value = snap.searchQuery;
    }
    searchClear.hidden = !snap.searchQuery;
    trackCountEl.textContent = `${String(snap.filteredTracks.length).padStart(2, '0')}/${String(snap.tracks.length).padStart(2, '0')}`;
    renderTrackListIfNeeded(snap);

    // Rendition 3: EQ bands
    (snap.eq || []).forEach((db, idx) => {
      const ui = eqFaders[idx];
      if (!ui || !ui.fader) return;
      ui.val.textContent = formatDb(db);
      ui.fader.setAttribute('aria-valuenow', String(db));
      // Map [-12, +12] to [100%, 0%] vertical top coordinate
      const norm = (db + 12) / 24; // 0 = bottom (-12), 1 = top (+12)
      const thumbTop = (1 - norm) * 100;
      ui.thumb.style.top = `${thumbTop}%`;
      if (db >= 0) {
        ui.fill.style.top = `${thumbTop}%`;
        ui.fill.style.height = `${50 - thumbTop}%`;
      } else {
        ui.fill.style.top = '50%';
        ui.fill.style.height = `${thumbTop - 50}%`;
      }
    });

    // Rendition 3: Filter cutoff
    const cutPct = Math.round((snap.filterCutoff ?? 0.76) * 100);
    cutoffTrack.style.setProperty('--nt-pct', `${cutPct}%`);
    if (document.activeElement !== cutoffInput) {
      cutoffInput.value = String(cutPct);
    }
    cutoffValEl.textContent = formatCutoffHz(snap.filterCutoff ?? 0.76);

    // Rendition 3: Output routes
    const activeRouteIdx = Math.max(
      0,
      outputRoutes.findIndex((r) => r.id === snap.outputRoute)
    );
    routeSeg.style.setProperty('--nt-seg-index', String(activeRouteIdx));
    routeBtns.forEach((btn, idx) => {
      btn.setAttribute('aria-selected', String(idx === activeRouteIdx));
    });
    if (outputRoutes[activeRouteIdx]) {
      routeLabelEl.textContent = outputRoutes[activeRouteIdx].label;
    }
  }

  /* ========================================================================
   * EVENT WIRING
   * ======================================================================== */

  function applyRendition(r) {
    const num = Number(r);
    if (num !== 1 && num !== 2 && num !== 3) return;
    activeRendition = num;
    panels.forEach((el, idx) => {
      if (el) el.classList.toggle('is-active', idx === activeRendition);
    });
    if (rendSeg) {
      rendSeg.style.setProperty('--nt-seg-index', String(activeRendition - 1));
      rendBtns.forEach((btn) => {
        btn.setAttribute('aria-selected', String(Number(btn.getAttribute('data-rend-btn')) === activeRendition));
      });
    }
    ensureSpectrumLoop();
  }

  rendBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = Number(btn.getAttribute('data-rend-btn'));
      applyRendition(next);
    });
  });

  synthBtn.addEventListener('click', () => engine.toggleAudioSynth());

  // Transport buttons
  playBtn.addEventListener('click', () => engine.togglePlay());
  r2PlayBtn.addEventListener('click', () => engine.togglePlay());
  prevBtn.addEventListener('click', () => engine.prev());
  nextBtn.addEventListener('click', () => engine.next());
  shuffleBtn.addEventListener('click', () => engine.toggleShuffle());
  repeatBtn.addEventListener('click', () => engine.cycleRepeat());

  // Scrubbable Dot Progress Rail (preview on drag, commit on change/release)
  seekInput.addEventListener('pointerdown', () => {
    isScrubbing = true;
    scrubRatio = Number(seekInput.value) / 1000;
  });
  seekInput.addEventListener('input', () => {
    isScrubbing = true;
    scrubRatio = Number(seekInput.value) / 1000;
    updateProgressVisuals(
      scrubRatio,
      lastSnap.track ? lastSnap.track.durationSec : 0,
      lastSnap.isPlaying
    );
  });
  const commitRailSeek = () => {
    if (!isScrubbing) return;
    isScrubbing = false;
    engine.seekRatio(Number(seekInput.value) / 1000);
  };
  seekInput.addEventListener('change', commitRailSeek);
  seekInput.addEventListener('pointerup', commitRailSeek);

  // Interactive Circular SVG Glyph Ring Scrubbing
  let ringDragging = false;
  const ratioFromRingEvent = (e) => {
    const rect = glyphRingBox.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = Math.atan2(e.clientX - cx, -(e.clientY - cy)); // 0 at 12 o'clock
    const norm = (angle < 0 ? angle + Math.PI * 2 : angle) / (Math.PI * 2);
    return Math.max(0, Math.min(1, norm));
  };

  glyphRingBox.addEventListener('pointerdown', (e) => {
    ringDragging = true;
    isScrubbing = true;
    glyphRingBox.setPointerCapture(e.pointerId);
    scrubRatio = ratioFromRingEvent(e);
    updateProgressVisuals(
      scrubRatio,
      lastSnap.track ? lastSnap.track.durationSec : 0,
      lastSnap.isPlaying
    );
  });
  glyphRingBox.addEventListener('pointermove', (e) => {
    if (!ringDragging) return;
    scrubRatio = ratioFromRingEvent(e);
    updateProgressVisuals(
      scrubRatio,
      lastSnap.track ? lastSnap.track.durationSec : 0,
      lastSnap.isPlaying
    );
  });
  const finishRingDrag = (e) => {
    if (!ringDragging) return;
    ringDragging = false;
    isScrubbing = false;
    if (glyphRingBox.hasPointerCapture(e.pointerId)) {
      glyphRingBox.releasePointerCapture(e.pointerId);
    }
    engine.seekRatio(scrubRatio);
  };
  glyphRingBox.addEventListener('pointerup', finishRingDrag);
  glyphRingBox.addEventListener('pointercancel', finishRingDrag);
  glyphRingBox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      engine.seekRatio(Math.min(1, (lastSnap.progress || 0) + 0.05));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      engine.seekRatio(Math.max(0, (lastSnap.progress || 0) - 0.05));
    }
  });

  // Volume
  volInput.addEventListener('input', () => {
    engine.setVolume(Number(volInput.value) / 100);
  });

  // Rendition 2: Search & Track click delegation
  searchInput.addEventListener('input', () => {
    engine.setSearch(searchInput.value);
  });
  searchClear.addEventListener('click', () => {
    engine.setSearch('');
    searchInput.focus();
  });
  trackListEl.addEventListener('click', (e) => {
    const row = e.target.closest('[data-track-real-idx]');
    if (!row) return;
    const idx = Number(row.getAttribute('data-track-real-idx'));
    if (!Number.isNaN(idx) && idx >= 0) {
      engine.selectTrack(idx);
    }
  });

  // Rendition 3: Pointer-captured Vertical EQ Faders
  eqFaders.forEach(({ fader }, idx) => {
    if (!fader) return;
    let dragging = false;

    const applyFromClientY = (clientY) => {
      const trackEl = fader.querySelector('.nt-eq-track');
      const rect = trackEl.getBoundingClientRect();
      const norm = 1 - Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const db = Math.round((norm * 24 - 12) * 2) / 2;
      engine.setEqBand(idx, db);
    };

    fader.addEventListener('pointerdown', (e) => {
      dragging = true;
      fader.setPointerCapture(e.pointerId);
      applyFromClientY(e.clientY);
    });
    fader.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      applyFromClientY(e.clientY);
    });
    const endEqDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      if (fader.hasPointerCapture(e.pointerId)) {
        fader.releasePointerCapture(e.pointerId);
      }
    };
    fader.addEventListener('pointerup', endEqDrag);
    fader.addEventListener('pointercancel', endEqDrag);
    fader.addEventListener('dblclick', () => engine.setEqBand(idx, 0));
    fader.addEventListener('keydown', (e) => {
      const cur = (lastSnap.eq && lastSnap.eq[idx]) || 0;
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        e.preventDefault();
        engine.setEqBand(idx, cur + 1);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault();
        engine.setEqBand(idx, cur - 1);
      } else if (e.key === '0' || e.key === 'Home') {
        e.preventDefault();
        engine.setEqBand(idx, 0);
      }
    });
  });

  eqFlatBtn.addEventListener('click', () => {
    for (let i = 0; i < eqBands.length; i++) {
      engine.setEqBand(i, 0);
    }
  });

  // Filter Cutoff Slider
  cutoffInput.addEventListener('input', () => {
    engine.setFilterCutoff(Number(cutoffInput.value) / 100);
  });

  // Output Route Pill Toggles
  routeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-route-id');
      if (id) engine.setOutputRoute(id);
    });
  });

  // Subscribe to shared MusicEngine
  const unsubscribe = engine.subscribe(updateFromEngine);
  applyRendition(activeRendition);

  return {
    setRendition(r) {
      applyRendition(r);
    },
    setMode(m) {
      if (m === 'dark' || m === 'light') {
        activeMode = m;
        container.dataset.mode = m;
      }
    },
    setSimulatedState(st) {
      if (['rest', 'focus', 'active', 'alert'].includes(st)) {
        activeSim = st;
        container.dataset.sim = st;
      }
    },
    destroy() {
      isDestroyed = true;
      unsubscribe();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      container.innerHTML = '';
    },
  };
}
