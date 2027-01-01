import { formatTime } from '../../data/tracks.js';

/**
 * Metro UI (Windows Phone 8.1 / Zune / Microsoft Design Language)
 * Synchronized 3-Rendition Music Mockup:
 *   1 = Now Playing (Zune / WP8 Music Hub + Bottom Circular App Bar)
 *   2 = Library & Queue (Lowercase Pivot Hub + Light-Fill Search + Edge-to-Edge List)
 *   3 = Signal & EQ Console (Flat Accent Spectrum Canvas + Rectangular Sliders + Live Tile Routes)
 */

const ACCENTS = [
  { id: 'cobalt', name: 'cobalt', hex: '#1BA1E2' },
  { id: 'crimson', name: 'crimson', hex: '#A20025' },
  { id: 'emerald', name: 'emerald', hex: '#008A00' },
  { id: 'amber', name: 'amber', hex: '#F0A30A' },
];

function svgPrev() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="4" y="5" width="3" height="14"/>
    <polygon points="20,5 9,12 20,19"/>
  </svg>`;
}

function svgNext() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="4,5 15,12 4,19"/>
    <rect x="17" y="5" width="3" height="14"/>
  </svg>`;
}

function svgPlay() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="7,4 20,12 7,20"/>
  </svg>`;
}

function svgPause() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="6" y="5" width="4" height="14"/>
    <rect x="14" y="5" width="4" height="14"/>
  </svg>`;
}

function buildGeometricCoverSvg(track) {
  // Deterministic flat Swiss/Zune geometric tile pattern keyed to track number — zero rounded corners
  const num = parseInt(track.number, 10) || 1;
  const variant = num % 6;
  const patterns = [
    // 01: Asymmetric Bauhaus-Zune modular squares
    `<rect x="0" y="0" width="120" height="120" fill="rgba(0,0,0,0.22)"/>
     <rect x="120" y="0" width="120" height="80" fill="rgba(255,255,255,0.16)"/>
     <rect x="120" y="80" width="120" height="160" fill="rgba(0,0,0,0.36)"/>
     <rect x="0" y="120" width="72" height="120" fill="rgba(255,255,255,0.10)"/>
     <rect x="72" y="120" width="48" height="48" fill="rgba(255,255,255,0.88)"/>`,
    // 02: Vertical architectural transit columns
    `<rect x="0" y="0" width="48" height="240" fill="rgba(0,0,0,0.34)"/>
     <rect x="48" y="0" width="72" height="144" fill="rgba(255,255,255,0.14)"/>
     <rect x="120" y="96" width="120" height="144" fill="rgba(0,0,0,0.24)"/>
     <rect x="120" y="0" width="48" height="96" fill="rgba(255,255,255,0.82)"/>`,
    // 03: Horizontal signal bars
    `<rect x="0" y="0" width="240" height="60" fill="rgba(0,0,0,0.30)"/>
     <rect x="0" y="60" width="168" height="36" fill="rgba(255,255,255,0.85)"/>
     <rect x="0" y="96" width="240" height="72" fill="rgba(0,0,0,0.18)"/>
     <rect x="72" y="168" width="168" height="72" fill="rgba(0,0,0,0.40)"/>`,
    // 04: Concentric sharp square frames
    `<rect x="0" y="0" width="240" height="240" fill="rgba(0,0,0,0.18)"/>
     <rect x="24" y="24" width="192" height="192" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="12"/>
     <rect x="64" y="64" width="112" height="112" fill="rgba(0,0,0,0.32)"/>
     <rect x="96" y="96" width="48" height="48" fill="rgba(255,255,255,0.88)"/>`,
    // 05: Zune panoramic split grid
    `<rect x="0" y="0" width="144" height="144" fill="rgba(0,0,0,0.28)"/>
     <rect x="144" y="0" width="96" height="240" fill="rgba(0,0,0,0.42)"/>
     <rect x="0" y="144" width="144" height="32" fill="rgba(255,255,255,0.84)"/>
     <rect x="144" y="144" width="48" height="96" fill="rgba(255,255,255,0.18)"/>`,
    // 06: Diagonal stepped Swiss blocks
    `<rect x="0" y="0" width="80" height="80" fill="rgba(255,255,255,0.84)"/>
     <rect x="80" y="80" width="80" height="80" fill="rgba(0,0,0,0.32)"/>
     <rect x="160" y="160" width="80" height="80" fill="rgba(0,0,0,0.48)"/>
     <rect x="80" y="0" width="160" height="80" fill="rgba(0,0,0,0.18)"/>
     <rect x="0" y="160" width="160" height="80" fill="rgba(255,255,255,0.12)"/>`,
  ];
  return `<svg class="mt-cover-svg" viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${patterns[variant]}
  </svg>`;
}

function attachTilt(el) {
  const onDown = (e) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty('--mt-tilt-x', `${(-ny * 9).toFixed(2)}deg`);
    el.style.setProperty('--mt-tilt-y', `${(nx * 9).toFixed(2)}deg`);
    el.classList.add('is-tilting');
  };
  const onUp = () => el.classList.remove('is-tilting');
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointerleave', onUp);
  el.addEventListener('pointercancel', onUp);
}

