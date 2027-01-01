import { formatTime } from '../../data/tracks.js';

/**
 * Column 6 — Antigravity IDE Dual-Mode Live Synthesis Workbench & Music Mockup
 *
 * Tabs:
 *   [preview]    -> All 3 Music App Renditions (Studio Deck, IDE Explorer, Telemetry Scope)
 *   [mixer.ui]   -> 5-Ancestor Live Synthesis Mixer updating Column 6 CSS tokens in real time
 *   [tokens.css] -> Live editable Antigravity IDE CSS token editor (Apply / Copy / Export JSON)
 *
 * All engine tick updates mutate DOM nodes in-place so sliders, search inputs,
 * and the live CSS editor NEVER lose focus or cursor position.
 */

const FONT_STACKS = {
  'inter-geist': {
    label: 'Inter + Geist Mono',
    ui: '"Inter", "Geist", system-ui, -apple-system, sans-serif',
    mono: '"Geist Mono", "JetBrains Mono", ui-monospace, monospace',
    display: '"Doto", "Geist Mono", monospace',
  },
  'doto-geist': {
    label: 'Doto + Geist',
    ui: '"Geist", "Inter", system-ui, sans-serif',
    mono: '"Geist Mono", ui-monospace, monospace',
    display: '"Doto", "Geist Mono", monospace',
  },
  'jost-dm': {
    label: 'Jost + DM Mono',
    ui: '"Jost", "Inter", system-ui, sans-serif',
    mono: '"DM Mono", "Geist Mono", monospace',
    display: '"Jost", "Space Grotesk", sans-serif',
  },
  'selawik-mono': {
    label: 'Selawik + Mono',
    ui: '"Selawik", "Inter", system-ui, sans-serif',
    mono: '"Geist Mono", "Space Mono", monospace',
    display: '"Selawik", "Inter", sans-serif',
  },
  'jetbrains-pure': {
    label: 'JetBrains Mono Pure',
    ui: '"JetBrains Mono", "Geist Mono", monospace',
    mono: '"JetBrains Mono", ui-monospace, monospace',
    display: '"JetBrains Mono", monospace',
  },
};

const ACCENT_SWATCHES = [
  { hex: '#38BDF8', name: 'Antigravity Cobalt' },
  { hex: '#FF5A00', name: 'TE Signal Orange' },
  { hex: '#D71921', name: 'Nothing Red' },
  { hex: '#005577', name: 'suckless Cyan' },
  { hex: '#1BA1E2', name: 'Metro Cyan' },
  { hex: '#F2B632', name: 'Bauhaus Ochre' },
];

const SYNTH_PRESETS = {
  native: {
    id: 'native',
    label: 'Antigravity Native',
    radius: 2,
    density: 0.45,
    materiality: 0.65,
    accent: null, // uses mode default (#38BDF8 dark / #0284C7 light)
    fontStack: 'inter-geist',
    motionMs: 140,
  },
  'future-past': {
    id: 'future-past',
    label: 'Future-Past (Balanced)',
    radius: 4,
    density: 0.5,
    materiality: 0.85,
    accent: '#38BDF8',
    fontStack: 'doto-geist',
    motionMs: 140,
  },
  'suckless-te': {
    id: 'suckless-te',
    label: 'suckless × TE',
    radius: 0,
    density: 0.15,
    materiality: 0.78,
    accent: '#FF5A00',
    fontStack: 'jetbrains-pure',
    motionMs: 0,
  },
  'bauhaus-nothing': {
    id: 'bauhaus-nothing',
    label: 'Bauhaus × Nothing',
    radius: 12,
    density: 0.65,
    materiality: 0.92,
    accent: '#D71921',
    fontStack: 'doto-geist',
    motionMs: 140,
  },
  'metro-ag': {
    id: 'metro-ag',
    label: 'Metro × Antigravity',
    radius: 0,
    density: 0.85,
    materiality: 0.35,
    accent: '#1BA1E2',
    fontStack: 'selawik-mono',
    motionMs: 280,
  },
};

function getNativeAccent(mode) {
  return mode === 'light' ? '#0284C7' : '#38BDF8';
}

function getContrastInk(hex) {
  if (!hex || typeof hex !== 'string') return '#07131B';
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return '#07131B';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return '#07131B';
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.56 ? '#07131B' : '#FFFFFF';
}

function formatCutoffHz(norm) {
  const hz = Math.round(220 + Math.pow(norm, 2) * 5800);
  return hz >= 1000 ? `${(hz / 1000).toFixed(1)} kHz` : `${hz} Hz`;
}

