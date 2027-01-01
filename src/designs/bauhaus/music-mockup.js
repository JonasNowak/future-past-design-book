import { formatTime } from '../../data/tracks.js';

/**
 * Bauhaus & Swiss International Music Player Mockup
 * Implements all 3 synchronized renditions:
 *   1 = Dessau Poster Deck (Now Playing + Generative Kandinsky SVG)
 *   2 = Workshop Index (Searchable Library & Queue Table)
 *   3 = Constructivist Analyzer (15-bar Primary Canvas Spectrum + 5-Band EQ + Cutoff + Routes)
 */

// Track-seeded deterministic Kandinsky poster geometry presets (viewBox 400x260)
const TRACK_COMPOSITIONS = [
  { cx: 242, cy: 108, r: 84, sqX: 92, sqY: 36, sqS: 92, triBaseX: 186, triPeakX: 294, triPeakY: 78, slabX: 332, slabY: -6, rulePts: '20,218 98,218 98,156', dotX: 98, dotY: 152 },
  { cx: 146, cy: 124, r: 80, sqX: 224, sqY: 42, sqS: 88, triBaseX: 170, triPeakX: 268, triPeakY: 88, slabX: 0, slabY: 0, rulePts: '380,216 300,216 300,152', dotX: 300, dotY: 148 },
  { cx: 274, cy: 132, r: 78, sqX: 68, sqY: 54, sqS: 100, triBaseX: 144, triPeakX: 246, triPeakY: 66, slabX: 336, slabY: 0, rulePts: '24,36 144,36 144,74', dotX: 144, dotY: 78 },
  { cx: 204, cy: 112, r: 88, sqX: 256, sqY: 28, sqS: 82, triBaseX: 44, triPeakX: 148, triPeakY: 72, slabX: 336, slabY: 188, rulePts: '36,226 248,226 248,184', dotX: 248, dotY: 180 },
  { cx: 122, cy: 102, r: 76, sqX: 172, sqY: 48, sqS: 94, triBaseX: 206, triPeakX: 310, triPeakY: 76, slabX: 0, slabY: 196, rulePts: '28,196 154,196 154,158', dotX: 154, dotY: 154 },
  { cx: 258, cy: 96, r: 86, sqX: 108, sqY: 64, sqS: 90, triBaseX: 174, triPeakX: 284, triPeakY: 86, slabX: 340, slabY: -8, rulePts: '24,228 118,228 118,176', dotX: 118, dotY: 172 },
];

function createTriadMarkSvg() {
  return `
    <svg width="34" height="12" viewBox="0 0 34 12" aria-hidden="true" style="display:block;flex:none;">
      <rect x="0" y="1" width="10" height="10" fill="var(--bh-red)" stroke="var(--bh-ink)" stroke-width="1.2"/>
      <polygon points="17,1 22.5,11 11.5,11" fill="var(--bh-yellow)" stroke="var(--bh-ink)" stroke-width="1.2"/>
      <circle cx="29" cy="6" r="5" fill="var(--bh-blue)" stroke="var(--bh-ink)" stroke-width="1.2"/>
    </svg>
  `;
}

function routeGlyphSvg(idx) {
  if (idx === 0) {
    return `<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="1" width="10" height="10" fill="currentColor"/></svg>`;
  }
  if (idx === 1) {
    return `<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><polygon points="6,1 11.5,11 0.5,11" fill="currentColor"/></svg>`;
  }
  return `<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="currentColor"/></svg>`;
}

function formatCutoffHz(norm) {
  const hz = Math.round(220 + Math.pow(norm, 2) * 5800);
  return hz >= 1000 ? `${(hz / 1000).toFixed(1)} kHz` : `${hz} Hz`;
}