export function mountMusicMockup(container, engine, options = {}) {
  const initialSnap = engine.getState();

  let activeRendition = options.rendition ?? initialSnap.rendition ?? 1;
  let activeMode = options.mode ?? initialSnap.themeMode ?? 'dark';
  let activeSim = initialSnap.simulatedState ?? 'rest';
  let activeAccent = container.dataset.accent || 'cobalt';
  let libPivot = 'songs'; // 'songs' | 'artists' | 'queue'
  let appbarExpanded = false;
  let coverFlipped = false;

  // Track last engine global values so we respect both options/controller AND global engine switches
  let lastEngineRendition = initialSnap.rendition;
  let lastEngineMode = initialSnap.themeMode;
  let lastEngineSim = initialSnap.simulatedState;

  // Cached render keys to avoid rebuilding DOM on 250ms ticks
  let lastCoverTrackId = null;
  let lastListKey = '';
  let lastPlayingState = null;

  container.dataset.lang = 'metro';
  container.dataset.mode = activeMode === 'light' ? 'light' : 'dark';
  container.dataset.sim = activeSim;
  container.dataset.accent = activeAccent;

  const compactClass = options.compact ? ' is-compact' : '';
  const showTabs = options.showRenditionTabs !== false;

  container.innerHTML = `
    <div class="mt-music-root${compactClass}">
      <!-- 5-Dot Traveling Progress Hairline (visible while playing) -->
      <div class="mt-dots-track" data-el="top-dots" aria-hidden="true">
        <span class="mt-dot"></span>
        <span class="mt-dot"></span>
        <span class="mt-dot"></span>
        <span class="mt-dot"></span>
        <span class="mt-dot"></span>
      </div>

      <!-- Top-Anchored WP8 Alert Banner (revealed under [data-sim="alert"]) -->
      <div class="mt-alert-banner mt-alert-danger mt-music-alert" role="alert">
        <div class="mt-alert-head">
          <p class="mt-alert-title">Audio clock drift</p>
          <span class="mt-alert-tag">DAC ALERT</span>
        </div>
        <p class="mt-alert-copy">USB-C DAC resynced at 48 kHz lossless master clock. Playback uninterrupted.</p>
      </div>

      <!-- App Title Overline + Optional Compact Rendition Tabs -->
      <div class="mt-music-tray">
        <p class="mt-app-title">
          <span class="mt-app-title-accent" aria-hidden="true"></span>
          <span>MUSIC + VIDEOS</span>
        </p>
        ${
          showTabs
            ? `<div class="mt-tray-nav" role="tablist" aria-label="Metro Music Views">
                <button type="button" class="mt-tray-tab" role="tab" data-rend="1" aria-selected="${activeRendition === 1}">now</button>
                <button type="button" class="mt-tray-tab" role="tab" data-rend="2" aria-selected="${activeRendition === 2}">library</button>
                <button type="button" class="mt-tray-tab" role="tab" data-rend="3" aria-selected="${activeRendition === 3}">signal</button>
              </div>`
            : `<span style="font-family:var(--mt-font-mono);font-size:10px;color:var(--mt-fg-subtle);" data-el="tray-format"></span>`
        }
      </div>

      <div class="mt-music-stage">
        <!-- ================= RENDITION 1: NOW PLAYING (ZUNE / WP8 HUB) ================= -->
        <section class="mt-panel" data-panel="1" ${activeRendition !== 1 ? 'hidden' : ''}>
          <div class="mt-panorama-head">
            <h2 class="mt-panorama-title">now playing</h2>
            <span class="mt-panorama-peek" aria-hidden="true">up next</span>
          </div>

          <div class="mt-np-body">
            <div class="mt-np-grid">
              <!-- Full-Bleed Square Geometric Live Tile Cover (3D Tilt-on-Press) -->
              <div class="mt-cover-tile mt-tilt" data-el="cover-tile" role="button" tabindex="0" aria-label="Album Live Tile — press to tilt or inspect track details">
                <div data-el="cover-art" style="width:100%;height:100%;"></div>
                <span class="mt-cover-badge" data-el="cover-num">01</span>
                <div class="mt-cover-caption">
                  <span class="mt-cover-tile-label" data-el="cover-label">zune tile</span>
                  <span class="mt-cover-bpm" data-el="cover-bpm">118 BPM</span>
                </div>
              </div>

              <!-- Clean Zune Typography Stack -->
              <div class="mt-np-info">
                <p class="mt-np-artist" data-el="np-artist"></p>
                <h3 class="mt-np-track" data-el="np-track"></h3>
                <p class="mt-np-album" data-el="np-album"></p>
                <div class="mt-np-meta-strip">
                  <span class="mt-np-chip" data-el="np-format"></span>
                  <span class="mt-np-chip" data-el="np-bitrate"></span>
                  <span class="mt-np-chip" data-el="np-key"></span>
                </div>
              </div>
            </div>

            <!-- Razor-Sharp Rectangular Seek Progress Bar -->
            <div class="mt-seek-block">
              <div class="mt-seek-track" data-el="seek-track" role="slider" tabindex="0" aria-label="Seek track position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="mt-seek-rail">
                  <div class="mt-seek-fill" data-el="seek-fill"></div>
                  <div class="mt-seek-thumb" data-el="seek-thumb"></div>
                </div>
              </div>
              <div class="mt-seek-times">
                <span data-el="time-elapsed">00:00</span>
                <span data-el="time-duration">00:00</span>
              </div>
              <div class="mt-np-flags">
                <div style="display:flex;gap:14px;align-items:center;">
                  <button type="button" class="mt-flag-btn" data-action="shuffle" aria-pressed="false">shuffle: off</button>
                  <button type="button" class="mt-flag-btn" data-action="repeat" aria-pressed="true">repeat: all</button>
                </div>
                <button type="button" class="mt-flag-btn" data-action="synth" aria-pressed="false">synth: off</button>
              </div>
            </div>
          </div>

          <!-- Authentic WP8 Bottom Application Bar (Circular 42px Outlined Transport Icons) -->
          <div class="mt-appbar" data-el="appbar">
            <div class="mt-appbar-row">
              <div class="mt-appbar-item">
                <button type="button" class="mt-appbar-btn" data-action="prev" aria-label="Previous track">
                  ${svgPrev()}
                </button>
                <span class="mt-appbar-label">prev</span>
              </div>
              <div class="mt-appbar-item">
                <button type="button" class="mt-appbar-btn mt-btn-play" data-action="play" aria-label="Play or pause">
                  ${svgPause()}
                </button>
                <span class="mt-appbar-label" data-el="play-label">pause</span>
              </div>
              <div class="mt-appbar-item">
                <button type="button" class="mt-appbar-btn" data-action="next" aria-label="Next track">
                  ${svgNext()}
                </button>
                <span class="mt-appbar-label">next</span>
              </div>
              <button type="button" class="mt-appbar-dots" data-action="toggle-appbar" aria-label="Expand application bar" aria-expanded="false">···</button>
            </div>
            <div class="mt-appbar-menu">
              <button type="button" class="mt-appbar-menu-btn" data-action="menu-shuffle">
                <span>shuffle</span><span data-el="menu-shuffle-val">off</span>
              </button>
              <button type="button" class="mt-appbar-menu-btn" data-action="menu-repeat">
                <span>repeat</span><span data-el="menu-repeat-val">all</span>
              </button>
              <button type="button" class="mt-appbar-menu-btn" data-action="menu-accent">
                <span>cycle system accent</span><span data-el="menu-accent-val">cobalt</span>
              </button>
            </div>
          </div>
        </section>

        <!-- ================= RENDITION 2: LIBRARY & QUEUE (PIVOT HUB) ================= -->
        <section class="mt-panel" data-panel="2" ${activeRendition !== 2 ? 'hidden' : ''}>
          <div class="mt-lib-head">
            <div class="mt-pivot-bar" role="tablist" aria-label="Library Pivot">
              <button type="button" class="mt-pivot-tab" role="tab" data-lib-pivot="songs" aria-selected="true">songs</button>
              <button type="button" class="mt-pivot-tab" role="tab" data-lib-pivot="artists" aria-selected="false">artists</button>
              <button type="button" class="mt-pivot-tab" role="tab" data-lib-pivot="queue" aria-selected="false">queue</button>
            </div>
          </div>

          <!-- Authentic WP8 Light-Fill Search TextBox -->
          <div class="mt-lib-search">
            <div class="mt-input-wrap">
              <input type="text" class="mt-textbox" data-el="search-input" placeholder="search songs, artists, albums" aria-label="Search music library" autocomplete="off" spellcheck="false" />
              <button type="button" class="mt-textbox-clear" data-action="clear-search" aria-label="Clear search">×</button>
            </div>
          </div>

          <!-- Full-Bleed Edge-to-Edge Track List (No Cards!) -->
          <div class="mt-lib-list" data-el="track-list" role="list"></div>
        </section>

        <!-- ================= RENDITION 3: SIGNAL & EQ CONSOLE (LIVE TILE HUB) ================= -->
        <section class="mt-panel" data-panel="3" ${activeRendition !== 3 ? 'hidden' : ''}>
          <div class="mt-panorama-head">
            <h2 class="mt-panorama-title">signal &amp; eq</h2>
            <span class="mt-panorama-peek" aria-hidden="true">output</span>
          </div>

          <div class="mt-sig-body">
            <!-- Crisp Flat Accent-Bar Spectrum Canvas (16 bins) -->
            <div class="mt-sig-canvas-box">
              <canvas class="mt-sig-canvas" data-el="spectrum-canvas" aria-label="16-band audio spectrum"></canvas>
              <span class="mt-sig-canvas-tag" data-el="canvas-tag">FFT 16-BAND · FLAT ACCENT</span>
            </div>

            <!-- 5 Sharp Rectangular Metro EQ Sliders -->
            <div class="mt-eq-list" data-el="eq-list">
              ${initialSnap.eqBands
                .map(
                  (band, i) => `
                  <div class="mt-eq-row">
                    <span class="mt-eq-label">${band.label}</span>
                    <div class="mt-slider-wrap">
                      <input type="range" class="mt-slider" min="-12" max="12" step="0.5" value="${initialSnap.eq[i]}" data-eq-band="${i}" aria-label="${band.label} equalizer band" />
                    </div>
                    <span class="mt-eq-val" data-eq-val="${i}">0.0 dB</span>
                  </div>`
                )
                .join('')}
            </div>

            <!-- Filter Cutoff + Master Volume Rectangular Sliders -->
            <div class="mt-filter-grid">
              <div class="mt-param-item">
                <div class="mt-param-head">
                  <span class="mt-param-name">low-pass filter cutoff</span>
                  <span class="mt-param-readout" data-el="filter-readout">3.6 kHz</span>
                </div>
                <div class="mt-slider-wrap">
                  <input type="range" class="mt-slider" min="0.05" max="1" step="0.01" value="${initialSnap.filterCutoff}" data-el="filter-slider" aria-label="Filter cutoff frequency" />
                </div>
              </div>

              <div class="mt-param-item">
                <div class="mt-param-head">
                  <span class="mt-param-name">master output gain</span>
                  <span class="mt-param-readout" data-el="vol-readout">78%</span>
                </div>
                <div class="mt-slider-wrap">
                  <input type="range" class="mt-slider" min="0" max="1" step="0.01" value="${initialSnap.volume}" data-el="vol-slider" aria-label="Master volume" />
                </div>
              </div>
            </div>

            <!-- Square Live Tile Output Route Selectors -->
            <div>
              <p class="mt-overline" style="margin-bottom:6px;">OUTPUT ROUTE · LIVE TILES</p>
              <div class="mt-route-tiles" role="group" aria-label="Audio output route">
                ${initialSnap.outputRoutes
                  .map(
                    (route, idx) => `
                    <button type="button" class="mt-route-tile mt-tilt" data-route="${route.id}" aria-pressed="${route.id === initialSnap.outputRoute}">
                      <span class="mt-route-code">0${idx + 1}</span>
                      <span class="mt-route-short">${route.short}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>

            <!-- System Accent Switcher + WebAudio Synth ToggleSwitch -->
            <div class="mt-sig-footer">
              <div class="mt-accent-strip" role="group" aria-label="WP8 System Accent">
                ${ACCENTS.map(
                  (a) =>
                    `<button type="button" class="mt-accent-chip mt-tilt" data-accent-pick="${a.id}" style="background:${a.hex}" aria-label="${a.name} accent" aria-pressed="${a.id === activeAccent}"></button>`
                ).join('')}
              </div>

              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:12px;color:var(--mt-fg-subtle);text-transform:lowercase;" data-el="synth-label">synth off</span>
                <button type="button" class="mt-toggle" role="switch" aria-checked="false" aria-label="Enable Web Audio synth" data-el="synth-toggle">
                  <span class="mt-toggle-fill"></span>
                  <span class="mt-toggle-thumb"></span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;

  // ---- DOM References (Cached Once — Never Rebuilt on Tick!) ----
  const root = container.querySelector('.mt-music-root');
  const topDots = root.querySelector('[data-el="top-dots"]');
  const trayFormat = root.querySelector('[data-el="tray-format"]');
  const panels = {
    1: root.querySelector('[data-panel="1"]'),
    2: root.querySelector('[data-panel="2"]'),
    3: root.querySelector('[data-panel="3"]'),
  };

  // Rendition 1 refs
  const coverTile = root.querySelector('[data-el="cover-tile"]');
  const coverArt = root.querySelector('[data-el="cover-art"]');
  const coverNum = root.querySelector('[data-el="cover-num"]');
  const coverLabel = root.querySelector('[data-el="cover-label"]');
  const coverBpm = root.querySelector('[data-el="cover-bpm"]');
  const npArtist = root.querySelector('[data-el="np-artist"]');
  const npTrack = root.querySelector('[data-el="np-track"]');
  const npAlbum = root.querySelector('[data-el="np-album"]');
  const npFormat = root.querySelector('[data-el="np-format"]');
  const npBitrate = root.querySelector('[data-el="np-bitrate"]');
  const npKey = root.querySelector('[data-el="np-key"]');
  const seekTrack = root.querySelector('[data-el="seek-track"]');
  const seekFill = root.querySelector('[data-el="seek-fill"]');
  const seekThumb = root.querySelector('[data-el="seek-thumb"]');
  const timeElapsed = root.querySelector('[data-el="time-elapsed"]');
  const timeDuration = root.querySelector('[data-el="time-duration"]');
  const shuffleBtn = root.querySelector('[data-action="shuffle"]');
  const repeatBtn = root.querySelector('[data-action="repeat"]');
  const synthFlagBtn = root.querySelector('[data-action="synth"]');
  const playBtn = root.querySelector('[data-action="play"]');
  const playLabel = root.querySelector('[data-el="play-label"]');
  const appbarEl = root.querySelector('[data-el="appbar"]');
  const appbarDotsBtn = root.querySelector('[data-action="toggle-appbar"]');
  const menuShuffleVal = root.querySelector('[data-el="menu-shuffle-val"]');
  const menuRepeatVal = root.querySelector('[data-el="menu-repeat-val"]');
  const menuAccentVal = root.querySelector('[data-el="menu-accent-val"]');

  // Rendition 2 refs
  const searchInput = root.querySelector('[data-el="search-input"]');
  const clearSearchBtn = root.querySelector('[data-action="clear-search"]');
  const trackListEl = root.querySelector('[data-el="track-list"]');

  // Rendition 3 refs
  const canvas = root.querySelector('[data-el="spectrum-canvas"]');
  const canvasTag = root.querySelector('[data-el="canvas-tag"]');
  const eqSliders = Array.from(root.querySelectorAll('[data-eq-band]'));
  const eqVals = Array.from(root.querySelectorAll('[data-eq-val]'));
  const filterSlider = root.querySelector('[data-el="filter-slider"]');
  const filterReadout = root.querySelector('[data-el="filter-readout"]');
  const volSlider = root.querySelector('[data-el="vol-slider"]');
  const volReadout = root.querySelector('[data-el="vol-readout"]');
  const routeTiles = Array.from(root.querySelectorAll('[data-route]'));
  const accentChips = Array.from(root.querySelectorAll('[data-accent-pick]'));
  const synthToggle = root.querySelector('[data-el="synth-toggle"]');
  const synthLabel = root.querySelector('[data-el="synth-label"]');

  // Attach 3D tilt-on-press to Live Tiles & Accent Chips
  root.querySelectorAll('.mt-tilt').forEach(attachTilt);

  // ---- Accent Helper ----
  function applyAccent(accentId) {
    const preset = ACCENTS.find((a) => a.id === accentId) || ACCENTS[0];
    activeAccent = preset.id;
    container.dataset.accent = preset.id;
    container.style.setProperty('--mt-accent', preset.hex);
    accentChips.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.accentPick === preset.id));
    });
    if (menuAccentVal) menuAccentVal.textContent = preset.name;
  }

  // ---- Rendition Visibility & Canvas Loop ----
  let rafId = null;
  let destroyed = false;
  const peaks = new Float32Array(16);

  function stopSpectrum() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function drawSpectrumFrame() {
    if (destroyed || activeRendition !== 3) {
      rafId = null;
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.save();
      ctx.scale(dpr, dpr);

      const style = getComputedStyle(container);
      const accentColor = style.getPropertyValue('--mt-accent').trim() || '#1BA1E2';
      const fgColor = style.getPropertyValue('--mt-fg').trim() || '#FFFFFF';
      const chromeColor = style.getPropertyValue('--mt-chrome').trim() || '#1F1F1F';
      const inactiveColor = style.getPropertyValue('--mt-inactive').trim() || 'rgba(255,255,255,0.2)';

      // Clear flat digital background
      ctx.fillStyle = chromeColor;
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural baseline grid
      ctx.fillStyle = inactiveColor;
      ctx.fillRect(0, Math.floor(h * 0.5), w, 1);

      const bins = engine.getSpectrumFrame(16);
      const padX = 8;
      const padBottom = 6;
      const topRoom = 18;
      const usableW = Math.max(16, w - padX * 2);
      const usableH = Math.max(12, h - topRoom - padBottom);
      const gap = 3;
      const barW = Math.max(2, Math.floor((usableW - gap * (bins.length - 1)) / bins.length));
      const totalBarSpan = barW * bins.length + gap * (bins.length - 1);
      const startX = Math.floor((w - totalBarSpan) / 2);

      for (let i = 0; i < bins.length; i++) {
        const val = Math.max(0.04, Math.min(1, bins[i] || 0));
        if (val >= peaks[i]) {
          peaks[i] = val;
        } else {
          peaks[i] = Math.max(val, peaks[i] - 0.015);
        }

        const x = startX + i * (barW + gap);
        const barH = Math.max(2, Math.round(val * usableH));
        const y = h - padBottom - barH;

        // Crisp 0px flat accent bar
        ctx.fillStyle = accentColor;
        ctx.fillRect(x, y, barW, barH);

        // Razor-sharp 2px peak hairline
        const peakY = h - padBottom - Math.max(2, Math.round(peaks[i] * usableH)) - 3;
        ctx.fillStyle = fgColor;
        ctx.fillRect(x, Math.max(topRoom - 2, peakY), barW, 2);
      }

      ctx.restore();
    }

    rafId = requestAnimationFrame(drawSpectrumFrame);
  }

  function ensureSpectrumLoop() {
    if (destroyed) return;
    if (activeRendition === 3 && rafId === null) {
      rafId = requestAnimationFrame(drawSpectrumFrame);
    } else if (activeRendition !== 3) {
      stopSpectrum();
    }
  }

  function applyRendition(num) {
    const n = Number(num);
    if (n !== 1 && n !== 2 && n !== 3) return;
    activeRendition = n;
    [1, 2, 3].forEach((k) => {
      panels[k].hidden = k !== activeRendition;
    });
    root.querySelectorAll('[data-rend]').forEach((tab) => {
      tab.setAttribute('aria-selected', String(Number(tab.dataset.rend) === activeRendition));
    });
    ensureSpectrumLoop();
  }

  // ---- Render Track List (Rendition 2) Only When Key Changes ----
  function renderLibraryList(snap) {
    const query = snap.searchQuery.trim();
    const list = snap.filteredTracks;
    const key = `${libPivot}|${query}|${snap.currentIndex}|${list.map((t) => t.id).join(',')}`;

    if (key === lastListKey) {
      // Update playing bars pause class in place without touching DOM structure
      const bars = trackListEl.querySelector('.mt-mini-bars');
      if (bars) {
        bars.classList.toggle('is-paused', !snap.isPlaying);
      }
      return;
    }
    lastListKey = key;

    if (!list.length) {
      trackListEl.innerHTML = `<div class="mt-empty-state">no matching tracks.</div>`;
      return;
    }

    const activeTrackId = snap.track ? snap.track.id : '';
    let html = '';

    if (libPivot === 'artists') {
      const sorted = [...list].sort((a, b) => a.artist.localeCompare(b.artist));
      let currentLetter = '';
      for (const trk of sorted) {
        const letter = (trk.artist[0] || '#').toLowerCase();
        if (letter !== currentLetter) {
          currentLetter = letter;
          html += `
            <div class="mt-letter-marker">
              <span class="mt-letter-tile" aria-hidden="true">${letter}</span>
              <span class="mt-letter-artist">${trk.artist}</span>
            </div>`;
        }
        const origIdx = snap.tracks.findIndex((t) => t.id === trk.id);
        const isCurrent = trk.id === activeTrackId;
        html += renderTrackRowHtml(trk, origIdx, trk.number, isCurrent, snap.isPlaying);
      }
    } else if (libPivot === 'queue') {
      // Reorder starting from currentIndex
      const ordered = [];
      for (let offset = 0; offset < snap.tracks.length; offset++) {
        const idx = (snap.currentIndex + offset) % snap.tracks.length;
        const trk = snap.tracks[idx];
        if (list.some((f) => f.id === trk.id)) {
          ordered.push({ trk, origIdx: idx, pos: offset === 0 ? 'NOW' : `+${offset}` });
        }
      }
      for (const item of ordered) {
        const isCurrent = item.trk.id === activeTrackId;
        html += renderTrackRowHtml(item.trk, item.origIdx, item.pos, isCurrent, snap.isPlaying);
      }
    } else {
      // 'songs'
      for (const trk of list) {
        const origIdx = snap.tracks.findIndex((t) => t.id === trk.id);
        const isCurrent = trk.id === activeTrackId;
        html += renderTrackRowHtml(trk, origIdx, trk.number, isCurrent, snap.isPlaying);
      }
    }

    trackListEl.innerHTML = html;
  }

  function renderTrackRowHtml(trk, origIdx, badgeNum, isCurrent, isPlaying) {
    return `
      <button type="button" class="mt-track-row mt-press-nudge${isCurrent ? ' is-current' : ''}" data-track-idx="${origIdx}" role="listitem" aria-current="${isCurrent ? 'true' : 'false'}">
        <span class="mt-track-num">${badgeNum}</span>
        <span class="mt-track-main">
          <span class="mt-track-title">${trk.title}</span>
          <span class="mt-track-sub">${trk.artist} · ${trk.album}</span>
        </span>
        <span class="mt-track-right">
          ${
            isCurrent
              ? `<span class="mt-mini-bars${isPlaying ? '' : ' is-paused'}" aria-hidden="true"><span></span><span></span><span></span></span>`
              : ''
          }
          <span class="mt-track-dur">${formatTime(trk.durationSec)}</span>
        </span>
      </button>`;
  }

  // ---- Main In-Place State Sync ----
  function syncFromEngine(snap) {
    if (destroyed) return;

    // Follow global engine switches only when they actually change after mount
    if (snap.rendition !== lastEngineRendition) {
      lastEngineRendition = snap.rendition;
      applyRendition(snap.rendition);
    }
    if (snap.themeMode !== lastEngineMode) {
      lastEngineMode = snap.themeMode;
      activeMode = snap.themeMode;
      container.dataset.mode = activeMode === 'light' ? 'light' : 'dark';
    }
    if (snap.simulatedState !== lastEngineSim) {
      lastEngineSim = snap.simulatedState;
      activeSim = snap.simulatedState;
      container.dataset.sim = activeSim;
    }

    const track = snap.track;
    if (!track) return;

    // Top 5-dot traveling bar visibility
    topDots.style.opacity = snap.isPlaying ? '1' : '0.18';
    if (trayFormat) {
      trayFormat.textContent = track.format;
    }

    // ---- Rendition 1 In-Place Updates ----
    if (track.id !== lastCoverTrackId) {
      lastCoverTrackId = track.id;
      coverArt.innerHTML = buildGeometricCoverSvg(track);
      coverNum.textContent = track.number;
      coverBpm.textContent = `${track.bpm} BPM`;
      npArtist.textContent = track.artist;
      npTrack.textContent = track.title;
      npAlbum.textContent = track.album;
      npFormat.textContent = track.format;
      npBitrate.textContent = track.bitrate;
      npKey.textContent = `${track.key} · ${track.bpm} BPM`;
      timeDuration.textContent = formatTime(track.durationSec);
    }

    coverLabel.textContent = coverFlipped ? `${track.key} · ${track.format}` : 'zune live tile';

    const pct = Math.max(0, Math.min(100, snap.progress * 100));
    seekFill.style.width = `${pct.toFixed(2)}%`;
    seekThumb.style.left = `${pct.toFixed(2)}%`;
    seekTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
    timeElapsed.textContent = formatTime(snap.elapsedSec);

    if (lastPlayingState !== snap.isPlaying) {
      lastPlayingState = snap.isPlaying;
      playBtn.innerHTML = snap.isPlaying ? svgPause() : svgPlay();
      playBtn.setAttribute('aria-label', snap.isPlaying ? 'Pause' : 'Play');
      playLabel.textContent = snap.isPlaying ? 'pause' : 'play';
    }

    shuffleBtn.textContent = `shuffle: ${snap.shuffle ? 'on' : 'off'}`;
    shuffleBtn.setAttribute('aria-pressed', String(snap.shuffle));
    menuShuffleVal.textContent = snap.shuffle ? 'on' : 'off';

    repeatBtn.textContent = `repeat: ${snap.repeat}`;
    repeatBtn.setAttribute('aria-pressed', String(snap.repeat !== 'off'));
    menuRepeatVal.textContent = snap.repeat;

    synthFlagBtn.textContent = `synth: ${snap.audioEnabled ? 'on' : 'off'}`;
    synthFlagBtn.setAttribute('aria-pressed', String(snap.audioEnabled));

    // ---- Rendition 2 In-Place Updates ----
    if (document.activeElement !== searchInput && searchInput.value !== snap.searchQuery) {
      searchInput.value = snap.searchQuery;
    }
    clearSearchBtn.style.visibility = snap.searchQuery ? 'visible' : 'hidden';
    renderLibraryList(snap);

    // ---- Rendition 3 In-Place Updates ----
    canvasTag.textContent = snap.audioEnabled
      ? `LIVE WEB AUDIO FFT · ${track.format}`
      : `TEMPO-LOCKED FFT · ${track.bpm} BPM`;

    eqSliders.forEach((slider, idx) => {
      const val = snap.eq[idx] ?? 0;
      const pctFill = ((val + 12) / 24) * 100;
      if (document.activeElement !== slider) {
        slider.value = String(val);
      }
      slider.style.setProperty('--mt-fill-pct', `${pctFill.toFixed(1)}%`);
      const sign = val > 0 ? '+' : '';
      eqVals[idx].textContent = `${sign}${val.toFixed(1)} dB`;
    });

    const cutoffPct = ((snap.filterCutoff - 0.05) / 0.95) * 100;
    if (document.activeElement !== filterSlider) {
      filterSlider.value = String(snap.filterCutoff);
    }
    filterSlider.style.setProperty('--mt-fill-pct', `${cutoffPct.toFixed(1)}%`);
    const cutoffHz = Math.round(220 + Math.pow(snap.filterCutoff, 2) * 5800);
    filterReadout.textContent = cutoffHz >= 1000 ? `${(cutoffHz / 1000).toFixed(1)} kHz` : `${cutoffHz} Hz`;

    const volPct = Math.round(snap.volume * 100);
    if (document.activeElement !== volSlider) {
      volSlider.value = String(snap.volume);
    }
    volSlider.style.setProperty('--mt-fill-pct', `${volPct}%`);
    volReadout.textContent = `${volPct}%`;

    routeTiles.forEach((tile) => {
      tile.setAttribute('aria-pressed', String(tile.dataset.route === snap.outputRoute));
    });

    synthToggle.setAttribute('aria-checked', String(snap.audioEnabled));
    synthLabel.textContent = snap.audioEnabled ? 'synth on' : 'synth off';
  }

  // ---- Event Wiring ----

  // Top rendition tabs
  root.querySelectorAll('[data-rend]').forEach((tab) => {
    tab.addEventListener('click', () => {
      applyRendition(Number(tab.dataset.rend));
    });
  });

  // Live Tile cover click flips tile caption telemetry
  const toggleCoverInfo = () => {
    coverFlipped = !coverFlipped;
    syncFromEngine(engine.getState());
  };
  coverTile.addEventListener('click', toggleCoverInfo);
  coverTile.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCoverInfo();
    }
  });

  // Seek bar pointer scrubbing
  let seeking = false;
  const seekFromClientX = (clientX) => {
    const rect = seekTrack.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    engine.seekRatio(ratio);
  };

  seekTrack.addEventListener('pointerdown', (e) => {
    seeking = true;
    seekTrack.setPointerCapture(e.pointerId);
    seekFromClientX(e.clientX);
  });
  seekTrack.addEventListener('pointermove', (e) => {
    if (seeking) seekFromClientX(e.clientX);
  });
  seekTrack.addEventListener('pointerup', (e) => {
    if (seeking) {
      seeking = false;
      try {
        seekTrack.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }
  });
  seekTrack.addEventListener('keydown', (e) => {
    const st = engine.getState();
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      engine.seekRatio(Math.min(1, st.progress + 0.05));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      engine.seekRatio(Math.max(0, st.progress - 0.05));
    }
  });

  // Transport & flags
  root.querySelector('[data-action="prev"]').addEventListener('click', () => engine.prev());
  playBtn.addEventListener('click', () => engine.togglePlay());
  root.querySelector('[data-action="next"]').addEventListener('click', () => engine.next());
  shuffleBtn.addEventListener('click', () => engine.toggleShuffle());
  repeatBtn.addEventListener('click', () => engine.cycleRepeat());
  synthFlagBtn.addEventListener('click', () => engine.toggleAudioSynth());

  // App Bar expand / overflow menu
  appbarDotsBtn.addEventListener('click', () => {
    appbarExpanded = !appbarExpanded;
    appbarEl.classList.toggle('is-expanded', appbarExpanded);
    appbarDotsBtn.setAttribute('aria-expanded', String(appbarExpanded));
  });
  root.querySelector('[data-action="menu-shuffle"]').addEventListener('click', () => engine.toggleShuffle());
  root.querySelector('[data-action="menu-repeat"]').addEventListener('click', () => engine.cycleRepeat());
  root.querySelector('[data-action="menu-accent"]').addEventListener('click', () => {
    const idx = (ACCENTS.findIndex((a) => a.id === activeAccent) + 1) % ACCENTS.length;
    applyAccent(ACCENTS[idx].id);
  });

  // Rendition 2: Pivot tabs + Search + Delegated Track Row Click
  root.querySelectorAll('[data-lib-pivot]').forEach((tab) => {
    tab.addEventListener('click', () => {
      libPivot = tab.dataset.libPivot;
      root.querySelectorAll('[data-lib-pivot]').forEach((t) => {
        t.setAttribute('aria-selected', String(t.dataset.libPivot === libPivot));
      });
      renderLibraryList(engine.getState());
    });
  });

  searchInput.addEventListener('input', () => {
    engine.setSearch(searchInput.value);
  });

  clearSearchBtn.addEventListener('click', () => {
    engine.setSearch('');
    searchInput.value = '';
    searchInput.focus();
  });

  trackListEl.addEventListener('click', (e) => {
    const row = e.target.closest('[data-track-idx]');
    if (!row) return;
    const idx = Number(row.dataset.trackIdx);
    if (!Number.isNaN(idx)) {
      engine.selectTrack(idx);
    }
  });

  // Rendition 3: EQ sliders, Filter, Volume, Output Route Live Tiles, Accent Chips, Synth Toggle
  eqSliders.forEach((slider) => {
    const bandIdx = Number(slider.dataset.eqBand);
    slider.addEventListener('input', () => {
      engine.setEqBand(bandIdx, Number(slider.value));
    });
  });

  filterSlider.addEventListener('input', () => {
    engine.setFilterCutoff(Number(filterSlider.value));
  });

  volSlider.addEventListener('input', () => {
    engine.setVolume(Number(volSlider.value));
  });

  routeTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      engine.setOutputRoute(tile.dataset.route);
    });
  });

  accentChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      applyAccent(chip.dataset.accentPick);
    });
  });

  synthToggle.addEventListener('click', () => {
    engine.toggleAudioSynth();
  });

  // Subscribe to MusicEngine
  applyAccent(activeAccent);
  const unsubscribe = engine.subscribe(syncFromEngine);
  ensureSpectrumLoop();

  return {
    setRendition(num) {
      applyRendition(num);
    },
    setMode(mode) {
      activeMode = mode === 'light' ? 'light' : 'dark';
      container.dataset.mode = activeMode;
    },
    setSimulatedState(st) {
      if (['rest', 'focus', 'active', 'alert'].includes(st)) {
        activeSim = st;
        container.dataset.sim = activeSim;
      }
    },
    destroy() {
      destroyed = true;
      stopSpectrum();
      unsubscribe();
      container.innerHTML = '';
    },
  };
}
