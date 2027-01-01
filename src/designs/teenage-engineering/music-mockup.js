import { formatTime } from '../../data/tracks.js';

/**
 * Teenage Engineering — OP-AUDIO FIELD Music Mockup
 * Implements all 3 hardware renditions:
 *   1 = Now Playing (Field Deck: Sage LCD waveform + 4 coded encoders + transport keys)
 *   2 = Library & Queue (Tape Reel Index: recessed search + raised tape slots + LEDs)
 *   3 = Signal & EQ Console (Mixer Module: CRT FFT-16 canvas + 5 vertical faders + LPF + output chips)
 */

function cutoffToHz(norm) {
  return Math.round(220 + Math.pow(Math.max(0.05, Math.min(1, norm)), 2) * 5800);
}

function formatHz(hz) {
  return hz >= 1000 ? `${(hz / 1000).toFixed(2)}K` : `${hz}HZ`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function mountMusicMockup(container, engine, options = {}) {
  if (!container || !engine) return null;

  let activeRendition = [1, 2, 3].includes(Number(options.rendition)) ? Number(options.rendition) : 1;
  const showTabs = options.showRenditionTabs !== false;

  container.dataset.lang = 'teenage-engineering';
  if (options.mode === 'dark' || options.mode === 'light') {
    container.dataset.mode = options.mode;
  } else if (!container.dataset.mode) {
    container.dataset.mode = 'light';
  }
  if (!container.dataset.sim) {
    container.dataset.sim = 'rest';
  }

  const initial = engine.getState();

  container.innerHTML = `
    <div class="te-stage">
      <section class="te-device" aria-label="OP-AUDIO FIELD Hardware Player">
        <i class="te-screw te-screw--tl" aria-hidden="true"></i>
        <i class="te-screw te-screw--tr" aria-hidden="true"></i>
        <i class="te-screw te-screw--bl" aria-hidden="true"></i>
        <i class="te-screw te-screw--br" aria-hidden="true"></i>

        <header class="te-header">
          <div class="te-wordmark">
            OP-AUDIO <span class="te-wordmark-sub">FIELD</span>
          </div>
          <div class="te-header-right">
            <span class="te-micro">SN 01-OP</span>
            <span class="te-led-label">
              <i class="te-led is-on" data-ref="pwr-led"></i>
              <span>PWR</span>
            </span>
            <span class="te-speaker-vent te-tex-speaker-vent" aria-hidden="true"></span>
          </div>
        </header>

        <div class="te-stack">
          ${
            showTabs
              ? `
            <nav class="te-modes" aria-label="Device mode" data-ref="rendition-tabs">
              <button type="button" class="te-chip" data-rendition="1">01 DECK<i class="te-chip-dot"></i></button>
              <button type="button" class="te-chip" data-rendition="2">02 REEL<i class="te-chip-dot"></i></button>
              <button type="button" class="te-chip" data-rendition="3">03 MIX<i class="te-chip-dot"></i></button>
            </nav>
          `
              : ''
          }

          <!-- ============================================================
               RENDITION 1: NOW PLAYING — FIELD DECK
               ============================================================ -->
          <div class="te-stack" data-panel="1">
            <div class="te-screen te-screen--lcd te-tex-lcd">
              <div class="te-lcd-top">
                <span data-ref="lcd-tape">TAPE 01/06</span>
                <span data-ref="lcd-spec">118 BPM · A MIN</span>
                <span data-ref="lcd-run">▶ RUN</span>
              </div>
              <canvas class="te-lcd-canvas" data-ref="lcd-canvas" aria-label="Live tape waveform display"></canvas>
              <div class="te-lcd-meta">
                <div class="te-lcd-track">
                  <div class="te-lcd-title" data-ref="lcd-title"></div>
                  <div class="te-lcd-artist" data-ref="lcd-artist"></div>
                </div>
                <div class="te-lcd-timer" data-ref="lcd-timer">00:00 / 00:00</div>
              </div>
              <div class="te-lcd-progress" data-ref="lcd-scrub" role="slider" tabindex="0" aria-label="Track progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="te-lcd-progress-fill" data-ref="lcd-progress-fill"></div>
              </div>
            </div>

            <!-- 4 Color-Coded Interactive Encoders -->
            <div class="te-encoders" aria-label="Color-coded rotary encoders">
              <div class="te-encoder-cell">
                <span class="te-encoder-name"><i class="te-dot te-dot--blue"></i> TRK</span>
                <div class="te-knob-seat">
                  <div class="te-knob" data-encoder="track" role="slider" tabindex="0" aria-label="Track selector encoder" aria-valuemin="1" aria-valuemax="6" aria-valuenow="1" style="--knob-color: var(--te-dot-blue);">
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <span class="te-encoder-val" data-enc-val="track">T01</span>
              </div>

              <div class="te-encoder-cell">
                <span class="te-encoder-name"><i class="te-dot te-dot--amber"></i> LPF</span>
                <div class="te-knob-seat">
                  <div class="te-knob" data-encoder="cutoff" role="slider" tabindex="0" aria-label="Filter cutoff encoder" aria-valuemin="5" aria-valuemax="100" aria-valuenow="76" style="--knob-color: var(--te-dot-amber);">
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <span class="te-encoder-val" data-enc-val="cutoff">3.57K</span>
              </div>

              <div class="te-encoder-cell">
                <span class="te-encoder-name"><i class="te-dot te-dot--gray"></i> VOL</span>
                <div class="te-knob-seat">
                  <div class="te-knob" data-encoder="volume" role="slider" tabindex="0" aria-label="Master volume encoder" aria-valuemin="0" aria-valuemax="100" aria-valuenow="78" style="--knob-color: var(--te-dot-gray);">
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <span class="te-encoder-val" data-enc-val="volume">78%</span>
              </div>

              <div class="te-encoder-cell">
                <span class="te-encoder-name"><i class="te-dot te-dot--orange"></i> SEEK</span>
                <div class="te-knob-seat">
                  <div class="te-knob" data-encoder="seek" role="slider" tabindex="0" aria-label="Tape position encoder" aria-valuemin="0" aria-valuemax="100" aria-valuenow="25" style="--knob-color: var(--te-accent);">
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <span class="te-encoder-val" data-enc-val="seek">25%</span>
              </div>
            </div>

            <!-- Tactile Square Mechanical Transport Keys -->
            <div class="te-transport" aria-label="Transport controls">
              <button type="button" class="te-key" data-act="shuffle" aria-label="Toggle shuffle">
                <i class="te-key-dot"></i>
                <span class="te-key-glyph">⇄</span>
                <span class="te-key-cap">SHF</span>
              </button>
              <button type="button" class="te-key" data-act="prev" aria-label="Previous track">
                <span class="te-key-glyph">⏮</span>
                <span class="te-key-cap">PREV</span>
              </button>
              <button type="button" class="te-key te-key--primary" data-act="play" aria-label="Play or pause">
                <span class="te-key-glyph" data-ref="play-glyph">❚❚</span>
                <span class="te-key-cap" data-ref="play-cap">STOP</span>
              </button>
              <button type="button" class="te-key" data-act="next" aria-label="Next track">
                <span class="te-key-glyph">⏭</span>
                <span class="te-key-cap">NEXT</span>
              </button>
              <button type="button" class="te-key" data-act="repeat" aria-label="Cycle repeat mode">
                <i class="te-key-dot"></i>
                <span class="te-key-glyph">↻</span>
                <span class="te-key-cap" data-ref="rpt-cap">ALL</span>
              </button>
              <button type="button" class="te-key" data-act="synth" aria-label="Toggle Web Audio synth">
                <i class="te-key-dot"></i>
                <span class="te-key-glyph">∿</span>
                <span class="te-key-cap" data-ref="synth-cap">MUTE</span>
              </button>
            </div>
          </div>

          <!-- ============================================================
               RENDITION 2: LIBRARY & QUEUE — TAPE REEL INDEX
               ============================================================ -->
          <div class="te-stack te-hidden" data-panel="2">
            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--amber"></i> TAPE REEL INDEX</span>
                <span class="te-micro" data-ref="reel-count">06 / 06 REELS</span>
              </div>
              <div class="te-field-wrap">
                <input
                  type="search"
                  class="te-field"
                  data-ref="search-input"
                  placeholder="FILTER REEL..."
                  aria-label="Filter tape reel tracks"
                  autocomplete="off"
                />
                <button type="button" class="te-btn te-hidden" data-ref="search-clear" style="min-height: 36px; padding: 0 10px; font-size: 10px;">CLR</button>
              </div>
            </div>

            <div class="te-reel-list" data-ref="reel-list" role="list" aria-label="Tape reel tracks"></div>
          </div>

          <!-- ============================================================
               RENDITION 3: SIGNAL & EQ CONSOLE — MIXER MODULE
               ============================================================ -->
          <div class="te-stack te-hidden" data-panel="3">
            <div class="te-screen te-screen--crt te-tex-crt">
              <div class="te-crt-head">
                <span>FFT-16 PHOSPHOR</span>
                <span data-ref="crt-lpf">LPF 3.57KHZ</span>
                <span data-ref="crt-out">USB-DAC</span>
              </div>
              <canvas class="te-crt-canvas" data-ref="crt-canvas" aria-label="Realtime 16-band CRT spectrum analyzer"></canvas>
            </div>

            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--green"></i> 5-BAND PARAMETRIC EQ</span>
                <span class="te-micro">±12.0 DB</span>
              </div>
              <div class="te-fader-bank" data-ref="fader-bank">
                ${initial.eqBands
                  .map(
                    (band, idx) => `
                  <div class="te-fader-ch" data-band-idx="${idx}">
                    <span class="te-fader-db" data-fader-db="${idx}">+0.0</span>
                    <div
                      class="te-fader-track"
                      data-fader-track="${idx}"
                      role="slider"
                      tabindex="0"
                      aria-label="${escapeHtml(band.label)} EQ fader"
                      aria-valuemin="-12"
                      aria-valuemax="12"
                      aria-valuenow="${initial.eq[idx] ?? 0}"
                    >
                      <div class="te-fader-slot"></div>
                      <div class="te-fader-thumb" data-fader-thumb="${idx}"></div>
                    </div>
                    <span class="te-fader-lbl">${escapeHtml(band.short)}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--amber"></i> LPF CUTOFF</span>
                <span class="te-micro" data-ref="mix-cutoff-readout">3.57 KHZ</span>
              </div>
              <div class="te-filter-row">
                <span class="te-micro">220HZ</span>
                <input
                  type="range"
                  class="te-range"
                  data-ref="mix-cutoff-slider"
                  min="0.05"
                  max="1"
                  step="0.01"
                  value="${initial.filterCutoff}"
                  aria-label="Low-pass filter cutoff frequency"
                />
                <span class="te-micro">6.0K</span>
              </div>
            </div>

            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--teal"></i> OUTPUT BUS</span>
                <span class="te-micro" data-ref="out-detail">USB-C DAC · 48KHZ</span>
              </div>
              <div class="te-modes" data-ref="output-chips">
                ${initial.outputRoutes
                  .map(
                    (route) => `
                  <button type="button" class="te-chip" data-route="${escapeHtml(route.id)}">
                    ${escapeHtml(route.short)}<i class="te-chip-dot"></i>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>

        <footer class="te-status">
          <span data-ref="status-left">CH 01 · 48.0 KHZ · 24-BIT</span>
          <span data-ref="status-right">OP-AUDIO · SYNC OK</span>
        </footer>
      </section>
    </div>
  `;

  // ---- Cached DOM Refs ----
  const panels = {
    1: container.querySelector('[data-panel="1"]'),
    2: container.querySelector('[data-panel="2"]'),
    3: container.querySelector('[data-panel="3"]'),
  };
  const tabBtns = Array.from(container.querySelectorAll('[data-rendition]'));

  // Rendition 1 refs
  const lcdTape = container.querySelector('[data-ref="lcd-tape"]');
  const lcdSpec = container.querySelector('[data-ref="lcd-spec"]');
  const lcdRun = container.querySelector('[data-ref="lcd-run"]');
  const lcdCanvas = container.querySelector('[data-ref="lcd-canvas"]');
  const lcdTitle = container.querySelector('[data-ref="lcd-title"]');
  const lcdArtist = container.querySelector('[data-ref="lcd-artist"]');
  const lcdTimer = container.querySelector('[data-ref="lcd-timer"]');
  const lcdScrub = container.querySelector('[data-ref="lcd-scrub"]');
  const lcdProgressFill = container.querySelector('[data-ref="lcd-progress-fill"]');

  const encKnobs = {
    track: container.querySelector('[data-encoder="track"]'),
    cutoff: container.querySelector('[data-encoder="cutoff"]'),
    volume: container.querySelector('[data-encoder="volume"]'),
    seek: container.querySelector('[data-encoder="seek"]'),
  };
  const encVals = {
    track: container.querySelector('[data-enc-val="track"]'),
    cutoff: container.querySelector('[data-enc-val="cutoff"]'),
    volume: container.querySelector('[data-enc-val="volume"]'),
    seek: container.querySelector('[data-enc-val="seek"]'),
  };

  const playGlyph = container.querySelector('[data-ref="play-glyph"]');
  const playCap = container.querySelector('[data-ref="play-cap"]');
  const shfBtn = container.querySelector('[data-act="shuffle"]');
  const rptBtn = container.querySelector('[data-act="repeat"]');
  const rptCap = container.querySelector('[data-ref="rpt-cap"]');
  const synthBtn = container.querySelector('[data-act="synth"]');
  const synthCap = container.querySelector('[data-ref="synth-cap"]');

  // Rendition 2 refs
  const reelCount = container.querySelector('[data-ref="reel-count"]');
  const searchInput = container.querySelector('[data-ref="search-input"]');
  const searchClear = container.querySelector('[data-ref="search-clear"]');
  const reelList = container.querySelector('[data-ref="reel-list"]');

  // Rendition 3 refs
  const crtCanvas = container.querySelector('[data-ref="crt-canvas"]');
  const crtLpf = container.querySelector('[data-ref="crt-lpf"]');
  const crtOut = container.querySelector('[data-ref="crt-out"]');
  const faderTracks = Array.from(container.querySelectorAll('[data-fader-track]'));
  const faderThumbs = Array.from(container.querySelectorAll('[data-fader-thumb]'));
  const faderDbs = Array.from(container.querySelectorAll('[data-fader-db]'));
  const mixCutoffSlider = container.querySelector('[data-ref="mix-cutoff-slider"]');
  const mixCutoffReadout = container.querySelector('[data-ref="mix-cutoff-readout"]');
  const outDetail = container.querySelector('[data-ref="out-detail"]');
  const outChips = Array.from(container.querySelectorAll('[data-route]'));

  // Shared status refs
  const statusLeft = container.querySelector('[data-ref="status-left"]');
  const statusRight = container.querySelector('[data-ref="status-right"]');

  // ---- Internal state for in-place DOM diffing & animation ----
  let lastFilteredSignature = '';
  let latestState = initial;
  let rafId = null;
  let destroyed = false;
  const crtPeaks = new Float32Array(16).fill(0.1);

  function syncRenditionVisibility() {
    for (const key of [1, 2, 3]) {
      panels[key].classList.toggle('te-hidden', key !== activeRendition);
    }
    tabBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.rendition) === activeRendition);
    });
    updateStatusFooter(latestState);
    ensureAnimationLoop();
  }

  function updateStatusFooter(st) {
    const ch = String((st.currentIndex ?? 0) + 1).padStart(2, '0');
    const sim = container.dataset.sim || 'rest';
    if (sim === 'alert') {
      statusLeft.textContent = `CH ${ch} · CLIP WARN · OVERLOAD`;
      statusRight.textContent = 'SYNC ERR · CHECK BUS';
      return;
    }
    if (activeRendition === 1) {
      statusLeft.textContent = `CH ${ch} · 48.0 KHZ · 24-BIT`;
      statusRight.textContent = st.isPlaying ? 'TAPE RUN · SYNC OK' : 'TAPE HOLD · STANDBY';
    } else if (activeRendition === 2) {
      statusLeft.textContent = `QUEUE: ${st.shuffle ? 'SHUFFLE' : 'LINEAR'} · RPT ${st.repeat.toUpperCase()}`;
      statusRight.textContent = `ACTIVE REEL ${ch}`;
    } else {
      statusLeft.textContent = 'DSP: 32-BIT FLOAT · THD 0.002%';
      statusRight.textContent = `LPF ${formatHz(cutoffToHz(st.filterCutoff))}`;
    }
  }

  function renderReelSlots(st) {
    const sig = st.filteredTracks.map((t) => t.id).join('|');
    if (sig !== lastFilteredSignature) {
      lastFilteredSignature = sig;
      if (st.filteredTracks.length === 0) {
        reelList.innerHTML = `
          <div class="te-alert-bar">
            <span class="te-led-label"><i class="te-led is-warn"></i> NO MATCHING REELS</span>
            <span class="te-micro">00 FOUND</span>
          </div>
        `;
      } else {
        reelList.innerHTML = st.filteredTracks
          .map((t) => {
            const realIdx = st.tracks.findIndex((item) => item.id === t.id);
            return `
              <button type="button" class="te-tape-slot" data-track-idx="${realIdx}" role="listitem">
                <i class="te-led" data-slot-led></i>
                <span class="te-tape-idx">${escapeHtml(t.number)}</span>
                <span class="te-tape-main">
                  <div class="te-tape-title">${escapeHtml(t.title)}</div>
                  <div class="te-tape-sub">${escapeHtml(t.artist)} · ${escapeHtml(t.album)}</div>
                </span>
                <span class="te-tape-stamps">
                  <span class="te-stamp">${t.bpm} BPM · ${escapeHtml(t.format)}</span>
                  <span class="te-tape-dur">${formatTime(t.durationSec)}</span>
                </span>
              </button>
            `;
          })
          .join('');
      }
    }

    // Update active state & orange LED in-place
    const slots = reelList.querySelectorAll('.te-tape-slot');
    slots.forEach((slot) => {
      const idx = Number(slot.dataset.trackIdx);
      const isCurrent = idx === st.currentIndex;
      slot.classList.toggle('is-active', isCurrent);
      const led = slot.querySelector('[data-slot-led]');
      if (led) {
        led.classList.toggle('is-accent', isCurrent);
      }
    });
  }

  function renderState(st) {
    latestState = st;
    const track = st.track;
    if (!track) return;

    const totalTracks = st.tracks.length;
    const pct = Math.round(st.progress * 100);
    const hz = cutoffToHz(st.filterCutoff);
    const hzStr = formatHz(hz);

    // ---- Rendition 1 In-Place Updates ----
    lcdTape.textContent = `TAPE ${track.number}/${String(totalTracks).padStart(2, '0')}`;
    lcdSpec.textContent = `${track.bpm} BPM · ${track.key.toUpperCase()}`;
    lcdRun.textContent = st.isPlaying ? '▶ RUN' : '❚❚ HOLD';
    lcdTitle.textContent = track.title;
    lcdArtist.textContent = `${track.artist} · ${track.format}`;
    lcdTimer.textContent = `${formatTime(st.elapsedSec)} / ${formatTime(track.durationSec)}`;
    lcdProgressFill.style.width = `${(st.progress * 100).toFixed(2)}%`;
    lcdScrub.setAttribute('aria-valuenow', String(pct));

    // 4 Color-Coded Encoders
    const trackAngle = -125 + (st.currentIndex / Math.max(1, totalTracks - 1)) * 250;
    encKnobs.track.style.setProperty('--angle', `${trackAngle.toFixed(1)}deg`);
    encKnobs.track.setAttribute('aria-valuenow', String(st.currentIndex + 1));
    encVals.track.textContent = `T${track.number}`;

    const cutoffAngle = -135 + ((st.filterCutoff - 0.05) / 0.95) * 270;
    encKnobs.cutoff.style.setProperty('--angle', `${cutoffAngle.toFixed(1)}deg`);
    encKnobs.cutoff.setAttribute('aria-valuenow', String(Math.round(st.filterCutoff * 100)));
    encVals.cutoff.textContent = hzStr;

    const volAngle = -135 + st.volume * 270;
    encKnobs.volume.style.setProperty('--angle', `${volAngle.toFixed(1)}deg`);
    encKnobs.volume.setAttribute('aria-valuenow', String(Math.round(st.volume * 100)));
    encVals.volume.textContent = `${Math.round(st.volume * 100)}%`;

    const seekAngle = -135 + st.progress * 270;
    encKnobs.seek.style.setProperty('--angle', `${seekAngle.toFixed(1)}deg`);
    encKnobs.seek.setAttribute('aria-valuenow', String(pct));
    encVals.seek.textContent = `${pct}%`;

    // Transport keys
    playGlyph.textContent = st.isPlaying ? '❚❚' : '▶';
    playCap.textContent = st.isPlaying ? 'HOLD' : 'PLAY';
    shfBtn.classList.toggle('is-lit', st.shuffle);
    rptBtn.classList.toggle('is-lit', st.repeat !== 'off');
    rptCap.textContent = st.repeat.toUpperCase();
    synthBtn.classList.toggle('is-lit-green', st.audioEnabled);
    synthCap.textContent = st.audioEnabled ? 'TONE' : 'MUTE';

    // ---- Rendition 2 In-Place Updates ----
    reelCount.textContent = `${String(st.filteredTracks.length).padStart(2, '0')} / ${String(totalTracks).padStart(2, '0')} REELS`;
    if (document.activeElement !== searchInput && searchInput.value !== st.searchQuery) {
      searchInput.value = st.searchQuery;
    }
    searchClear.classList.toggle('te-hidden', !st.searchQuery);
    renderReelSlots(st);

    // ---- Rendition 3 In-Place Updates ----
    const activeRoute = st.outputRoutes.find((r) => r.id === st.outputRoute) || st.outputRoutes[0];
    crtLpf.textContent = `LPF ${hzStr}`;
    crtOut.textContent = activeRoute ? activeRoute.short : 'USB-DAC';
    mixCutoffReadout.textContent = `${hz >= 1000 ? (hz / 1000).toFixed(2) + ' KHZ' : hz + ' HZ'}`;
    if (document.activeElement !== mixCutoffSlider) {
      mixCutoffSlider.value = String(st.filterCutoff);
    }
    outDetail.textContent = activeRoute ? activeRoute.label.toUpperCase() : '';

    st.eq.forEach((db, idx) => {
      const norm = (db + 12) / 24; // 0..1
      const thumbPct = 10 + norm * 80; // Keep thumb inside slot ends
      if (faderThumbs[idx]) {
        faderThumbs[idx].style.setProperty('--fader-pct', `${thumbPct.toFixed(1)}%`);
      }
      if (faderDbs[idx]) {
        faderDbs[idx].textContent = `${db >= 0 ? '+' : ''}${db.toFixed(1)}`;
      }
      if (faderTracks[idx]) {
        faderTracks[idx].setAttribute('aria-valuenow', String(db));
      }
    });

    outChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.route === st.outputRoute);
    });

    updateStatusFooter(st);
  }

  // ---- Canvas Visualizers (LCD Waveform + CRT FFT-16 Spectrum) ----
  function resizeCanvasIfNeeded(canvas) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    return { width: rect.width, height: rect.height, dpr };
  }

  function drawLcdWaveform() {
    if (!lcdCanvas || activeRendition !== 1) return;
    const dims = resizeCanvasIfNeeded(lcdCanvas);
    if (!dims) return;

    const ctx = lcdCanvas.getContext('2d');
    const { width: w, height: h, dpr } = dims;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const isDark = container.dataset.mode === 'dark';
    const fg = isDark ? '#9DBE7E' : '#36402B';
    const fgDim = isDark ? 'rgba(157, 190, 126, 0.25)' : 'rgba(54, 64, 43, 0.22)';
    const accent = '#FF5A00';

    // Center tape baseline & tick marks
    const midY = h * 0.5;
    ctx.strokeStyle = fgDim;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(w, midY);
    ctx.stroke();

    // Vertical time ticks
    for (let x = 16; x < w; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, midY - 3);
      ctx.lineTo(x, midY + 3);
      ctx.stroke();
    }

    // Live harmonic waveform bars from engine
    const bins = 28;
    const frame = engine.getSpectrumFrame(bins);
    const playheadX = Math.max(2, Math.min(w - 2, latestState.progress * w));
    const step = w / bins;
    const barW = Math.max(2, step - 3);

    for (let i = 0; i < bins; i++) {
      const x = i * step + 1.5;
      const amp = Math.max(0.08, frame[i]) * (h * 0.42);
      const passed = x <= playheadX;
      ctx.fillStyle = passed ? fg : fgDim;
      ctx.fillRect(x, midY - amp, barW, amp * 2);
    }

    // Playhead cursor line
    ctx.fillStyle = container.dataset.sim === 'alert' ? accent : fg;
    ctx.fillRect(playheadX - 1, 2, 2, h - 4);

    // Mini rotating reel indicator glyph on right edge
    const t = latestState.isPlaying ? performance.now() / 420 : 0;
    const rx = w - 13;
    const ry = 13;
    ctx.strokeStyle = fg;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(rx, ry, 8, 0, Math.PI * 2);
    ctx.stroke();
    for (let s = 0; s < 3; s++) {
      const ang = t + (s * Math.PI * 2) / 3;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + Math.cos(ang) * 6.5, ry + Math.sin(ang) * 6.5);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawCrtSpectrum() {
    if (!crtCanvas || activeRendition !== 3) return;
    const dims = resizeCanvasIfNeeded(crtCanvas);
    if (!dims) return;

    const ctx = crtCanvas.getContext('2d');
    const { width: w, height: h, dpr } = dims;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const isAlert = container.dataset.sim === 'alert';
    const primary = isAlert ? '#FFB000' : '#5BF870';
    const primaryGlow = isAlert ? 'rgba(255, 176, 0, 0.50)' : 'rgba(91, 248, 112, 0.48)';
    const peakCol = '#FFB000';

    // Etched CRT graticule lines
    ctx.strokeStyle = isAlert ? 'rgba(255, 176, 0, 0.14)' : 'rgba(91, 248, 112, 0.12)';
    ctx.lineWidth = 1;
    for (let r = 1; r <= 3; r++) {
      const gy = Math.round((h / 4) * r) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    // LPF cutoff curve overlay
    const cutoffX = Math.max(12, Math.min(w - 6, latestState.filterCutoff * w));
    ctx.strokeStyle = 'rgba(255, 176, 0, 0.45)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(cutoffX, 4);
    ctx.lineTo(cutoffX, h - 4);
    ctx.stroke();
    ctx.setLineDash([]);

    // 16-band segmented phosphor bars + peak hold
    const frame = engine.getSpectrumFrame(16);
    const padX = 6;
    const innerW = w - padX * 2;
    const colW = innerW / 16;
    const barW = Math.max(3, colW - 4);
    const segCount = 12;
    const segGap = 2;
    const usableH = h - 10;
    const segH = Math.max(2, (usableH - segGap * (segCount - 1)) / segCount);

    for (let i = 0; i < 16; i++) {
      const v = frame[i];
      if (v > crtPeaks[i]) {
        crtPeaks[i] = v;
      } else {
        crtPeaks[i] = Math.max(0.05, crtPeaks[i] - 0.012);
      }

      const activeSegs = Math.round(v * segCount);
      const x = padX + i * colW + (colW - barW) / 2;

      for (let s = 0; s < segCount; s++) {
        const y = h - 5 - (s + 1) * segH - s * segGap;
        if (s < activeSegs) {
          const hot = s >= segCount - 2;
          ctx.fillStyle = hot ? peakCol : primary;
          ctx.shadowColor = hot ? 'rgba(255, 176, 0, 0.55)' : primaryGlow;
          ctx.shadowBlur = 6;
          ctx.fillRect(x, y, barW, segH);
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = isAlert ? 'rgba(255, 176, 0, 0.07)' : 'rgba(91, 248, 112, 0.07)';
          ctx.fillRect(x, y, barW, segH);
        }
      }

      // Peak hold tick
      const peakY = h - 5 - Math.min(usableH, crtPeaks[i] * usableH);
      ctx.shadowColor = 'rgba(255, 176, 0, 0.6)';
      ctx.shadowBlur = 5;
      ctx.fillStyle = peakCol;
      ctx.fillRect(x, Math.max(3, peakY - 2), barW, 2);
    }

    ctx.restore();
  }

  function animLoop() {
    if (destroyed) return;
    if (activeRendition === 1) {
      drawLcdWaveform();
    } else if (activeRendition === 3) {
      drawCrtSpectrum();
    } else {
      rafId = null;
      return;
    }
    rafId = window.requestAnimationFrame(animLoop);
  }

  function ensureAnimationLoop() {
    if (destroyed) return;
    if (activeRendition === 1 || activeRendition === 3) {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animLoop);
      }
    } else if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // ---- Interactive Hardware Bindings ----

  // Rendition switcher tabs
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeRendition = Number(btn.dataset.rendition);
      syncRenditionVisibility();
    });
  });

  // LCD waveform & scrub bar click-to-seek
  function bindSeekSurface(el) {
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
      engine.seekRatio(ratio);
    });
  }
  bindSeekSurface(lcdCanvas);
  bindSeekSurface(lcdScrub);
  lcdScrub.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      engine.seekRatio(latestState.progress + 0.05);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      engine.seekRatio(latestState.progress - 0.05);
    }
  });

  // 4 Rotary Encoders (pointer drag + click step + wheel + arrow keys)
  function wireEncoder(knobEl, { getNorm, applyNorm, stepDelta }) {
    let dragging = false;
    let moved = false;
    let startY = 0;
    let startNorm = 0;

    knobEl.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      startY = e.clientY;
      startNorm = getNorm();
      knobEl.setPointerCapture(e.pointerId);
    });

    knobEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = startY - e.clientY;
      if (Math.abs(dy) > 3) moved = true;
      if (moved) {
        applyNorm(Math.max(0, Math.min(1, startNorm + dy / 110)));
      }
    });

    knobEl.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      try { knobEl.releasePointerCapture(e.pointerId); } catch (_) {}
      if (!moved) {
        stepDelta(1);
      }
    });

    knobEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepDelta(1);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepDelta(-1);
      }
    });
  }

  wireEncoder(encKnobs.track, {
    getNorm: () => latestState.currentIndex / Math.max(1, latestState.tracks.length - 1),
    applyNorm: (n) => {
      const idx = Math.round(n * (latestState.tracks.length - 1));
      if (idx !== latestState.currentIndex) engine.selectTrack(idx);
    },
    stepDelta: (dir) => {
      if (dir > 0) engine.next();
      else engine.prev();
    },
  });

  wireEncoder(encKnobs.cutoff, {
    getNorm: () => (latestState.filterCutoff - 0.05) / 0.95,
    applyNorm: (n) => engine.setFilterCutoff(0.05 + n * 0.95),
    stepDelta: (dir) => {
      const next = latestState.filterCutoff + dir * 0.1;
      engine.setFilterCutoff(next > 1 ? 0.15 : next < 0.05 ? 1 : next);
    },
  });

  wireEncoder(encKnobs.volume, {
    getNorm: () => latestState.volume,
    applyNorm: (n) => engine.setVolume(n),
    stepDelta: (dir) => {
      const next = latestState.volume + dir * 0.1;
      engine.setVolume(next > 1 ? 0.2 : next < 0 ? 1 : next);
    },
  });

  wireEncoder(encKnobs.seek, {
    getNorm: () => latestState.progress,
    applyNorm: (n) => engine.seekRatio(n),
    stepDelta: (dir) => engine.seekRatio(Math.max(0, Math.min(1, latestState.progress + dir * 0.08))),
  });

  // Transport buttons
  container.querySelector('[data-act="shuffle"]').addEventListener('click', () => engine.toggleShuffle());
  container.querySelector('[data-act="prev"]').addEventListener('click', () => engine.prev());
  container.querySelector('[data-act="play"]').addEventListener('click', () => engine.togglePlay());
  container.querySelector('[data-act="next"]').addEventListener('click', () => engine.next());
  container.querySelector('[data-act="repeat"]').addEventListener('click', () => engine.cycleRepeat());
  container.querySelector('[data-act="synth"]').addEventListener('click', () => engine.toggleAudioSynth());

  // Rendition 2: Search input + Clear + Track Slot Delegation
  searchInput.addEventListener('input', (e) => {
    engine.setSearch(e.target.value);
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    engine.setSearch('');
    searchInput.focus();
  });

  reelList.addEventListener('click', (e) => {
    const slot = e.target.closest('.te-tape-slot');
    if (!slot) return;
    engine.selectTrack(Number(slot.dataset.trackIdx));
  });

  // Rendition 3: 5 Vertical Hardware Faders
  faderTracks.forEach((trackEl, bandIdx) => {
    let dragging = false;

    function updateFromClientY(clientY) {
      const rect = trackEl.getBoundingClientRect();
      const pad = 8;
      const ratio = 1 - (clientY - (rect.top + pad)) / Math.max(1, rect.height - pad * 2);
      const clamped = Math.max(0, Math.min(1, ratio));
      const db = -12 + clamped * 24;
      engine.setEqBand(bandIdx, db);
    }

    trackEl.addEventListener('pointerdown', (e) => {
      dragging = true;
      trackEl.setPointerCapture(e.pointerId);
      updateFromClientY(e.clientY);
    });

    trackEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientY(e.clientY);
    });

    trackEl.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      try { trackEl.releasePointerCapture(e.pointerId); } catch (_) {}
    });

    trackEl.addEventListener('keydown', (e) => {
      const curr = latestState.eq[bandIdx] || 0;
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        e.preventDefault();
        engine.setEqBand(bandIdx, curr + 1);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault();
        engine.setEqBand(bandIdx, curr - 1);
      }
    });
  });

  // Rendition 3: Filter cutoff slider & output bus selector chips
  mixCutoffSlider.addEventListener('input', (e) => {
    engine.setFilterCutoff(Number(e.target.value));
  });

  outChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      engine.setOutputRoute(chip.dataset.route);
    });
  });

  // Subscribe to shared MusicEngine
  const unsubscribe = engine.subscribe(renderState);
  syncRenditionVisibility();

  return {
    setRendition(r) {
      const n = Number(r);
      if (n === 1 || n === 2 || n === 3) {
        activeRendition = n;
        syncRenditionVisibility();
      }
    },
    setMode(m) {
      if (m === 'dark' || m === 'light') {
        container.dataset.mode = m;
      }
    },
    setSimulatedState(s) {
      if (['rest', 'focus', 'active', 'alert'].includes(s)) {
        container.dataset.sim = s;
        updateStatusFooter(latestState);
      }
    },
    destroy() {
      destroyed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
      container.innerHTML = '';
    },
  };
}