export function mountMusicMockup(container, engine, options = {}) {
  if (!container || !engine) {
    return {
      setRendition() {},
      setMode() {},
      setSimulatedState() {},
      destroy() {},
    };
  }

  const uid = `bh-${Math.random().toString(36).slice(2, 8)}`;
  const initSnap = engine.getState();

  const showRenditionTabs = options.showRenditionTabs !== false;
  let activeRendition = [1, 2, 3].includes(options.rendition)
    ? options.rendition
    : initSnap.rendition || 1;
  let currentMode = options.mode || container.dataset.mode || initSnap.themeMode || 'light';
  let currentSim = container.dataset.sim || initSnap.simulatedState || 'rest';

  // Track last-seen engine values so global broadcasts & local controller methods both work smoothly
  let lastEngineRendition = initSnap.rendition;
  let lastEngineMode = initSnap.themeMode;
  let lastEngineSim = initSnap.simulatedState;

  container.dataset.lang = 'bauhaus';
  container.dataset.mode = currentMode;
  container.dataset.sim = currentSim;
  container.innerHTML = '';

  const deck = document.createElement('div');
  deck.className = `bh-deck bh-tex-paper${options.compact ? ' is-compact' : ''}`;

  // -------------------------------------------------------------------------
  // MASTHEAD
  // -------------------------------------------------------------------------
  const masthead = document.createElement('header');
  masthead.className = 'bh-masthead';
  masthead.innerHTML = `
    <div class="bh-brand">
      ${createTriadMarkSvg()}
      <span class="bh-brand-word">KLANGHAUS · 26</span>
    </div>
    <div class="bh-masthead-right">
      ${
        showRenditionTabs
          ? `<div class="bh-deck-tabs" role="tablist" aria-label="Bauhaus deck renditions">
               <button type="button" class="bh-deck-tab" role="tab" data-r="1" aria-selected="true">I·DECK</button>
               <button type="button" class="bh-deck-tab" role="tab" data-r="2" aria-selected="false">II·INDEX</button>
               <button type="button" class="bh-deck-tab" role="tab" data-r="3" aria-selected="false">III·SIGNAL</button>
             </div>`
          : ''
      }
      <button type="button" class="bh-synth-btn" data-action="synth" aria-pressed="false" title="Toggle Web Audio tone synthesis">
        <span class="bh-synth-dot" style="display:inline-block;width:7px;height:7px;background:currentColor;"></span>
        <span class="bh-synth-lbl">TONE</span>
      </button>
    </div>
  `;

  // Simulated Alert Strip (shown via CSS when [data-sim="alert"])
  const simAlert = document.createElement('div');
  simAlert.className = 'bh-sim-alert';
  simAlert.setAttribute('role', 'alert');
  simAlert.innerHTML = `
    <span>■ OUTPUT STAGE OVERLOAD · +0.8 dB PEAK</span>
    <span class="bh-sim-alert-tag">▲ CHECK GAIN</span>
  `;

  // -------------------------------------------------------------------------
  // RENDITION 1: DESSAU POSTER DECK
  // -------------------------------------------------------------------------
  const r1 = document.createElement('section');
  r1.className = 'bh-panel bh-r1';
  r1.dataset.panel = '1';
  r1.innerHTML = `
    <div class="bh-r1-art-col">
      <div class="bh-r1-art-meta">
        <span data-el="r1-art-no">NO. 01 · DESSAU ARCHIVE</span>
        <span data-el="r1-art-bpm">118 BPM · A MIN</span>
      </div>
      <div class="bh-r1-svg-wrap">
        <svg class="bh-r1-svg" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <clipPath id="${uid}-tri">
              <polygon data-svg="tri-clip" points="186,260 294,78 402,260"/>
            </clipPath>
          </defs>
          <!-- 8px-proportioned drafting guide lines -->
          <g class="bh-svg-grid" opacity="0.55">
            <line x1="80" y1="0" x2="80" y2="260"/>
            <line x1="160" y1="0" x2="160" y2="260"/>
            <line x1="240" y1="0" x2="240" y2="260"/>
            <line x1="320" y1="0" x2="320" y2="260"/>
            <line x1="0" y1="65" x2="400" y2="65"/>
            <line x1="0" y1="130" x2="400" y2="130"/>
            <line x1="0" y1="195" x2="400" y2="195"/>
          </g>
          <!-- Kandinsky Triad + Ink Counterweight + Circuit Rule -->
          <circle data-svg="blue" class="bh-svg-blue" cx="242" cy="108" r="84"/>
          <rect data-svg="red" class="bh-svg-red" x="92" y="36" width="92" height="92"/>
          <g data-svg="tri-group">
            <polygon data-svg="yellow" class="bh-svg-yellow" points="186,260 294,78 402,260"/>
            <g class="bh-svg-cut" clip-path="url(#${uid}-tri)">
              <rect x="0" y="182" width="420" height="4"/>
              <rect x="0" y="194" width="420" height="4"/>
              <rect x="0" y="206" width="420" height="4"/>
              <rect x="0" y="218" width="420" height="4"/>
              <rect x="0" y="230" width="420" height="4"/>
              <rect x="0" y="242" width="420" height="4"/>
              <rect x="0" y="254" width="420" height="4"/>
            </g>
          </g>
          <rect data-svg="slab" class="bh-svg-ink" x="332" y="-6" width="68" height="68"/>
          <polyline data-svg="rule" class="bh-svg-rule" points="20,218 98,218 98,156"/>
          <circle data-svg="dot" class="bh-svg-ink" cx="98" cy="152" r="7"/>
        </svg>
      </div>
      <div class="bh-r1-triad-foot" aria-hidden="true"><span></span><span></span><span></span></div>
    </div>

    <div class="bh-r1-ctrl-col">
      <div class="bh-track-head">
        <div class="bh-track-cat">
          <span data-el="r1-index">WORK 01 / 06</span>
          <span data-el="r1-format">FLAC 24/48</span>
        </div>
        <h2 class="bh-track-title" data-el="r1-title">Dessau Sine Study IV</h2>
        <p class="bh-track-sub" data-el="r1-artist">Klangwerk 26 · Atelier Geometrie</p>
      </div>

      <div class="bh-scrub-block">
        <div class="bh-time-row">
          <span class="bh-time-big" data-el="r1-elapsed">01:04</span>
          <span class="bh-time-total" data-el="r1-duration">04:18</span>
        </div>
        <div class="bh-bar-control">
          <div class="bh-bar-fill" data-el="r1-prog-fill"></div>
          <div class="bh-bar-ticks" aria-hidden="true"></div>
          <input type="range" class="bh-bar-input" data-el="r1-scrub" min="0" max="1000" value="0" aria-label="Playback position"/>
        </div>
      </div>

      <div class="bh-transport">
        <button type="button" class="bh-tbtn" data-action="prev" aria-label="Previous track">◀◀</button>
        <button type="button" class="bh-tbtn bh-tbtn-play" data-action="play" aria-label="Play or pause">
          <span data-el="r1-play-glyph">■</span>
          <span data-el="r1-play-lbl">PAUSE</span>
        </button>
        <button type="button" class="bh-tbtn" data-action="next" aria-label="Next track">▶▶</button>
        <button type="button" class="bh-tbtn bh-tbtn-mode" data-action="shuffle" aria-pressed="false" title="Toggle shuffle">SHF</button>
        <button type="button" class="bh-tbtn bh-tbtn-mode" data-action="repeat" aria-pressed="true" title="Cycle repeat mode">ALL</button>
      </div>

      <div class="bh-vol-row">
        <span class="bh-vol-label">VOL</span>
        <div class="bh-bar-control bh-vol-bar">
          <div class="bh-bar-fill bh-bar-fill--blue" data-el="r1-vol-fill"></div>
          <div class="bh-bar-ticks" aria-hidden="true"></div>
          <input type="range" class="bh-bar-input" data-el="r1-vol" min="0" max="100" value="78" aria-label="Master volume"/>
        </div>
        <span class="bh-vol-val" data-el="r1-vol-val">78%</span>
      </div>
    </div>
  `;

  // -------------------------------------------------------------------------
  // RENDITION 2: WORKSHOP INDEX (LIBRARY & QUEUE)
  // -------------------------------------------------------------------------
  const r2 = document.createElement('section');
  r2.className = 'bh-panel bh-r2';
  r2.dataset.panel = '2';
  r2.innerHTML = `
    <div class="bh-r2-bar">
      <div class="bh-search-wrap">
        <span class="bh-search-mark" aria-hidden="true"></span>
        <input type="search" class="bh-search-input" data-el="r2-search" placeholder="FILTER WORKS, ARTISTS, TAGS..." aria-label="Filter library tracks"/>
        <button type="button" class="bh-search-clear" data-action="clear-search" hidden aria-label="Clear search">CLR</button>
      </div>
      <span class="bh-r2-count" data-el="r2-count">06 / 06</span>
    </div>

    <div class="bh-table-head" aria-hidden="true">
      <span>NO.</span>
      <span>WORK / ARTIST</span>
      <span class="bh-col-key" style="text-align:right;">KEY</span>
      <span style="text-align:right;">BPM</span>
      <span style="text-align:right;">DUR</span>
    </div>

    <div class="bh-track-list" data-el="r2-list" role="list"></div>

    <div class="bh-r2-foot">
      <span data-el="r2-next">NEXT: 02 · TAPE LOOP 07</span>
      <span data-el="r2-mode">RPT: ALL · SHF: OFF</span>
    </div>
  `;

  // -------------------------------------------------------------------------
  // RENDITION 3: CONSTRUCTIVIST ANALYZER & EQ CONSOLE
  // -------------------------------------------------------------------------
  const r3 = document.createElement('section');
  r3.className = 'bh-panel bh-r3';
  r3.dataset.panel = '3';
  r3.innerHTML = `
    <div class="bh-spec-frame">
      <div class="bh-spec-head">
        <span data-el="r3-stream">FLAC 24/48 · 1411 KBPS</span>
        <span data-el="r3-peak">PEAK -4.2 dB</span>
      </div>
      <div class="bh-canvas-wrap">
        <canvas class="bh-canvas" data-el="r3-canvas" aria-label="Constructivist 15-band spectrum analyzer"></canvas>
      </div>
    </div>

    <div class="bh-eq-grid" data-el="r3-eq-grid"></div>

    <div class="bh-r3-lower">
      <div class="bh-cutoff-box">
        <div class="bh-cutoff-head">
          <span>▲ LPF CUTOFF</span>
          <span data-el="r3-cutoff-hz">3.6 kHz</span>
        </div>
        <div class="bh-bar-control">
          <div class="bh-bar-fill bh-bar-fill--yellow" data-el="r3-cutoff-fill"></div>
          <div class="bh-bar-ticks" aria-hidden="true"></div>
          <input type="range" class="bh-bar-input" data-el="r3-cutoff" min="5" max="100" value="76" aria-label="Low-pass filter cutoff"/>
        </div>
      </div>

      <div class="bh-routes" data-el="r3-routes" role="group" aria-label="Output routes"></div>
    </div>
  `;

  deck.append(masthead, simAlert, r1, r2, r3);
  container.appendChild(deck);

  // Build persistent 5-band EQ slider columns once
  const eqGrid = r3.querySelector('[data-el="r3-eq-grid"]');
  const eqControls = initSnap.eqBands.map((band, idx) => {
    const col = document.createElement('div');
    col.className = 'bh-eq-col';
    const fillTone = idx < 2 ? '' : idx < 3 ? ' bh-eq-fill--yellow' : ' bh-eq-fill--blue';
    col.innerHTML = `
      <span class="bh-eq-short">${band.short}</span>
      <span class="bh-eq-db" data-eq-db="${idx}">0.0</span>
      <div class="bh-eq-fader">
        <div class="bh-eq-zero" aria-hidden="true"></div>
        <div class="bh-eq-fill${fillTone}" data-eq-fill="${idx}"></div>
        <div class="bh-eq-thumb" data-eq-thumb="${idx}"></div>
        <input type="range" class="bh-eq-input" data-eq-in="${idx}" min="-12" max="12" step="0.5" value="0" aria-label="${band.label} equalizer gain"/>
      </div>
      <span class="bh-eq-hz">${band.label}</span>
    `;
    const inputEl = col.querySelector(`[data-eq-in="${idx}"]`);
    inputEl.addEventListener('input', () => {
      engine.setEqBand(idx, Number(inputEl.value));
    });
    eqGrid.appendChild(col);
    return {
      input: inputEl,
      db: col.querySelector(`[data-eq-db="${idx}"]`),
      fill: col.querySelector(`[data-eq-fill="${idx}"]`),
      thumb: col.querySelector(`[data-eq-thumb="${idx}"]`),
    };
  });

  // Build persistent Route Selector blocks once
  const routesBox = r3.querySelector('[data-el="r3-routes"]');
  const routeButtons = initSnap.outputRoutes.map((route, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bh-route-btn';
    btn.dataset.routeId = route.id;
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = `
      ${routeGlyphSvg(idx)}
      <span>${route.short}</span>
    `;
    btn.addEventListener('click', () => engine.setOutputRoute(route.id));
    routesBox.appendChild(btn);
    return btn;
  });

  // Cache DOM references for fast in-place updates
  const dom = {
    tabs: Array.from(masthead.querySelectorAll('.bh-deck-tab')),
    synthBtn: masthead.querySelector('[data-action="synth"]'),
    synthDot: masthead.querySelector('.bh-synth-dot'),
    panels: [r1, r2, r3],

    // R1
    r1ArtNo: r1.querySelector('[data-el="r1-art-no"]'),
    r1ArtBpm: r1.querySelector('[data-el="r1-art-bpm"]'),
    r1Index: r1.querySelector('[data-el="r1-index"]'),
    r1Format: r1.querySelector('[data-el="r1-format"]'),
    r1Title: r1.querySelector('[data-el="r1-title"]'),
    r1Artist: r1.querySelector('[data-el="r1-artist"]'),
    r1Elapsed: r1.querySelector('[data-el="r1-elapsed"]'),
    r1Duration: r1.querySelector('[data-el="r1-duration"]'),
    r1ProgFill: r1.querySelector('[data-el="r1-prog-fill"]'),
    r1Scrub: r1.querySelector('[data-el="r1-scrub"]'),
    r1PlayBtn: r1.querySelector('[data-action="play"]'),
    r1PlayGlyph: r1.querySelector('[data-el="r1-play-glyph"]'),
    r1PlayLbl: r1.querySelector('[data-el="r1-play-lbl"]'),
    r1ShfBtn: r1.querySelector('[data-action="shuffle"]'),
    r1RptBtn: r1.querySelector('[data-action="repeat"]'),
    r1VolFill: r1.querySelector('[data-el="r1-vol-fill"]'),
    r1Vol: r1.querySelector('[data-el="r1-vol"]'),
    r1VolVal: r1.querySelector('[data-el="r1-vol-val"]'),

    // R1 SVG shapes
    svgBlue: r1.querySelector('[data-svg="blue"]'),
    svgRed: r1.querySelector('[data-svg="red"]'),
    svgYellow: r1.querySelector('[data-svg="yellow"]'),
    svgTriClip: r1.querySelector('[data-svg="tri-clip"]'),
    svgTriGroup: r1.querySelector('[data-svg="tri-group"]'),
    svgSlab: r1.querySelector('[data-svg="slab"]'),
    svgRule: r1.querySelector('[data-svg="rule"]'),
    svgDot: r1.querySelector('[data-svg="dot"]'),

    // R2
    r2Search: r2.querySelector('[data-el="r2-search"]'),
    r2Clear: r2.querySelector('[data-action="clear-search"]'),
    r2Count: r2.querySelector('[data-el="r2-count"]'),
    r2List: r2.querySelector('[data-el="r2-list"]'),
    r2Next: r2.querySelector('[data-el="r2-next"]'),
    r2Mode: r2.querySelector('[data-el="r2-mode"]'),

    // R3
    r3Stream: r3.querySelector('[data-el="r3-stream"]'),
    r3Peak: r3.querySelector('[data-el="r3-peak"]'),
    r3Canvas: r3.querySelector('[data-el="r3-canvas"]'),
    r3CutoffHz: r3.querySelector('[data-el="r3-cutoff-hz"]'),
    r3CutoffFill: r3.querySelector('[data-el="r3-cutoff-fill"]'),
    r3Cutoff: r3.querySelector('[data-el="r3-cutoff"]'),
  };

  // Wire static interactive events
  dom.tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      applyRendition(Number(tab.dataset.r));
    });
  });

  dom.synthBtn.addEventListener('click', () => engine.toggleAudioSynth());
  r1.querySelector('[data-action="prev"]').addEventListener('click', () => engine.prev());
  dom.r1PlayBtn.addEventListener('click', () => engine.togglePlay());
  r1.querySelector('[data-action="next"]').addEventListener('click', () => engine.next());
  dom.r1ShfBtn.addEventListener('click', () => engine.toggleShuffle());
  dom.r1RptBtn.addEventListener('click', () => engine.cycleRepeat());

  dom.r1Scrub.addEventListener('input', () => {
    engine.seekRatio(Number(dom.r1Scrub.value) / 1000);
  });

  dom.r1Vol.addEventListener('input', () => {
    engine.setVolume(Number(dom.r1Vol.value) / 100);
  });

  dom.r2Search.addEventListener('input', () => {
    engine.setSearch(dom.r2Search.value);
  });

  dom.r2Clear.addEventListener('click', () => {
    engine.setSearch('');
    dom.r2Search.focus();
  });

  dom.r3Cutoff.addEventListener('input', () => {
    engine.setFilterCutoff(Number(dom.r3Cutoff.value) / 100);
  });

  // Track cached state for animation loop & diffing
  let latestState = initSnap;
  let lastTrackIndex = -1;
  let lastRowSig = '';
  let paletteCache = null;

  function readPalette() {
    const cs = getComputedStyle(deck);
    paletteCache = {
      surface: cs.getPropertyValue('--bh-surface').trim() || '#EBE3D3',
      sunk: cs.getPropertyValue('--bh-surface-sunk').trim() || '#DDD3BF',
      ink: cs.getPropertyValue('--bh-ink').trim() || '#141210',
      line: cs.getPropertyValue('--bh-line').trim() || '#C4B9A3',
      red: cs.getPropertyValue('--bh-red').trim() || '#B8231A',
      yellow: cs.getPropertyValue('--bh-yellow').trim() || '#E3A51A',
      blue: cs.getPropertyValue('--bh-blue').trim() || '#1F4A9E',
    };
    return paletteCache;
  }

  function applyTrackComposition(trackIdx) {
    const comp = TRACK_COMPOSITIONS[trackIdx % TRACK_COMPOSITIONS.length];
    dom.svgBlue.setAttribute('cx', String(comp.cx));
    dom.svgBlue.setAttribute('cy', String(comp.cy));
    dom.svgBlue.setAttribute('r', String(comp.r));

    dom.svgRed.setAttribute('x', String(comp.sqX));
    dom.svgRed.setAttribute('y', String(comp.sqY));
    dom.svgRed.setAttribute('width', String(comp.sqS));
    dom.svgRed.setAttribute('height', String(comp.sqS));

    const triPts = `${comp.triBaseX},260 ${comp.triPeakX},${comp.triPeakY} ${comp.triBaseX + 216},260`;
    dom.svgYellow.setAttribute('points', triPts);
    dom.svgTriClip.setAttribute('points', triPts);

    dom.svgSlab.setAttribute('x', String(comp.slabX));
    dom.svgSlab.setAttribute('y', String(comp.slabY));
    dom.svgRule.setAttribute('points', comp.rulePts);
    dom.svgDot.setAttribute('cx', String(comp.dotX));
    dom.svgDot.setAttribute('cy', String(comp.dotY));
  }

  function applyRendition(r) {
    const num = Number(r);
    if (num !== 1 && num !== 2 && num !== 3) return;
    activeRendition = num;
    dom.panels.forEach((p) => {
      p.classList.toggle('is-active', Number(p.dataset.panel) === activeRendition);
    });
    dom.tabs.forEach((t) => {
      t.setAttribute('aria-selected', String(Number(t.dataset.r) === activeRendition));
    });
    if (activeRendition === 3) {
      readPalette();
      drawSpectrumFrame();
    }
  }

  function updateTrackTable(state) {
    const sig = `${state.currentIndex}|${state.isPlaying}|${state.filteredTracks.map((t) => t.id).join(',')}`;
    if (sig === lastRowSig) return;
    lastRowSig = sig;

    dom.r2List.innerHTML = '';
    if (!state.filteredTracks.length) {
      const empty = document.createElement('div');
      empty.className = 'bh-r2-empty';
      empty.textContent = '■ NO MATCHING WORKS IN ARCHIVE';
      dom.r2List.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    for (const item of state.filteredTracks) {
      const origIndex = state.tracks.findIndex((t) => t.id === item.id);
      const isCurrent = origIndex === state.currentIndex;

      const row = document.createElement('button');
      row.type = 'button';
      row.className = `bh-track-row${isCurrent ? ' is-active' : ''}`;
      row.setAttribute('role', 'listitem');
      row.setAttribute('aria-current', isCurrent ? 'true' : 'false');
      row.innerHTML = `
        <span class="bh-row-num">
          ${isCurrent ? '<span class="bh-row-sq" aria-hidden="true"></span>' : ''}
          <span>${item.number}</span>
        </span>
        <span class="bh-row-main">
          <div class="bh-row-title">${item.title}</div>
          <div class="bh-row-artist">${item.artist} · ${item.album}</div>
        </span>
        <span class="bh-row-mono bh-col-key">${item.key}</span>
        <span class="bh-row-mono">${item.bpm}</span>
        <span class="bh-row-mono">${formatTime(item.durationSec)}</span>
      `;
      row.addEventListener('click', () => {
        if (origIndex >= 0) engine.selectTrack(origIndex);
      });
      frag.appendChild(row);
    }
    dom.r2List.appendChild(frag);
  }

  function renderState(state) {
    latestState = state;

    // Sync global broadcasts when they change
    if (state.rendition !== lastEngineRendition) {
      lastEngineRendition = state.rendition;
      applyRendition(state.rendition);
    }
    if (state.themeMode !== lastEngineMode) {
      lastEngineMode = state.themeMode;
      currentMode = state.themeMode;
      container.dataset.mode = currentMode;
      readPalette();
    }
    if (state.simulatedState !== lastEngineSim) {
      lastEngineSim = state.simulatedState;
      currentSim = state.simulatedState;
      container.dataset.sim = currentSim;
    }

    const track = state.track;
    if (!track) return;

    // Masthead audio synth indicator
    dom.synthBtn.setAttribute('aria-pressed', String(state.audioEnabled));
    dom.synthDot.style.borderRadius = state.audioEnabled ? '50%' : '0px';

    // Update R1 track composition when track changes
    if (state.currentIndex !== lastTrackIndex) {
      lastTrackIndex = state.currentIndex;
      applyTrackComposition(state.currentIndex);
    }

    // R1 text & meters (in-place updates)
    dom.r1ArtNo.textContent = `NO. ${track.number} · DESSAU ARCHIVE`;
    dom.r1ArtBpm.textContent = `${track.bpm} BPM · ${track.key.toUpperCase()}`;
    dom.r1Index.textContent = `WORK ${track.number} / ${String(state.tracks.length).padStart(2, '0')}`;
    dom.r1Format.textContent = track.format;
    dom.r1Title.textContent = track.title;
    dom.r1Artist.textContent = `${track.artist} · ${track.album}`;

    dom.r1Elapsed.textContent = formatTime(state.elapsedSec);
    dom.r1Duration.textContent = formatTime(track.durationSec);

    const pct = Math.round(state.progress * 1000) / 10;
    dom.r1ProgFill.style.width = `${pct}%`;
    if (document.activeElement !== dom.r1Scrub) {
      dom.r1Scrub.value = String(Math.round(state.progress * 1000));
    }

    dom.r1PlayGlyph.textContent = state.isPlaying ? '■' : '▶';
    dom.r1PlayLbl.textContent = state.isPlaying ? 'PAUSE' : 'PLAY';
    dom.r1ShfBtn.setAttribute('aria-pressed', String(state.shuffle));
    dom.r1RptBtn.textContent = state.repeat.toUpperCase();
    dom.r1RptBtn.setAttribute('aria-pressed', String(state.repeat !== 'off'));

    const volPct = Math.round(state.volume * 100);
    dom.r1VolFill.style.width = `${volPct}%`;
    dom.r1VolVal.textContent = `${volPct}%`;
    if (document.activeElement !== dom.r1Vol) {
      dom.r1Vol.value = String(volPct);
    }

    // R2 search & table (keep search input focus intact!)
    if (document.activeElement !== dom.r2Search && dom.r2Search.value !== state.searchQuery) {
      dom.r2Search.value = state.searchQuery;
    }
    dom.r2Clear.hidden = !state.searchQuery;
    dom.r2Count.textContent = `${String(state.filteredTracks.length).padStart(2, '0')} / ${String(state.tracks.length).padStart(2, '0')}`;
    updateTrackTable(state);

    const nextTrack = state.tracks[(state.currentIndex + 1) % state.tracks.length];
    dom.r2Next.textContent = `NEXT: ${nextTrack.number} · ${nextTrack.title}`;
    dom.r2Mode.textContent = `RPT: ${state.repeat.toUpperCase()} · SHF: ${state.shuffle ? 'ON' : 'OFF'}`;

    // R3 EQ sliders, cutoff, routes (in-place updates)
    dom.r3Stream.textContent = `${track.format} · ${track.bitrate.toUpperCase()}`;

    state.eq.forEach((db, idx) => {
      const ctrl = eqControls[idx];
      if (!ctrl) return;
      ctrl.db.textContent = `${db > 0 ? '+' : ''}${db.toFixed(1)}`;
      if (document.activeElement !== ctrl.input) {
        ctrl.input.value = String(db);
      }
      // Map [-12, +12] to visual fill from 50% centerline
      const norm = (db + 12) / 24; // 0..1 (1 = top, 0 = bottom)
      const topPct = (1 - norm) * 100;
      ctrl.thumb.style.top = `${topPct}%`;
      if (db >= 0) {
        ctrl.fill.style.top = `${topPct}%`;
        ctrl.fill.style.height = `${50 - topPct}%`;
      } else {
        ctrl.fill.style.top = '50%';
        ctrl.fill.style.height = `${topPct - 50}%`;
      }
    });

    const cutPct = Math.round(state.filterCutoff * 100);
    dom.r3CutoffHz.textContent = formatCutoffHz(state.filterCutoff);
    dom.r3CutoffFill.style.width = `${cutPct}%`;
    if (document.activeElement !== dom.r3Cutoff) {
      dom.r3Cutoff.value = String(cutPct);
    }

    routeButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.routeId === state.outputRoute));
    });
  }

  // -------------------------------------------------------------------------
  // ANIMATION LOOP (Rendition 1 Kandinsky Phase + Rendition 3 Canvas Spectrum)
  // -------------------------------------------------------------------------
  const ctx = dom.r3Canvas.getContext('2d');
  let rafId = 0;
  let destroyed = false;

  function drawSpectrumFrame() {
    if (!ctx || destroyed) return;
    const canvas = dom.r3Canvas;
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(120, Math.floor(rect.width || 320));
    const cssH = Math.max(80, Math.floor(rect.height || 112));
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
    }

    const pal = paletteCache || readPalette();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Sunk architectural well
    ctx.fillStyle = pal.sunk;
    ctx.fillRect(0, 0, cssW, cssH);

    // Subtle 8px/16px Constructivist drafting grid
    ctx.strokeStyle = pal.line;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.45;
    for (let y = 16; y < cssH; y += 16) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(cssW, y + 0.5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const bins = 15;
    const frame = engine.getSpectrumFrame(bins);
    const padX = 8;
    const padY = 8;
    const gap = 4;
    const plotW = cssW - padX * 2;
    const plotH = cssH - padY * 2;
    const barW = Math.max(4, Math.floor((plotW - gap * (bins - 1)) / bins));
    const totalBarsW = barW * bins + gap * (bins - 1);
    const startX = Math.floor((cssW - totalBarsW) / 2);

    let maxVal = 0;
    const brickH = 5;
    const brickGap = 2;
    const brickPitch = brickH + brickGap;

    for (let i = 0; i < bins; i++) {
      const v = frame[i] || 0;
      if (v > maxVal) maxVal = v;

      // Kandinsky primary sequence: Red (0..4), Yellow (5..9), Blue (10..14)
      const color = i < 5 ? pal.red : i < 10 ? pal.yellow : pal.blue;
      const x = startX + i * (barW + gap);
      const barH = Math.max(4, Math.round(v * plotH));
      const bricks = Math.max(1, Math.floor(barH / brickPitch));

      ctx.fillStyle = color;
      for (let b = 0; b < bricks; b++) {
        const y = cssH - padY - (b + 1) * brickPitch + brickGap;
        if (y < padY) break;
        ctx.fillRect(x, y, barW, brickH);
      }

      // Crisp 2px ink cap bar at top of column
      const capY = Math.max(padY, cssH - padY - bricks * brickPitch - 2);
      ctx.fillStyle = pal.ink;
      ctx.fillRect(x, capY, barW, 2);
    }

    // Filter cutoff vertical marker line + yellow triangle indicator
    const cutoffX = Math.round(startX + latestState.filterCutoff * totalBarsW);
    ctx.fillStyle = pal.ink;
    ctx.fillRect(cutoffX, 0, 2, cssH);
    ctx.fillStyle = pal.yellow;
    ctx.beginPath();
    ctx.moveTo(cutoffX + 1, 2);
    ctx.lineTo(cutoffX - 5, 11);
    ctx.lineTo(cutoffX + 7, 11);
    ctx.closePath();
    ctx.fill();

    // Update tabular peak dB label smoothly
    const dbPeak = maxVal > 0.01 ? (20 * Math.log10(maxVal)).toFixed(1) : '-48.0';
    dom.r3Peak.textContent = `PEAK ${dbPeak} dB`;
  }

  function animateKandinskyPoster(nowMs) {
    if (!latestState || !latestState.track) return;
    const progress = latestState.progress || 0;
    const bpm = latestState.track.bpm || 118;
    const beatRad = (nowMs / 1000) * (bpm / 60) * Math.PI * 2;
    const playingAmt = latestState.isPlaying ? 1 : 0;

    // Subtle, poised architectural phase shifts locked to progress & tempo
    const blueShiftX = (progress - 0.5) * 18 + Math.sin(beatRad * 0.5) * 2.5 * playingAmt;
    const blueShiftY = Math.cos(beatRad * 0.25) * 2.0 * playingAmt;
    const redShiftX = Math.sin(beatRad) * 3.0 * playingAmt;
    const redShiftY = (0.5 - progress) * 10;
    const triShiftX = (progress - 0.5) * -14;

    dom.svgBlue.setAttribute('transform', `translate(${blueShiftX.toFixed(2)}, ${blueShiftY.toFixed(2)})`);
    dom.svgRed.setAttribute('transform', `translate(${redShiftX.toFixed(2)}, ${redShiftY.toFixed(2)})`);
    dom.svgTriGroup.setAttribute('transform', `translate(${triShiftX.toFixed(2)}, 0)`);
  }

  function loop(nowMs) {
    if (destroyed) return;
    if (typeof document === 'undefined' || !document.hidden) {
      if (activeRendition === 3) {
        drawSpectrumFrame();
      } else if (activeRendition === 1) {
        animateKandinskyPoster(nowMs);
      }
    }
    rafId = window.requestAnimationFrame(loop);
  }

  // Subscribe & start
  const unsubscribe = engine.subscribe(renderState);
  applyRendition(activeRendition);
  readPalette();

  let resizeObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      if (activeRendition === 3) drawSpectrumFrame();
    });
    resizeObserver.observe(deck);
  }

  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    rafId = window.requestAnimationFrame(loop);
  }

  return {
    setRendition(r) {
      applyRendition(r);
    },
    setMode(m) {
      if (m === 'dark' || m === 'light') {
        currentMode = m;
        container.dataset.mode = m;
        readPalette();
        if (activeRendition === 3) drawSpectrumFrame();
      }
    },
    setSimulatedState(st) {
      if (['rest', 'focus', 'active', 'alert'].includes(st)) {
        currentSim = st;
        container.dataset.sim = st;
      }
    },
    destroy() {
      destroyed = true;
      if (rafId && typeof window !== 'undefined') {
        window.cancelAnimationFrame(rafId);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
      container.innerHTML = '';
    },
  };
}