function densityDescriptor(d) {
  if (d <= 0.25) return 'SUCKLESS';
  if (d <= 0.58) return 'IDE';
  if (d <= 0.8) return 'STUDIO';
  return 'METRO';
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

  const initialSnap = engine.getState();
  let mode = options.mode || initialSnap.themeMode || 'dark';
  let rendition = options.rendition || initialSnap.rendition || 1;
  let simState = initialSnap.simulatedState || 'rest';
  let activeTab = 'preview'; // 'preview' | 'mixer' | 'tokens'
  let lastEngineRendition = initialSnap.rendition;
  let lastFilteredSignature = '';
  let destroyed = false;
  let rafId = 0;

  const showRenditionTabs = options.showRenditionTabs !== false;

  const synth = {
    preset: 'native',
    radius: SYNTH_PRESETS.native.radius,
    density: SYNTH_PRESETS.native.density,
    materiality: SYNTH_PRESETS.native.materiality,
    accent: null,
    fontStack: SYNTH_PRESETS.native.fontStack,
    motionMs: SYNTH_PRESETS.native.motionMs,
    extraVars: {},
  };

  container.setAttribute('data-lang', 'antigravity');
  container.setAttribute('data-mode', mode);
  container.setAttribute('data-sim', simState);
  container.innerHTML = '';

  // =========================================================================
  // BUILD WORKBENCH DOM ONCE (In-place updates preserve focus & drag state)
  // =========================================================================
  const wb = document.createElement('div');
  wb.className = 'ag-wb';

  // --- 1) Top IDE Tab Strip + Quick Presets ---
  const ideBar = document.createElement('div');
  ideBar.className = 'ag-ide-bar';

  const ideTabs = document.createElement('div');
  ideTabs.className = 'ag-ide-tabs';
  ideTabs.setAttribute('role', 'tablist');

  const tabDefs = [
    { id: 'preview', label: 'preview' },
    { id: 'mixer', label: 'mixer.ui' },
    { id: 'tokens', label: 'tokens.css' },
  ];
  const tabBtns = {};
  tabDefs.forEach(({ id, label }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ag-ide-tab';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(id === activeTab));
    btn.innerHTML = `<span class="ag-ide-tab-dot"></span><span>${label}</span>`;
    btn.addEventListener('click', () => setActiveTab(id));
    tabBtns[id] = btn;
    ideTabs.appendChild(btn);
  });

  const idePresets = document.createElement('div');
  idePresets.className = 'ag-ide-presets';

  const quickNativeBtn = document.createElement('button');
  quickNativeBtn.type = 'button';
  quickNativeBtn.className = 'ag-preset-pill';
  quickNativeBtn.textContent = 'Native IDE';
  quickNativeBtn.setAttribute('aria-pressed', 'true');
  quickNativeBtn.addEventListener('click', () => applyPreset('native'));

  const quickSynthBtn = document.createElement('button');
  quickSynthBtn.type = 'button';
  quickSynthBtn.className = 'ag-preset-pill';
  quickSynthBtn.textContent = 'Future-Past';
  quickSynthBtn.setAttribute('aria-pressed', 'false');
  quickSynthBtn.addEventListener('click', () => applyPreset('future-past'));

  idePresets.appendChild(quickNativeBtn);
  idePresets.appendChild(quickSynthBtn);
  ideBar.appendChild(ideTabs);
  ideBar.appendChild(idePresets);
  wb.appendChild(ideBar);

  // --- 2) Rendition Sub-Bar (Visible inside [preview]) ---
  const rendBar = document.createElement('div');
  rendBar.className = 'ag-rend-bar';
  if (!showRenditionTabs) rendBar.classList.add('ag-hidden');

  const rendPills = document.createElement('div');
  rendPills.className = 'ag-rend-pills';
  rendPills.setAttribute('role', 'tablist');

  const rendDefs = [
    { id: 1, label: '01 Deck' },
    { id: 2, label: '02 Queue' },
    { id: 3, label: '03 Signal' },
  ];
  const rendBtns = {};
  rendDefs.forEach(({ id, label }) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ag-rend-btn';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(id === rendition));
    b.textContent = label;
    b.addEventListener('click', () => {
      rendition = id;
      syncVisibility();
    });
    rendBtns[id] = b;
    rendPills.appendChild(b);
  });

  const rendMeta = document.createElement('span');
  rendMeta.className = 'ag-rend-meta';
  rendMeta.textContent = 'TRK 01/06';

  rendBar.appendChild(rendPills);
  rendBar.appendChild(rendMeta);
  wb.appendChild(rendBar);

  // --- 3) Workbench Body Container ---
  const body = document.createElement('div');
  body.className = 'ag-wb-body';
  wb.appendChild(body);

  // =========================================================================
  // PREVIEW: RENDITION 1 — NOW PLAYING (PRECISION STUDIO DECK)
  // =========================================================================
  const paneR1 = document.createElement('div');
  paneR1.className = 'ag-pane';

  const r1Header = document.createElement('div');
  r1Header.className = 'ag-deck-header';

  const r1FmtWrap = document.createElement('span');
  r1FmtWrap.className = 'ag-deck-format';
  const r1Dot = document.createElement('span');
  r1Dot.className = 'ag-dot ag-dot-accent';
  const r1FmtText = document.createElement('span');
  r1FmtWrap.appendChild(r1Dot);
  r1FmtWrap.appendChild(r1FmtText);

  const r1SynthBtn = document.createElement('button');
  r1SynthBtn.type = 'button';
  r1SynthBtn.className = 'ag-preset-pill';
  r1SynthBtn.textContent = 'AUDIO OFF';
  r1SynthBtn.setAttribute('aria-pressed', 'false');
  r1SynthBtn.addEventListener('click', () => engine.toggleAudioSynth());

  r1Header.appendChild(r1FmtWrap);
  r1Header.appendChild(r1SynthBtn);
  paneR1.appendChild(r1Header);

  // Main Deck Card (Latent Materiality Surface)
  const r1Stage = document.createElement('div');
  r1Stage.className = 'ag-deck-stage ag-latent-surface';

  const r1ArtWell = document.createElement('div');
  r1ArtWell.className = 'ag-art-well';
  const ringCircumference = 2 * Math.PI * 22;
  r1ArtWell.innerHTML = `
    <svg class="ag-art-svg" viewBox="0 0 56 56" aria-hidden="true">
      <circle class="ag-art-ring" cx="28" cy="28" r="22"></circle>
      <circle class="ag-art-ring" cx="28" cy="28" r="14" stroke-dasharray="2 3"></circle>
      <circle class="ag-art-arc" cx="28" cy="28" r="22"
        stroke-dasharray="${ringCircumference.toFixed(2)}"
        stroke-dashoffset="${ringCircumference.toFixed(2)}"
        transform="rotate(-90 28 28)"></circle>
      <rect class="ag-art-core" x="26" y="26" width="4" height="4" rx="0.5"></rect>
    </svg>
    <span class="ag-art-glyph">01</span>
  `;
  const r1Arc = r1ArtWell.querySelector('.ag-art-arc');
  const r1ArtGlyph = r1ArtWell.querySelector('.ag-art-glyph');

  const r1Meta = document.createElement('div');
  r1Meta.className = 'ag-track-meta';
  const r1Kicker = document.createElement('div');
  r1Kicker.className = 'ag-track-kicker';
  const r1Title = document.createElement('h4');
  r1Title.className = 'ag-track-title';
  const r1Artist = document.createElement('div');
  r1Artist.className = 'ag-track-artist';
  const r1Telemetry = document.createElement('div');
  r1Telemetry.className = 'ag-telemetry-strip';

  r1Meta.appendChild(r1Kicker);
  r1Meta.appendChild(r1Title);
  r1Meta.appendChild(r1Artist);
  r1Meta.appendChild(r1Telemetry);

  r1Stage.appendChild(r1ArtWell);
  r1Stage.appendChild(r1Meta);
  paneR1.appendChild(r1Stage);

  // Scrubbable Hairline Timeline
  const r1ScrubBlock = document.createElement('div');
  r1ScrubBlock.className = 'ag-scrub-block';

  const r1ScrubBar = document.createElement('div');
  r1ScrubBar.className = 'ag-scrub-bar';
  r1ScrubBar.setAttribute('role', 'slider');
  r1ScrubBar.setAttribute('aria-label', 'Seek playback position');
  r1ScrubBar.setAttribute('tabindex', '0');

  const r1ScrubRail = document.createElement('div');
  r1ScrubRail.className = 'ag-scrub-rail';
  const r1ScrubFill = document.createElement('div');
  r1ScrubFill.className = 'ag-scrub-fill';
  r1ScrubRail.appendChild(r1ScrubFill);

  const r1ScrubHead = document.createElement('div');
  r1ScrubHead.className = 'ag-scrub-head';
  r1ScrubBar.appendChild(r1ScrubRail);
  r1ScrubBar.appendChild(r1ScrubHead);

  let scrubbing = false;
  const seekFromClientX = (clientX) => {
    const rect = r1ScrubBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    engine.seekRatio(ratio);
  };
  r1ScrubBar.addEventListener('pointerdown', (e) => {
    scrubbing = true;
    r1ScrubBar.setPointerCapture?.(e.pointerId);
    seekFromClientX(e.clientX);
  });
  r1ScrubBar.addEventListener('pointermove', (e) => {
    if (!scrubbing) return;
    seekFromClientX(e.clientX);
  });
  r1ScrubBar.addEventListener('pointerup', (e) => {
    scrubbing = false;
    r1ScrubBar.releasePointerCapture?.(e.pointerId);
  });
  r1ScrubBar.addEventListener('keydown', (e) => {
    const snap = engine.getState();
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      engine.seekRatio(snap.progress + 0.05);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      engine.seekRatio(snap.progress - 0.05);
    }
  });

  const r1Times = document.createElement('div');
  r1Times.className = 'ag-scrub-times';
  const r1Elapsed = document.createElement('span');
  const r1Remaining = document.createElement('span');
  r1Times.appendChild(r1Elapsed);
  r1Times.appendChild(r1Remaining);

  r1ScrubBlock.appendChild(r1ScrubBar);
  r1ScrubBlock.appendChild(r1Times);
  paneR1.appendChild(r1ScrubBlock);

  // Transport Controls
  const r1Transport = document.createElement('div');
  r1Transport.className = 'ag-transport';

  const r1ShufBtn = document.createElement('button');
  r1ShufBtn.type = 'button';
  r1ShufBtn.className = 'ag-tbtn';
  r1ShufBtn.textContent = 'SHF';
  r1ShufBtn.title = 'Toggle Shuffle';
  r1ShufBtn.addEventListener('click', () => engine.toggleShuffle());

  const r1MainTransport = document.createElement('div');
  r1MainTransport.className = 'ag-transport-main';

  const r1PrevBtn = document.createElement('button');
  r1PrevBtn.type = 'button';
  r1PrevBtn.className = 'ag-tbtn';
  r1PrevBtn.textContent = '|◀';
  r1PrevBtn.setAttribute('aria-label', 'Previous track');
  r1PrevBtn.addEventListener('click', () => engine.prev());

  const r1PlayBtn = document.createElement('button');
  r1PlayBtn.type = 'button';
  r1PlayBtn.className = 'ag-tbtn ag-tbtn-play';
  r1PlayBtn.textContent = '❚❚ PAUSE';
  r1PlayBtn.addEventListener('click', () => engine.togglePlay());

  const r1NextBtn = document.createElement('button');
  r1NextBtn.type = 'button';
  r1NextBtn.className = 'ag-tbtn';
  r1NextBtn.textContent = '▶|';
  r1NextBtn.setAttribute('aria-label', 'Next track');
  r1NextBtn.addEventListener('click', () => engine.next());

  r1MainTransport.appendChild(r1PrevBtn);
  r1MainTransport.appendChild(r1PlayBtn);
  r1MainTransport.appendChild(r1NextBtn);

  const r1RepBtn = document.createElement('button');
  r1RepBtn.type = 'button';
  r1RepBtn.className = 'ag-tbtn';
  r1RepBtn.textContent = 'RPT';
  r1RepBtn.title = 'Cycle Repeat Mode';
  r1RepBtn.addEventListener('click', () => engine.cycleRepeat());

  r1Transport.appendChild(r1ShufBtn);
  r1Transport.appendChild(r1MainTransport);
  r1Transport.appendChild(r1RepBtn);
  paneR1.appendChild(r1Transport);

  // Volume Hairline Row
  const r1VolRow = document.createElement('div');
  r1VolRow.className = 'ag-vol-row';
  const r1VolLabel = document.createElement('span');
  r1VolLabel.className = 'ag-vol-label';
  r1VolLabel.textContent = 'VOL';
  const r1VolInput = document.createElement('input');
  r1VolInput.type = 'range';
  r1VolInput.className = 'ag-range';
  r1VolInput.min = '0';
  r1VolInput.max = '100';
  r1VolInput.value = String(Math.round(initialSnap.volume * 100));
  r1VolInput.setAttribute('aria-label', 'Output volume');
  r1VolInput.addEventListener('input', () => {
    engine.setVolume(Number(r1VolInput.value) / 100);
  });
  const r1VolVal = document.createElement('span');
  r1VolVal.className = 'ag-vol-val';
  r1VolRow.appendChild(r1VolLabel);
  r1VolRow.appendChild(r1VolInput);
  r1VolRow.appendChild(r1VolVal);
  paneR1.appendChild(r1VolRow);

  body.appendChild(paneR1);

  // =========================================================================
  // PREVIEW: RENDITION 2 — LIBRARY & QUEUE (IDE FILE/TRACK EXPLORER)
  // =========================================================================
  const paneR2 = document.createElement('div');
  paneR2.className = 'ag-pane ag-hidden';

  const r2SearchRow = document.createElement('div');
  r2SearchRow.className = 'ag-exp-search';

  const r2CmdWrap = document.createElement('div');
  r2CmdWrap.className = 'ag-cmd-wrap';
  r2CmdWrap.style.flex = '1';

  const r2Caret = document.createElement('span');
  r2Caret.className = 'ag-cmd-caret';
  r2Caret.textContent = '>';

  const r2Input = document.createElement('input');
  r2Input.type = 'text';
  r2Input.className = 'ag-cmd-input';
  r2Input.placeholder = 'filter tracks, artist, tag...';
  r2Input.value = initialSnap.searchQuery || '';
  r2Input.setAttribute('aria-label', 'Filter music library');
  r2Input.addEventListener('input', () => {
    engine.setSearch(r2Input.value);
  });

  const r2ClearBtn = document.createElement('button');
  r2ClearBtn.type = 'button';
  r2ClearBtn.className = 'ag-preset-pill ag-hidden';
  r2ClearBtn.textContent = '×';
  r2ClearBtn.title = 'Clear filter';
  r2ClearBtn.addEventListener('click', () => {
    r2Input.value = '';
    engine.setSearch('');
    r2Input.focus();
  });

  r2CmdWrap.appendChild(r2Caret);
  r2CmdWrap.appendChild(r2Input);
  r2CmdWrap.appendChild(r2ClearBtn);

  const r2Count = document.createElement('span');
  r2Count.className = 'ag-exp-count';
  r2Count.textContent = '6/6';

  r2SearchRow.appendChild(r2CmdWrap);
  r2SearchRow.appendChild(r2Count);
  paneR2.appendChild(r2SearchRow);

  const r2List = document.createElement('div');
  r2List.className = 'ag-exp-list';
  paneR2.appendChild(r2List);

  body.appendChild(paneR2);

  // =========================================================================
  // PREVIEW: RENDITION 3 — SIGNAL & EQ CONSOLE (LIVE TELEMETRY SCOPE)
  // =========================================================================
  const paneR3 = document.createElement('div');
  paneR3.className = 'ag-pane ag-hidden';

  const r3ScopeWell = document.createElement('div');
  r3ScopeWell.className = 'ag-scope-well';
  const r3Canvas = document.createElement('canvas');
  r3Canvas.className = 'ag-scope-canvas';
  const r3ScopeOverlay = document.createElement('div');
  r3ScopeOverlay.className = 'ag-scope-overlay';
  const r3ScopeLeft = document.createElement('span');
  r3ScopeLeft.textContent = 'FFT · 20 BIN';
  const r3ScopeRight = document.createElement('span');
  r3ScopeRight.textContent = 'LPF 3.6 kHz';
  r3ScopeOverlay.appendChild(r3ScopeLeft);
  r3ScopeOverlay.appendChild(r3ScopeRight);
  r3ScopeWell.appendChild(r3Canvas);
  r3ScopeWell.appendChild(r3ScopeOverlay);
  paneR3.appendChild(r3ScopeWell);

  // 5-Band Precision EQ Controls
  const r3EqGrid = document.createElement('div');
  r3EqGrid.className = 'ag-eq-grid';
  const r3EqInputs = [];
  const r3EqLabels = [];

  initialSnap.eqBands.forEach((band, idx) => {
    const col = document.createElement('div');
    col.className = 'ag-eq-col';

    const dbEl = document.createElement('span');
    dbEl.className = 'ag-eq-db';
    dbEl.textContent = '+0.0';

    const box = document.createElement('div');
    box.className = 'ag-eq-slider-box';

    const inp = document.createElement('input');
    inp.type = 'range';
    inp.className = 'ag-eq-vrange';
    inp.min = '-12';
    inp.max = '12';
    inp.step = '0.5';
    inp.value = String(initialSnap.eq[idx] ?? 0);
    inp.setAttribute('aria-label', `${band.label} EQ gain`);
    inp.addEventListener('input', () => {
      engine.setEqBand(idx, Number(inp.value));
    });

    box.appendChild(inp);

    const hzEl = document.createElement('span');
    hzEl.className = 'ag-eq-hz';
    hzEl.textContent = band.short;

    col.appendChild(dbEl);
    col.appendChild(box);
    col.appendChild(hzEl);
    r3EqGrid.appendChild(col);

    r3EqInputs.push(inp);
    r3EqLabels.push(dbEl);
  });
  paneR3.appendChild(r3EqGrid);

  // Low-Pass Cutoff Slider + Flat Reset
  const r3CutoffRow = document.createElement('div');
  r3CutoffRow.className = 'ag-cutoff-row';
  const r3CutLbl = document.createElement('span');
  r3CutLbl.className = 'ag-vol-label';
  r3CutLbl.textContent = 'LPF';
  const r3CutInput = document.createElement('input');
  r3CutInput.type = 'range';
  r3CutInput.className = 'ag-range';
  r3CutInput.min = '5';
  r3CutInput.max = '100';
  r3CutInput.value = String(Math.round(initialSnap.filterCutoff * 100));
  r3CutInput.setAttribute('aria-label', 'Low-pass filter cutoff');
  r3CutInput.addEventListener('input', () => {
    engine.setFilterCutoff(Number(r3CutInput.value) / 100);
  });
  const r3FlatBtn = document.createElement('button');
  r3FlatBtn.type = 'button';
  r3FlatBtn.className = 'ag-preset-pill';
  r3FlatBtn.textContent = 'FLAT';
  r3FlatBtn.title = 'Reset all EQ bands to 0 dB';
  r3FlatBtn.addEventListener('click', () => {
    for (let i = 0; i < 5; i++) engine.setEqBand(i, 0);
  });
  r3CutoffRow.appendChild(r3CutLbl);
  r3CutoffRow.appendChild(r3CutInput);
  r3CutoffRow.appendChild(r3FlatBtn);
  paneR3.appendChild(r3CutoffRow);

  // Output Route Segmented Tabs
  const r3Routes = document.createElement('div');
  r3Routes.className = 'ag-route-tabs';
  r3Routes.setAttribute('role', 'tablist');
  const r3RouteBtns = {};
  initialSnap.outputRoutes.forEach((route) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ag-route-btn';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(route.id === initialSnap.outputRoute));
    b.textContent = route.short;
    b.title = route.label;
    b.addEventListener('click', () => engine.setOutputRoute(route.id));
    r3RouteBtns[route.id] = b;
    r3Routes.appendChild(b);
  });
  paneR3.appendChild(r3Routes);

  body.appendChild(paneR3);

  // =========================================================================
  // TAB 2: [mixer.ui] — 5-ANCESTOR LIVE SYNTHESIS MIXER
  // =========================================================================
  const paneMixer = document.createElement('div');
  paneMixer.className = 'ag-pane ag-hidden';

  const mxPresetsWrap = document.createElement('div');
  mxPresetsWrap.className = 'ag-mixer-presets';
  const mxPresetBtns = {};
  Object.values(SYNTH_PRESETS).forEach((preset) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ag-mx-preset';
    b.textContent = preset.label;
    b.setAttribute('aria-pressed', String(preset.id === synth.preset));
    b.addEventListener('click', () => applyPreset(preset.id));
    mxPresetBtns[preset.id] = b;
    mxPresetsWrap.appendChild(b);
  });
  paneMixer.appendChild(mxPresetsWrap);

  const mxGrid = document.createElement('div');
  mxGrid.className = 'ag-mx-grid';

  // Helper to build labeled mixer cards
  const makeMxCard = (title, initVal) => {
    const card = document.createElement('div');
    card.className = 'ag-mx-control';
    const head = document.createElement('div');
    head.className = 'ag-mx-head';
    const lbl = document.createElement('span');
    lbl.textContent = title;
    const val = document.createElement('span');
    val.className = 'ag-mx-val';
    val.textContent = initVal;
    head.appendChild(lbl);
    head.appendChild(val);
    card.appendChild(head);
    return { card, val };
  };

  // Corner Radius (0-24px)
  const { card: radCard, val: mxRadVal } = makeMxCard('Corner Geometry', '2px');
  const mxRadInput = document.createElement('input');
  mxRadInput.type = 'range';
  mxRadInput.className = 'ag-range';
  mxRadInput.min = '0';
  mxRadInput.max = '24';
  mxRadInput.step = '1';
  mxRadInput.value = String(synth.radius);
  mxRadInput.setAttribute('aria-label', 'Corner radius pixels');
  mxRadInput.addEventListener('input', () => {
    synth.preset = 'custom';
    synth.radius = Number(mxRadInput.value);
    applySynthToDOM({ syncEditor: true });
  });
  radCard.appendChild(mxRadInput);
  mxGrid.appendChild(radCard);

  // Information Density (suckless -> Metro)
  const { card: denCard, val: mxDenVal } = makeMxCard('Density (suckless → Metro)', '45% · IDE');
  const mxDenInput = document.createElement('input');
  mxDenInput.type = 'range';
  mxDenInput.className = 'ag-range';
  mxDenInput.min = '0';
  mxDenInput.max = '100';
  mxDenInput.step = '1';
  mxDenInput.value = String(Math.round(synth.density * 100));
  mxDenInput.setAttribute('aria-label', 'Information density');
  mxDenInput.addEventListener('input', () => {
    synth.preset = 'custom';
    synth.density = Number(mxDenInput.value) / 100;
    applySynthToDOM({ syncEditor: true });
  });
  denCard.appendChild(mxDenInput);
  mxGrid.appendChild(denCard);

  // Latent Materiality Dial (0-100%)
  const { card: matCard, val: mxMatVal } = makeMxCard('Latent Materiality Dial', '65%');
  const mxMatInput = document.createElement('input');
  mxMatInput.type = 'range';
  mxMatInput.className = 'ag-range';
  mxMatInput.min = '0';
  mxMatInput.max = '100';
  mxMatInput.step = '1';
  mxMatInput.value = String(Math.round(synth.materiality * 100));
  mxMatInput.setAttribute('aria-label', 'Latent materiality depth');
  mxMatInput.addEventListener('input', () => {
    synth.preset = 'custom';
    synth.materiality = Number(mxMatInput.value) / 100;
    applySynthToDOM({ syncEditor: true });
  });
  matCard.appendChild(mxMatInput);
  mxGrid.appendChild(matCard);

  // Accent Signal Swatches
  const { card: accCard, val: mxAccVal } = makeMxCard('Accent Signal', getNativeAccent(mode));
  const swatchRow = document.createElement('div');
  swatchRow.className = 'ag-swatch-row';
  const swatchBtns = {};
  ACCENT_SWATCHES.forEach(({ hex, name }) => {
    const sw = document.createElement('button');
    sw.type = 'button';
    sw.className = 'ag-swatch';
    sw.style.backgroundColor = hex;
    sw.title = `${name} (${hex})`;
    sw.setAttribute('aria-label', `${name} ${hex}`);
    sw.setAttribute('aria-pressed', 'false');
    sw.addEventListener('click', () => {
      synth.preset = 'custom';
      synth.accent = hex;
      applySynthToDOM({ syncEditor: true });
    });
    swatchBtns[hex.toUpperCase()] = sw;
    swatchRow.appendChild(sw);
  });
  accCard.appendChild(swatchRow);
  mxGrid.appendChild(accCard);

  // Typography Stack Selector
  const { card: fontCard, val: mxFontVal } = makeMxCard('Typography Stack', 'Inter + Geist Mono');
  const mxFontSelect = document.createElement('select');
  mxFontSelect.className = 'ag-select';
  mxFontSelect.setAttribute('aria-label', 'Typography stack');
  Object.entries(FONT_STACKS).forEach(([key, cfg]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = cfg.label;
    mxFontSelect.appendChild(opt);
  });
  mxFontSelect.value = synth.fontStack;
  mxFontSelect.addEventListener('change', () => {
    synth.preset = 'custom';
    synth.fontStack = mxFontSelect.value;
    applySynthToDOM({ syncEditor: true });
  });
  fontCard.appendChild(mxFontSelect);
  mxGrid.appendChild(fontCard);

  // Motion Physics (0ms / 140ms / 280ms)
  const { card: motCard, val: mxMotVal } = makeMxCard('Motion Physics', '140ms');
  const motRow = document.createElement('div');
  motRow.className = 'ag-seg-row';
  const motBtns = {};
  [
    { ms: 0, label: '0ms Snap' },
    { ms: 140, label: '140ms IDE' },
    { ms: 280, label: '280ms Fluid' },
  ].forEach(({ ms, label }) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ag-seg-btn';
    b.textContent = label;
    b.setAttribute('aria-pressed', String(ms === synth.motionMs));
    b.addEventListener('click', () => {
      synth.preset = 'custom';
      synth.motionMs = ms;
      applySynthToDOM({ syncEditor: true });
    });
    motBtns[ms] = b;
    motRow.appendChild(b);
  });
  motCard.appendChild(motRow);
  mxGrid.appendChild(motCard);

  paneMixer.appendChild(mxGrid);

  // Live tactile specimen strip inside Mixer
  const mxSpecimen = document.createElement('div');
  mxSpecimen.className = 'ag-mx-preview-chip ag-latent-surface';
  mxSpecimen.innerHTML = `
    <span>Hover to inspect latent specular chamfer</span>
    <button type="button" class="ag-btn ag-btn-primary" style="padding:4px 8px;font-size:10px;">Preview Deck →</button>
  `;
  mxSpecimen.querySelector('button').addEventListener('click', () => setActiveTab('preview'));
  paneMixer.appendChild(mxSpecimen);

  body.appendChild(paneMixer);

  // =========================================================================
  // TAB 3: [tokens.css] — LIVE EDITABLE ANTIGRAVITY IDE CODE EDITOR
  // =========================================================================
  const paneTokens = document.createElement('div');
  paneTokens.className = 'ag-pane ag-hidden';

  const edBar = document.createElement('div');
  edBar.className = 'ag-ed-bar';
  const edPath = document.createElement('span');
  edPath.textContent = 'antigravity/tokens.css · LIVE';
  const edStatus = document.createElement('span');
  edStatus.className = 'ag-ed-status';
  edStatus.textContent = 'SYNCED';
  edBar.appendChild(edPath);
  edBar.appendChild(edStatus);
  paneTokens.appendChild(edBar);

  const edTextarea = document.createElement('textarea');
  edTextarea.className = 'ag-ed-textarea';
  edTextarea.spellcheck = false;
  edTextarea.setAttribute('aria-label', 'Live Antigravity CSS tokens editor');
  edTextarea.addEventListener('input', () => {
    edStatus.textContent = 'MODIFIED';
  });
  edTextarea.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = edTextarea.selectionStart;
      const end = edTextarea.selectionEnd;
      const val = edTextarea.value;
      edTextarea.value = `${val.slice(0, start)}  ${val.slice(end)}`;
      edTextarea.selectionStart = edTextarea.selectionEnd = start + 2;
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      applyEditorCss();
    }
  });
  paneTokens.appendChild(edTextarea);

  const edActions = document.createElement('div');
  edActions.className = 'ag-ed-actions';

  const edApplyBtn = document.createElement('button');
  edApplyBtn.type = 'button';
  edApplyBtn.className = 'ag-btn ag-btn-primary';
  edApplyBtn.textContent = 'Apply';
  edApplyBtn.addEventListener('click', () => applyEditorCss());

  const edCopyBtn = document.createElement('button');
  edCopyBtn.type = 'button';
  edCopyBtn.className = 'ag-btn';
  edCopyBtn.textContent = 'Copy CSS';
  edCopyBtn.addEventListener('click', () => copyCssToClipboard());

  const edExportBtn = document.createElement('button');
  edExportBtn.type = 'button';
  edExportBtn.className = 'ag-btn';
  edExportBtn.textContent = 'Export tokens.json';
  edExportBtn.addEventListener('click', () => downloadTokensJson());

  const edResetBtn = document.createElement('button');
  edResetBtn.type = 'button';
  edResetBtn.className = 'ag-btn';
  edResetBtn.textContent = 'Reset';
  edResetBtn.addEventListener('click', () => {
    synth.extraVars = {};
    applyPreset('native');
    edStatus.textContent = 'RESET ✓';
  });

  edActions.appendChild(edApplyBtn);
  edActions.appendChild(edCopyBtn);
  edActions.appendChild(edExportBtn);
  edActions.appendChild(edResetBtn);
  paneTokens.appendChild(edActions);

  body.appendChild(paneTokens);

  // =========================================================================
  // LIVE IDE STATUS FOOTER (Always Visible)
  // =========================================================================
  const footer = document.createElement('div');
  footer.className = 'ag-status-footer';
  const footerLeft = document.createElement('span');
  footerLeft.className = 'ag-status-left';
  const footerRight = document.createElement('span');
  footerRight.className = 'ag-status-right';
  footer.appendChild(footerLeft);
  footer.appendChild(footerRight);
  wb.appendChild(footer);

  container.appendChild(wb);

  // =========================================================================
  // SYNTHESIS TOKEN GENERATION, PARSING & APPLICATION
  // =========================================================================
  function getActiveAccent() {
    return synth.accent || getNativeAccent(mode);
  }

  function buildTokensCssText() {
    const fonts = FONT_STACKS[synth.fontStack] || FONT_STACKS['inter-geist'];
    const accent = getActiveAccent();
    const lines = [
      `/* Antigravity Live Synthesis · Preset: ${synth.preset} (${mode}) */`,
      `[data-lang="antigravity"] {`,
      `  --ag-radius: ${synth.radius}px;`,
      `  --ag-density: ${synth.density.toFixed(2)};`,
      `  --ag-materiality: ${synth.materiality.toFixed(2)};`,
      `  --ag-accent: ${accent};`,
      `  --ag-font-ui: ${fonts.ui};`,
      `  --ag-font-mono: ${fonts.mono};`,
      `  --ag-font-display: ${fonts.display};`,
      `  --ag-motion-ms: ${synth.motionMs}ms;`,
    ];
    for (const [k, v] of Object.entries(synth.extraVars)) {
      lines.push(`  ${k}: ${v};`);
    }
    lines.push(`}`);
    return lines.join('\n');
  }

  function applySynthToDOM({ syncEditor = true } = {}) {
    const fonts = FONT_STACKS[synth.fontStack] || FONT_STACKS['inter-geist'];
    const accent = getActiveAccent();

    container.style.setProperty('--ag-radius', `${synth.radius}px`);
    container.style.setProperty('--ag-density', synth.density.toFixed(2));
    container.style.setProperty('--ag-materiality', synth.materiality.toFixed(2));
    if (synth.accent) {
      container.style.setProperty('--ag-accent', synth.accent);
      container.style.setProperty('--ag-accent-ink', getContrastInk(synth.accent));
    } else {
      container.style.removeProperty('--ag-accent');
      container.style.removeProperty('--ag-accent-ink');
    }
    container.style.setProperty('--ag-font-ui', fonts.ui);
    container.style.setProperty('--ag-font-mono', fonts.mono);
    container.style.setProperty('--ag-font-display', fonts.display);
    container.style.setProperty('--ag-motion-ms', `${synth.motionMs}ms`);

    for (const [k, v] of Object.entries(synth.extraVars)) {
      container.style.setProperty(k, v);
    }

    // Sync Mixer controls (skip mutating focused slider)
    if (document.activeElement !== mxRadInput) mxRadInput.value = String(synth.radius);
    mxRadVal.textContent = `${synth.radius}px`;

    const denPct = Math.round(synth.density * 100);
    if (document.activeElement !== mxDenInput) mxDenInput.value = String(denPct);
    mxDenVal.textContent = `${denPct}% · ${densityDescriptor(synth.density)}`;

    const matPct = Math.round(synth.materiality * 100);
    if (document.activeElement !== mxMatInput) mxMatInput.value = String(matPct);
    mxMatVal.textContent = `${matPct}%`;

    mxAccVal.textContent = accent.toUpperCase();
    Object.entries(swatchBtns).forEach(([hex, btn]) => {
      btn.setAttribute('aria-pressed', String(hex === accent.toUpperCase()));
    });

    if (document.activeElement !== mxFontSelect) mxFontSelect.value = synth.fontStack;
    mxFontVal.textContent = fonts.label;

    mxMotVal.textContent = `${synth.motionMs}ms`;
    Object.entries(motBtns).forEach(([ms, btn]) => {
      btn.setAttribute('aria-pressed', String(Number(ms) === synth.motionMs));
    });

    // Preset active indicators
    quickNativeBtn.setAttribute('aria-pressed', String(synth.preset === 'native'));
    quickSynthBtn.setAttribute('aria-pressed', String(synth.preset === 'future-past'));
    Object.entries(mxPresetBtns).forEach(([id, btn]) => {
      btn.setAttribute('aria-pressed', String(id === synth.preset));
    });

    if (syncEditor && document.activeElement !== edTextarea) {
      edTextarea.value = buildTokensCssText();
      edStatus.textContent = 'SYNCED';
    }

    updateFooter(engine.getState());
  }

  function applyPreset(presetId) {
    const p = SYNTH_PRESETS[presetId];
    if (!p) return;
    // Clear any previously injected extraVars on container
    Object.keys(synth.extraVars).forEach((k) => container.style.removeProperty(k));
    synth.extraVars = {};

    synth.preset = p.id;
    synth.radius = p.radius;
    synth.density = p.density;
    synth.materiality = p.materiality;
    synth.accent = p.accent;
    synth.fontStack = p.fontStack;
    synth.motionMs = p.motionMs;
    applySynthToDOM({ syncEditor: true });
  }

  function applyEditorCss() {
    const text = edTextarea.value;
    const regex = /(--ag-[a-z0-9-]+)\s*:\s*([^;}\n]+);?/gi;
    let match;
    let appliedCount = 0;

    // Reset extraVars before re-applying parsed declarations
    Object.keys(synth.extraVars).forEach((k) => container.style.removeProperty(k));
    synth.extraVars = {};

    while ((match = regex.exec(text)) !== null) {
      const prop = match[1].trim().toLowerCase();
      const rawVal = match[2].trim();
      if (!rawVal) continue;
      appliedCount++;

      if (prop === '--ag-radius') {
        const px = parseFloat(rawVal);
        if (!Number.isNaN(px)) synth.radius = Math.max(0, Math.min(24, Math.round(px)));
      } else if (prop === '--ag-density') {
        const d = parseFloat(rawVal);
        if (!Number.isNaN(d)) synth.density = Math.max(0, Math.min(1, d));
      } else if (prop === '--ag-materiality') {
        const m = parseFloat(rawVal);
        if (!Number.isNaN(m)) synth.materiality = Math.max(0, Math.min(1, m));
      } else if (prop === '--ag-accent') {
        synth.accent = rawVal;
      } else if (prop === '--ag-motion-ms') {
        const ms = parseFloat(rawVal);
        if (!Number.isNaN(ms)) synth.motionMs = Math.max(0, Math.min(600, Math.round(ms)));
      } else if (prop === '--ag-font-ui') {
        const found = Object.entries(FONT_STACKS).find(([, cfg]) => cfg.ui === rawVal);
        if (found) {
          synth.fontStack = found[0];
        } else {
          synth.extraVars[prop] = rawVal;
        }
      } else if (prop === '--ag-font-mono' || prop === '--ag-font-display') {
        const currentFonts = FONT_STACKS[synth.fontStack];
        const expected = prop === '--ag-font-mono' ? currentFonts.mono : currentFonts.display;
        if (rawVal !== expected) {
          synth.extraVars[prop] = rawVal;
        }
      } else {
        synth.extraVars[prop] = rawVal;
      }
    }

    if (appliedCount > 0) {
      synth.preset = 'custom';
      applySynthToDOM({ syncEditor: false });
      edStatus.textContent = `APPLIED (${appliedCount}) ✓`;
    } else {
      edStatus.textContent = 'NO --ag-* TOKENS';
    }
  }

  function copyCssToClipboard() {
    const css = edTextarea.value || buildTokensCssText();
    const flash = () => {
      const orig = edCopyBtn.textContent;
      edCopyBtn.textContent = 'Copied ✓';
      setTimeout(() => {
        if (!destroyed) edCopyBtn.textContent = orig;
      }, 1300);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(css).then(flash).catch(() => {
        edTextarea.select();
        document.execCommand?.('copy');
        flash();
      });
    } else {
      edTextarea.select();
      document.execCommand?.('copy');
      flash();
    }
  }

  function downloadTokensJson() {
    const fonts = FONT_STACKS[synth.fontStack] || FONT_STACKS['inter-geist'];
    const payload = {
      $schema: 'https://antigravity.ide/schemas/design-tokens.v1.json',
      designLanguage: 'antigravity',
      preset: synth.preset,
      mode,
      tokens: {
        geometry: {
          radius: `${synth.radius}px`,
          density: Number(synth.density.toFixed(2)),
        },
        materiality: {
          latentDepth: Number(synth.materiality.toFixed(2)),
        },
        color: {
          accent: getActiveAccent(),
          ground: mode === 'light' ? '#F7F8FA' : '#0D0F12',
          surface: mode === 'light' ? '#FFFFFF' : '#14171C',
          ink: mode === 'light' ? '#111418' : '#EDF1F7',
        },
        typography: {
          ui: fonts.ui,
          mono: fonts.mono,
          display: fonts.display,
        },
        motion: {
          duration: `${synth.motionMs}ms`,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        },
        custom: { ...synth.extraVars },
      },
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `antigravity-tokens-${synth.preset}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    const orig = edExportBtn.textContent;
    edExportBtn.textContent = 'Exported ✓';
    setTimeout(() => {
      if (!destroyed) edExportBtn.textContent = orig;
    }, 1300);
  }

  // =========================================================================
  // VISIBILITY & TAB SWITCHING
  // =========================================================================
  function setActiveTab(tabId) {
    activeTab = tabId;
    Object.entries(tabBtns).forEach(([id, btn]) => {
      btn.setAttribute('aria-selected', String(id === activeTab));
    });
    syncVisibility();
  }

  function syncVisibility() {
    const isPreview = activeTab === 'preview';
    rendBar.classList.toggle('ag-hidden', !isPreview || !showRenditionTabs);
    paneR1.classList.toggle('ag-hidden', !isPreview || rendition !== 1);
    paneR2.classList.toggle('ag-hidden', !isPreview || rendition !== 2);
    paneR3.classList.toggle('ag-hidden', !isPreview || rendition !== 3);
    paneMixer.classList.toggle('ag-hidden', activeTab !== 'mixer');
    paneTokens.classList.toggle('ag-hidden', activeTab !== 'tokens');

    Object.entries(rendBtns).forEach(([id, btn]) => {
      btn.setAttribute('aria-selected', String(Number(id) === rendition));
    });

    if (isPreview && rendition === 3) {
      startScopeLoop();
    } else {
      stopScopeLoop();
    }
  }

  // =========================================================================
  // RENDITION 3 CANVAS LIVE TELEMETRY SCOPE (RAF)
  // =========================================================================
  const peaks = new Array(20).fill(0.08);

  function drawScopeFrame() {
    if (destroyed || activeTab !== 'preview' || rendition !== 3) {
      rafId = 0;
      return;
    }

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = r3Canvas.getBoundingClientRect();
    const w = Math.max(120, Math.floor(rect.width));
    const h = Math.max(64, Math.floor(rect.height));

    if (r3Canvas.width !== Math.floor(w * dpr) || r3Canvas.height !== Math.floor(h * dpr)) {
      r3Canvas.width = Math.floor(w * dpr);
      r3Canvas.height = Math.floor(h * dpr);
    }

    const ctx = r3Canvas.getContext('2d');
    if (ctx) {
      ctx.save();
      ctx.scale(dpr, dpr);

      const cs = getComputedStyle(container);
      const accent =
        simState === 'alert'
          ? cs.getPropertyValue('--ag-alert').trim() || '#EF4444'
          : cs.getPropertyValue('--ag-accent').trim() || '#38BDF8';
      const inkMuted = cs.getPropertyValue('--ag-ink-muted').trim() || '#8C95A6';
      const hairline = cs.getPropertyValue('--ag-hairline').trim() || 'rgba(255,255,255,0.09)';
      const mat = Math.max(0, Math.min(1, parseFloat(cs.getPropertyValue('--ag-materiality')) || 0.65));

      ctx.clearRect(0, 0, w, h);

      // Subtle calibration gridlines
      ctx.strokeStyle = hairline;
      ctx.lineWidth = 1;
      for (let g = 1; g <= 3; g++) {
        const y = Math.round((h / 4) * g) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Latent dot-matrix reticle scaled by materiality
      if (mat > 0.05) {
        ctx.fillStyle = inkMuted;
        ctx.globalAlpha = 0.08 + mat * 0.14;
        for (let gx = 8; gx < w; gx += 12) {
          for (let gy = 10; gy < h; gy += 12) {
            ctx.fillRect(gx, gy, 1, 1);
          }
        }
        ctx.globalAlpha = 1;
      }

      const bins = engine.getSpectrumFrame(20);
      const padX = 8;
      const topPad = 20;
      const botPad = 6;
      const usableW = w - padX * 2;
      const usableH = h - topPad - botPad;
      const gap = 3;
      const barW = Math.max(2, (usableW - gap * (bins.length - 1)) / bins.length);

      // Draw crisp telemetry bars + peak ticks
      const points = [];
      for (let i = 0; i < bins.length; i++) {
        const val = bins[i];
        peaks[i] = Math.max(val, peaks[i] - 0.012);
        const bh = Math.max(2, val * usableH);
        const x = padX + i * (barW + gap);
        const y = h - botPad - bh;

        // Subtle base bar
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.24 + val * 0.58;
        ctx.fillRect(x, y, barW, bh);

        // Crisp 1.5px peak cap
        const peakY = h - botPad - Math.max(2, peaks[i] * usableH);
        ctx.globalAlpha = 0.95;
        ctx.fillRect(x, peakY, barW, 1.5);

        points.push([x + barW * 0.5, y]);
      }

      // Crisp hairline envelope crest
      if (points.length > 1) {
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i][0], points[i][1]);
        }
        ctx.stroke();
      }

      ctx.restore();
    }

    rafId = window.requestAnimationFrame(drawScopeFrame);
  }

  function startScopeLoop() {
    if (destroyed || rafId) return;
    rafId = window.requestAnimationFrame(drawScopeFrame);
  }

  function stopScopeLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  // =========================================================================
  // IN-PLACE ENGINE SNAPSHOT RENDERER
  // =========================================================================
  function updateFooter(snap) {
    const route = snap.outputRoutes.find((r) => r.id === snap.outputRoute) || snap.outputRoutes[0];
    const matPct = Math.round(synth.materiality * 100);
    const denPct = Math.round(synth.density * 100);
    footerLeft.textContent = `R:${synth.radius}px · DEN:${denPct}% · MAT:${matPct}% · ${synth.motionMs}ms`;
    footerRight.textContent =
      simState === 'alert'
        ? 'CLIP ALERT'
        : `${snap.track?.format?.split(' ')[1] || '48kHz'} · ${route?.short || 'USB-DAC'}`;
  }

  function rebuildExplorerList(snap) {
    r2List.innerHTML = '';
    if (!snap.filteredTracks.length) {
      const empty = document.createElement('div');
      empty.className = 'ag-exp-empty';
      empty.textContent = `No tracks match "${snap.searchQuery}"`;
      r2List.appendChild(empty);
      return;
    }

    snap.filteredTracks.forEach((trk) => {
      const realIdx = snap.tracks.findIndex((t) => t.id === trk.id);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'ag-exp-row';
      row.dataset.trackId = trk.id;
      if (realIdx === snap.currentIndex) row.classList.add('is-active');

      row.innerHTML = `
        <span class="ag-exp-num">${trk.number}</span>
        <span class="ag-exp-info">
          <span class="ag-exp-title"></span>
          <span class="ag-exp-sub"></span>
        </span>
        <span class="ag-exp-right">
          <span class="ag-exp-fmt"></span>
          <span class="ag-exp-dur"></span>
        </span>
      `;
      row.querySelector('.ag-exp-title').textContent = trk.title;
      row.querySelector('.ag-exp-sub').textContent = `${trk.artist} · ${trk.album}`;
      row.querySelector('.ag-exp-fmt').textContent = trk.format.split(' ')[0];
      row.querySelector('.ag-exp-dur').textContent = formatTime(trk.durationSec);

      row.addEventListener('click', () => {
        if (realIdx >= 0) engine.selectTrack(realIdx);
      });
      r2List.appendChild(row);
    });
  }

  function renderSnapshot(snap) {
    if (destroyed) return;

    // Follow global rendition switches emitted by the shared engine
    if (snap.rendition !== lastEngineRendition) {
      lastEngineRendition = snap.rendition;
      rendition = snap.rendition;
      syncVisibility();
    }

    const trk = snap.track;
    const pct = Math.max(0, Math.min(100, snap.progress * 100));

    // Header badge
    rendMeta.textContent = `TRK ${trk.number}/${String(snap.tracks.length).padStart(2, '0')}`;

    // --- Rendition 1 In-Place Updates ---
    r1FmtText.textContent = `${trk.format} · ${trk.bitrate}`;
    r1SynthBtn.textContent = snap.audioEnabled ? 'AUDIO LIVE' : 'AUDIO OFF';
    r1SynthBtn.setAttribute('aria-pressed', String(snap.audioEnabled));

    if (r1Arc) {
      const offset = ringCircumference * (1 - snap.progress);
      r1Arc.setAttribute('stroke-dashoffset', offset.toFixed(2));
    }
    if (r1ArtGlyph) r1ArtGlyph.textContent = trk.number;

    r1Kicker.textContent = `${trk.album} · ${snap.isPlaying ? 'PLAYING' : 'PAUSED'}`;
    r1Title.textContent = trk.title;
    r1Artist.textContent = trk.artist;
    r1Telemetry.textContent = `${trk.bpm} BPM · ${trk.key.toUpperCase()} · ${trk.baseFreq.toFixed(0)}HZ`;

    r1ScrubFill.style.width = `${pct.toFixed(2)}%`;
    r1ScrubHead.style.left = `${pct.toFixed(2)}%`;
    r1ScrubBar.setAttribute('aria-valuenow', String(Math.round(pct)));
    r1Elapsed.textContent = formatTime(snap.elapsedSec);
    r1Remaining.textContent = `-${formatTime(Math.max(0, trk.durationSec - snap.elapsedSec))}`;

    r1PlayBtn.textContent = snap.isPlaying ? '❚❚ PAUSE' : '▶ PLAY';
    r1ShufBtn.setAttribute('aria-pressed', String(snap.shuffle));
    r1RepBtn.setAttribute('aria-pressed', String(snap.repeat !== 'off'));
    r1RepBtn.textContent = snap.repeat === 'one' ? 'RPT:1' : snap.repeat === 'all' ? 'RPT:A' : 'RPT:0';

    const volPct = Math.round(snap.volume * 100);
    if (document.activeElement !== r1VolInput) {
      r1VolInput.value = String(volPct);
    }
    r1VolVal.textContent = `${volPct}%`;

    // --- Rendition 2 In-Place Updates ---
    if (document.activeElement !== r2Input && r2Input.value !== snap.searchQuery) {
      r2Input.value = snap.searchQuery;
    }
    r2ClearBtn.classList.toggle('ag-hidden', !snap.searchQuery);
    r2Count.textContent = `${snap.filteredTracks.length}/${snap.tracks.length}`;

    const sig = snap.filteredTracks.map((t) => t.id).join(',');
    if (sig !== lastFilteredSignature) {
      lastFilteredSignature = sig;
      rebuildExplorerList(snap);
    } else {
      // Update active row class in-place without destroying rows
      const rows = r2List.querySelectorAll('.ag-exp-row');
      rows.forEach((row) => {
        row.classList.toggle('is-active', row.dataset.trackId === trk.id);
      });
    }

    // --- Rendition 3 In-Place Updates ---
    r3ScopeRight.textContent = `LPF ${formatCutoffHz(snap.filterCutoff)}`;
    snap.eq.forEach((db, idx) => {
      const inp = r3EqInputs[idx];
      const lbl = r3EqLabels[idx];
      if (inp && document.activeElement !== inp) {
        inp.value = String(db);
      }
      if (lbl) {
        lbl.textContent = `${db > 0 ? '+' : ''}${db.toFixed(1)}`;
      }
    });
    if (document.activeElement !== r3CutInput) {
      r3CutInput.value = String(Math.round(snap.filterCutoff * 100));
    }
    Object.entries(r3RouteBtns).forEach(([id, btn]) => {
      btn.setAttribute('aria-selected', String(id === snap.outputRoute));
    });

    updateFooter(snap);
  }

  // Initialize synthesis styles, visibility, and subscribe to MusicEngine
  applySynthToDOM({ syncEditor: true });
  syncVisibility();
  const unsubscribe = engine.subscribe(renderSnapshot);

  // =========================================================================
  // CONTROLLER API
  // =========================================================================
  return {
    setRendition(r) {
      const n = Number(r);
      if (n === 1 || n === 2 || n === 3) {
        rendition = n;
        syncVisibility();
      }
    },
    setMode(newMode) {
      if (newMode === 'dark' || newMode === 'light') {
        mode = newMode;
        container.setAttribute('data-mode', mode);
        applySynthToDOM({ syncEditor: true });
      }
    },
    setSimulatedState(st) {
      if (['rest', 'focus', 'active', 'alert'].includes(st)) {
        simState = st;
        container.setAttribute('data-sim', simState);
        updateFooter(engine.getState());
      }
    },
    destroy() {
      destroyed = true;
      stopScopeLoop();
      unsubscribe();
      container.innerHTML = '';
    },
  };
}
