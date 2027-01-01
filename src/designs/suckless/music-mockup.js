/**
 * suckless (dwm / st / dmenu) — 3-Rendition Synchronized Music Player Mockup
 *
 * Rendition 1: Now Playing — dwm/st Master-Stack split + ASCII/block progress + keybinds
 * Rendition 2: Library & Queue — dmenu filter prompt + ultra-dense st table
 * Rendition 3: Signal & EQ Console — tty DSP monitor (20-bin rAF spectrum + 5-band EQ + routes)
 */

import { formatTime } from '../../data/tracks.js';

const BLOCK_GLYPHS = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
const LAYOUT_SYMS = ['>=<', '[]=', '[M]'];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDb(val) {
  const n = Number(val) || 0;
  const sign = n > 0 ? '+' : n < 0 ? '-' : ' ';
  return `${sign}${Math.abs(n).toFixed(1)}dB`;
}

function formatEqBar(db) {
  // 11-char centered meter: [----|----] where center index is '|'
  const half = 5;
  const units = Math.round((Math.max(-12, Math.min(12, db)) / 12) * half);
  let left = '';
  let right = '';
  for (let i = half; i >= 1; i--) {
    left += units <= -i ? '█' : '-';
  }
  for (let i = 1; i <= half; i++) {
    right += units >= i ? '█' : '-';
  }
  return `[${left}|${right}]`;
}

function formatVolBar(vol, width = 8) {
  const filled = Math.round(Math.max(0, Math.min(1, vol)) * width);
  return `[${'█'.repeat(filled)}${'░'.repeat(width - filled)}]`;
}

function formatCutoffHz(norm) {
  const hz = Math.round(220 + Math.pow(Math.max(0.05, Math.min(1, norm)), 2) * 5800);
  return hz >= 1000 ? `${(hz / 1000).toFixed(1)}kHz` : `${hz}Hz`;
}

function shortBandLabel(label) {
  return String(label).replace(/\s+/g, '');
}

export function mountMusicMockup(container, engine, options = {}) {
  if (!container) {
    return {
      setRendition() {},
      setMode() {},
      setSimulatedState() {},
      destroy() {},
    };
  }

  let currentRendition = [1, 2, 3].includes(Number(options.rendition))
    ? Number(options.rendition)
    : engine.getState().rendition || 1;
  let currentMode = options.mode === 'light' || options.mode === 'dark'
    ? options.mode
    : engine.getState().themeMode || 'dark';
  let currentSim = engine.getState().simulatedState || 'rest';
  let layoutIdx = 0;
  let lastState = engine.getState();
  let lastTableSig = '';
  let rafId = null;
  let destroyed = false;
  const peakHold = new Float32Array(20);

  container.setAttribute('data-lang', 'suckless');
  container.setAttribute('data-mode', currentMode);
  container.setAttribute('data-sim', currentSim);

  const eqRowsHtml = lastState.eqBands
    .map(
      (band, i) => `
      <div class="sl-eq-row" data-eq-row="${i}">
        <span class="sl-eq-band">${escapeHtml(shortBandLabel(band.label))}</span>
        <span class="sl-eq-bar" data-eq-bar="${i}" title="Click to set band gain">[-----|-----]</span>
        <span class="sl-eq-val" data-eq-val="${i}">+0.0dB</span>
        <span class="sl-eq-btns">
          <button type="button" class="sl-step-btn" data-eq-dec="${i}" aria-label="Decrease ${escapeHtml(band.label)}">[-]</button>
          <button type="button" class="sl-step-btn" data-eq-inc="${i}" aria-label="Increase ${escapeHtml(band.label)}">[+]</button>
        </span>
      </div>`
    )
    .join('');

  const routeBtnsHtml = lastState.outputRoutes
    .map(
      (r) =>
        `<button type="button" class="sl-btn" data-route="${escapeHtml(r.id)}">[${escapeHtml(r.short)}]</button>`
    )
    .join('');

  container.innerHTML = `
    <div class="sl-app" tabindex="0" data-sim="${escapeHtml(currentSim)}">
      <!-- dwm Single-Row Top Bar -->
      <div class="sl-topbar" role="banner">
        <div class="sl-topbar-left">
          <div class="sl-topbar-tags" role="tablist" aria-label="dwm tags">
            <button type="button" class="sl-bar-tag" data-r="1" role="tab">[1:play]</button>
            <button type="button" class="sl-bar-tag" data-r="2" role="tab">[2:queue]</button>
            <button type="button" class="sl-bar-tag" data-r="3" role="tab">[3:dsp]</button>
          </div>
          <button type="button" class="sl-layout-sym" data-layout title="Cycle dwm layout">&gt;=&lt;</button>
        </div>
        <div class="sl-topbar-right">
          <span class="sl-status-readout" data-top-status>48kHz 24b</span>
          <span class="sl-sim-flag" data-sim-flag>NORM</span>
        </div>
      </div>

      <!-- Urgent Strip (visible when data-sim="alert") -->
      <div class="sl-urgent-strip" role="alert">
        <span>[!URGENT] hw:0,0 buffer xrun · drop 2 frames</span>
        <span>[SIGALRM]</span>
      </div>

      <!-- RENDITION 1: Now Playing (dwm/st Master-Stack) -->
      <div class="sl-view" data-view="1">
        <div class="sl-master-stack">
          <!-- Master Pane -->
          <div class="sl-pane sl-pane-master">
            <div class="sl-pane-hdr">
              <span data-r1-hdr>0:st — mpc status [#01]</span>
              <span data-r1-state>[PLAY]</span>
            </div>
            <div class="sl-meta-table">
              <div class="sl-meta-row">
                <span class="sl-meta-k">TITLE</span>
                <span class="sl-meta-v is-title" data-f-title>—</span>
              </div>
              <div class="sl-meta-row">
                <span class="sl-meta-k">ARTIST</span>
                <span class="sl-meta-v" data-f-artist>—</span>
              </div>
              <div class="sl-meta-row">
                <span class="sl-meta-k">ALBUM</span>
                <span class="sl-meta-v" data-f-album>—</span>
              </div>
              <div class="sl-meta-pair">
                <div class="sl-meta-sub">
                  <span class="sl-meta-k">BPM</span>
                  <span class="sl-meta-v" data-f-bpm>—</span>
                </div>
                <div class="sl-meta-sub">
                  <span class="sl-meta-k">KEY</span>
                  <span class="sl-meta-v" data-f-key>—</span>
                </div>
              </div>
              <div class="sl-meta-pair">
                <div class="sl-meta-sub">
                  <span class="sl-meta-k">CODEC</span>
                  <span class="sl-meta-v" data-f-codec>—</span>
                </div>
                <div class="sl-meta-sub">
                  <span class="sl-meta-k">BITRATE</span>
                  <span class="sl-meta-v" data-f-bitrate>—</span>
                </div>
              </div>
            </div>
            <!-- Clickable Block Progress Bar -->
            <div class="sl-prog-wrap">
              <div class="sl-prog-top">
                <span data-r1-time>00:00 / 00:00</span>
                <span data-r1-rem>-00:00</span>
              </div>
              <button type="button" class="sl-prog-bar-btn" data-seek-bar title="Click to seek">
                <span class="sl-prog-glyphs">[<span class="sl-prog-filled" data-prog-fill></span><span data-prog-empty></span>]</span>
                <span class="sl-prog-pct" data-prog-pct>0%</span>
              </button>
            </div>
          </div>

          <!-- Stack Pane -->
          <div class="sl-pane sl-pane-stack">
            <div class="sl-pane-hdr">
              <span>1:transport · keybinds</span>
              <span data-r1-route>USB-DAC</span>
            </div>
            <div class="sl-stack-block">
              <div class="sl-transport-row">
                <button type="button" class="sl-btn" data-cmd="toggle">[spc:pause]</button>
                <button type="button" class="sl-btn" data-cmd="prev">[p:prev]</button>
                <button type="button" class="sl-btn" data-cmd="next">[n:next]</button>
                <button type="button" class="sl-btn" data-cmd="shuffle">[s:shuf]</button>
                <button type="button" class="sl-btn" data-cmd="repeat">[r:all]</button>
              </div>
            </div>
            <div class="sl-stack-block">
              <div class="sl-vol-row">
                <span class="sl-vol-group">
                  <button type="button" class="sl-step-btn" data-vol-delta="-0.05" aria-label="Volume down">[-]</button>
                  <span class="sl-vol-meter" data-vol-meter title="Click to set volume">[vol 78%]</span>
                  <button type="button" class="sl-step-btn" data-vol-delta="0.05" aria-label="Volume up">[+]</button>
                </span>
                <button type="button" class="sl-btn" data-cmd="synth">[snd:off]</button>
              </div>
            </div>
            <div class="sl-stack-block">
              <div class="sl-next-peek">
                <div class="sl-next-line">
                  <span data-r1-next>next&gt; —</span>
                  <span data-r1-next-dur>00:00</span>
                </div>
                <div class="sl-next-line">
                  <span data-r1-tags>tags: —</span>
                  <span data-r1-idx>1/6</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- RENDITION 2: Library & Queue (dmenu + st Table) -->
      <div class="sl-view" data-view="2">
        <div class="sl-dmenu-bar">
          <span class="sl-dmenu-prompt">filter&gt;</span>
          <input
            type="text"
            class="sl-dmenu-input"
            data-search-input
            placeholder="title, artist, tag..."
            aria-label="Filter queue tracks"
            autocomplete="off"
            spellcheck="false"
          />
          <span class="sl-dmenu-count" data-match-count>[6/6]</span>
          <button type="button" class="sl-dmenu-clr" data-search-clr>[clr]</button>
        </div>
        <div class="sl-tbl-head" aria-hidden="true">
          <span>#</span>
          <span>TITLE</span>
          <span>ARTIST</span>
          <span>BPM</span>
          <span>TIME</span>
        </div>
        <div class="sl-tbl-body" data-tbl-body role="listbox" aria-label="Track queue"></div>
        <div class="sl-queue-foot">
          <span data-r2-summary>trk 1/6 · total 00:00</span>
          <span class="sl-vol-group">
            <button type="button" class="sl-btn" data-cmd="prev">[p]</button>
            <button type="button" class="sl-btn" data-cmd="toggle-mini">[spc]</button>
            <button type="button" class="sl-btn" data-cmd="next">[n]</button>
          </span>
        </div>
      </div>

      <!-- RENDITION 3: Signal & EQ Console (tty DSP Monitor) -->
      <div class="sl-view" data-view="3">
        <div class="sl-dsp-layout">
          <!-- Spectrum Monitor Pane -->
          <div class="sl-dsp-meter-pane">
            <div class="sl-pane-hdr">
              <span>0:dsp-fft (20b)</span>
              <span data-dsp-peak>PK -inf dB</span>
            </div>
            <div class="sl-dsp-canvas-wrap">
              <canvas class="sl-dsp-canvas" data-dsp-canvas width="300" height="62"></canvas>
              <div class="sl-dsp-blocks">
                <span class="sl-dsp-glyph-line" data-dsp-glyphs>▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁</span>
                <span data-dsp-state>RUN</span>
              </div>
            </div>
            <div class="sl-dsp-telemetry">
              <span class="sl-dsp-tel-cell" data-dsp-rate>48kHz</span>
              <span class="sl-dsp-tel-cell" data-dsp-bpm>118bpm</span>
              <span class="sl-dsp-tel-cell" data-dsp-vol>VOL 78%</span>
            </div>
          </div>

          <!-- EQ + LPF + Routes Pane -->
          <div class="sl-dsp-ctrl-pane">
            <div class="sl-pane-hdr">
              <span>1:eq-5b · route</span>
              <button type="button" class="sl-step-btn" data-eq-flat>[0dB]</button>
            </div>
            <div class="sl-eq-list">${eqRowsHtml}</div>
            <div class="sl-lpf-row">
              <span>LPF <b data-lpf-val>3.6kHz</b></span>
              <span class="sl-vol-group">
                <button type="button" class="sl-step-btn" data-lpf-delta="-0.08">[-]</button>
                <span class="sl-ascii-bar-track" data-lpf-bar title="Click to set cutoff">[███████░░░]</span>
                <button type="button" class="sl-step-btn" data-lpf-delta="0.08">[+]</button>
              </span>
            </div>
            <div class="sl-route-row">
              <span class="sl-route-btns">${routeBtnsHtml}</span>
              <button type="button" class="sl-btn" data-cmd="synth-dsp">[snd:off]</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Explicit Keybind Strip -->
      <div class="sl-keystrip">
        <span data-keybind-hint><b>[spc]</b>play <b>[p/n]</b>trk <b>[h/l]</b>vol <b>[/]</b>filter <b>[1-3]</b>tag</span>
        <span>0ms</span>
      </div>
    </div>
  `;

  // Cached DOM references (in-place updates, zero focus loss)
  const appEl = container.querySelector('.sl-app');
  const tagBtns = container.querySelectorAll('.sl-bar-tag');
  const layoutBtn = container.querySelector('[data-layout]');
  const topStatusEl = container.querySelector('[data-top-status]');
  const simFlagEl = container.querySelector('[data-sim-flag]');
  const views = {
    1: container.querySelector('[data-view="1"]'),
    2: container.querySelector('[data-view="2"]'),
    3: container.querySelector('[data-view="3"]'),
  };
  const keyHintEl = container.querySelector('[data-keybind-hint]');

  // R1 refs
  const r1HdrEl = container.querySelector('[data-r1-hdr]');
  const r1StateEl = container.querySelector('[data-r1-state]');
  const fTitle = container.querySelector('[data-f-title]');
  const fArtist = container.querySelector('[data-f-artist]');
  const fAlbum = container.querySelector('[data-f-album]');
  const fBpm = container.querySelector('[data-f-bpm]');
  const fKey = container.querySelector('[data-f-key]');
  const fCodec = container.querySelector('[data-f-codec]');
  const fBitrate = container.querySelector('[data-f-bitrate]');
  const r1TimeEl = container.querySelector('[data-r1-time]');
  const r1RemEl = container.querySelector('[data-r1-rem]');
  const seekBarBtn = container.querySelector('[data-seek-bar]');
  const progFillEl = container.querySelector('[data-prog-fill]');
  const progEmptyEl = container.querySelector('[data-prog-empty]');
  const progPctEl = container.querySelector('[data-prog-pct]');
  const r1RouteEl = container.querySelector('[data-r1-route]');
  const toggleBtn = container.querySelector('[data-cmd="toggle"]');
  const shuffleBtn = container.querySelector('[data-cmd="shuffle"]');
  const repeatBtn = container.querySelector('[data-cmd="repeat"]');
  const volMeterEl = container.querySelector('[data-vol-meter]');
  const synthBtn = container.querySelector('[data-cmd="synth"]');
  const r1NextEl = container.querySelector('[data-r1-next]');
  const r1NextDurEl = container.querySelector('[data-r1-next-dur]');
  const r1TagsEl = container.querySelector('[data-r1-tags]');
  const r1IdxEl = container.querySelector('[data-r1-idx]');

  // R2 refs
  const searchInput = container.querySelector('[data-search-input]');
  const matchCountEl = container.querySelector('[data-match-count]');
  const searchClrBtn = container.querySelector('[data-search-clr]');
  const tblBodyEl = container.querySelector('[data-tbl-body]');
  const r2SummaryEl = container.querySelector('[data-r2-summary]');
  const toggleMiniBtn = container.querySelector('[data-cmd="toggle-mini"]');

  // R3 refs
  const dspCanvas = container.querySelector('[data-dsp-canvas]');
  const dspCtx = dspCanvas ? dspCanvas.getContext('2d') : null;
  const dspPeakEl = container.querySelector('[data-dsp-peak]');
  const dspGlyphsEl = container.querySelector('[data-dsp-glyphs]');
  const dspStateEl = container.querySelector('[data-dsp-state]');
  const dspRateEl = container.querySelector('[data-dsp-rate]');
  const dspBpmEl = container.querySelector('[data-dsp-bpm]');
  const dspVolEl = container.querySelector('[data-dsp-vol]');
  const eqBarEls = Array.from(container.querySelectorAll('[data-eq-bar]'));
  const eqValEls = Array.from(container.querySelectorAll('[data-eq-val]'));
  const lpfValEl = container.querySelector('[data-lpf-val]');
  const lpfBarEl = container.querySelector('[data-lpf-bar]');
  const routeBtns = Array.from(container.querySelectorAll('[data-route]'));
  const synthDspBtn = container.querySelector('[data-cmd="synth-dsp"]');

  const KEY_HINTS = {
    1: '<b>[spc]</b>play <b>[p/n]</b>trk <b>[h/l]</b>vol <b>[/]</b>filter <b>[1-3]</b>tag',
    2: '<b>[/]</b>filter <b>[j/k]</b>trk <b>[spc]</b>play <b>[esc]</b>clr <b>[1-3]</b>tag',
    3: '<b>[spc]</b>play <b>[h/l]</b>vol <b>[0]</b>flat <b>[o]</b>route <b>[1-3]</b>tag',
  };

  function applyRenditionUI() {
    tagBtns.forEach((btn) => {
      const r = Number(btn.getAttribute('data-r'));
      const active = r === currentRendition;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(views).forEach(([k, el]) => {
      if (el) el.classList.toggle('is-active', Number(k) === currentRendition);
    });
    if (keyHintEl) {
      keyHintEl.innerHTML = KEY_HINTS[currentRendition] || KEY_HINTS[1];
    }
    if (currentRendition === 3) {
      startSpectrumLoop();
    } else {
      stopSpectrumLoop();
    }
  }

  function applyModeUI() {
    container.setAttribute('data-mode', currentMode);
  }

  function applySimUI() {
    container.setAttribute('data-sim', currentSim);
    appEl.setAttribute('data-sim', currentSim);
    const map = { rest: 'NORM', focus: 'FOC', active: 'ACT', alert: '!ALT' };
    simFlagEl.textContent = map[currentSim] || 'NORM';
  }

  function renderState(state) {
    lastState = state;
    const track = state.track;
    const pct = Math.round(state.progress * 100);
    const volPct = Math.round(state.volume * 100);
    const routeObj =
      state.outputRoutes.find((r) => r.id === state.outputRoute) || state.outputRoutes[0];

    // Top bar status
    const rateLabel = track.format.includes('96')
      ? '96kHz 24b'
      : track.format.includes('44')
        ? '44.1k 16b'
        : '48kHz 24b';
    topStatusEl.textContent = `${state.isPlaying ? '▶' : '❚❚'} ${rateLabel}`;

    // --- Rendition 1 (in-place textContent updates) ---
    r1HdrEl.textContent = `0:st — mpc [#${track.number}]`;
    r1StateEl.textContent = state.isPlaying ? '[PLAY]' : '[PAUS]';
    fTitle.textContent = track.title;
    fArtist.textContent = track.artist;
    fAlbum.textContent = track.album;
    fBpm.textContent = String(track.bpm);
    fKey.textContent = track.key;
    fCodec.textContent = track.format;
    fBitrate.textContent = track.bitrate;

    const remSec = Math.max(0, track.durationSec - state.elapsedSec);
    r1TimeEl.textContent = `${formatTime(state.elapsedSec)} / ${formatTime(track.durationSec)}`;
    r1RemEl.textContent = `-${formatTime(remSec)}`;

    const barCells = 16;
    const filledCells = Math.round(state.progress * barCells);
    progFillEl.textContent = '█'.repeat(Math.max(0, Math.min(barCells, filledCells)));
    progEmptyEl.textContent = '░'.repeat(Math.max(0, barCells - filledCells));
    progPctEl.textContent = `${String(pct).padStart(2, ' ')}%`;

    r1RouteEl.textContent = routeObj ? routeObj.short : 'DAC';

    toggleBtn.textContent = state.isPlaying ? '[spc:pause]' : '[spc:play]';
    toggleBtn.classList.toggle('is-active', state.isPlaying);
    shuffleBtn.textContent = state.shuffle ? '[s:shuf*]' : '[s:shuf]';
    shuffleBtn.classList.toggle('is-active', state.shuffle);
    repeatBtn.textContent = `[r:${state.repeat}]`;
    repeatBtn.classList.toggle('is-active', state.repeat !== 'off');

    const volCells = 6;
    const volFilled = Math.round(Math.max(0, Math.min(1, state.volume)) * volCells);
    volMeterEl.textContent = `[vol ${String(volPct).padStart(2, ' ')}% ${'█'.repeat(volFilled)}${'░'.repeat(volCells - volFilled)}]`;

    const synthLabel = state.audioEnabled ? '[snd:on]' : '[snd:off]';
    synthBtn.textContent = synthLabel;
    synthBtn.classList.toggle('is-active', state.audioEnabled);
    synthDspBtn.textContent = synthLabel;
    synthDspBtn.classList.toggle('is-active', state.audioEnabled);

    const nextIdx = (state.currentIndex + 1) % state.tracks.length;
    const nextTrack = state.tracks[nextIdx];
    r1NextEl.textContent = `next> #${nextTrack.number} ${nextTrack.title}`;
    r1NextDurEl.textContent = formatTime(nextTrack.durationSec);
    r1TagsEl.textContent = `tags: ${track.tags.join(' ')}`;
    r1IdxEl.textContent = `${state.currentIndex + 1}/${state.tracks.length}`;

    // --- Rendition 2 (in-place input preservation + diffed table rebuild) ---
    if (document.activeElement !== searchInput && searchInput.value !== state.searchQuery) {
      searchInput.value = state.searchQuery;
    }
    matchCountEl.textContent = `[${state.filteredTracks.length}/${state.tracks.length}]`;
    toggleMiniBtn.textContent = state.isPlaying ? '[spc:❚❚]' : '[spc:▶]';
    toggleMiniBtn.classList.toggle('is-active', state.isPlaying);

    const totalSec = state.filteredTracks.reduce((acc, t) => acc + t.durationSec, 0);
    r2SummaryEl.textContent = `trk ${state.currentIndex + 1}/${state.tracks.length} · ${formatTime(totalSec)} · ${track.format}`;

    const tableSig = `${state.currentIndex}|${state.searchQuery}|${state.filteredTracks.map((t) => t.id).join(',')}`;
    if (tableSig !== lastTableSig) {
      lastTableSig = tableSig;
      if (state.filteredTracks.length === 0) {
        tblBodyEl.innerHTML = `<div class="sl-tbl-empty">-- 0 matches for "${escapeHtml(state.searchQuery)}" --</div>`;
      } else {
        tblBodyEl.innerHTML = state.filteredTracks
          .map((t) => {
            const realIdx = state.tracks.findIndex((x) => x.id === t.id);
            const active = realIdx === state.currentIndex;
            return `
              <button type="button" class="sl-tbl-row${active ? ' is-active' : ''}" data-track-idx="${realIdx}" role="option" aria-selected="${active}">
                <span>${active ? '>' : escapeHtml(t.number)}</span>
                <span>${escapeHtml(t.title)}</span>
                <span>${escapeHtml(t.artist)}</span>
                <span>${t.bpm}</span>
                <span>${formatTime(t.durationSec)}</span>
              </button>`;
          })
          .join('');
      }
    }

    // --- Rendition 3 (EQ, LPF, routes, static telemetry) ---
    dspStateEl.textContent = state.isPlaying ? 'RUN' : 'IDLE';
    dspRateEl.textContent = rateLabel;
    dspBpmEl.textContent = `${track.bpm}bpm`;
    dspVolEl.textContent = `VOL ${volPct}%`;

    state.eq.forEach((db, idx) => {
      if (eqBarEls[idx]) eqBarEls[idx].textContent = formatEqBar(db);
      if (eqValEls[idx]) eqValEls[idx].textContent = formatDb(db);
    });

    lpfValEl.textContent = formatCutoffHz(state.filterCutoff);
    lpfBarEl.textContent = formatVolBar(state.filterCutoff, 10);

    routeBtns.forEach((btn) => {
      const id = btn.getAttribute('data-route');
      btn.classList.toggle('is-active', id === state.outputRoute);
    });
  }

  // --- Rendition 3 Live rAF Spectrum Renderer ---
  function drawSpectrumFrame() {
    if (destroyed || currentRendition !== 3) {
      rafId = null;
      return;
    }

    const bins = 20;
    const frame = engine.getSpectrumFrame(bins);
    let maxVal = 0;
    let glyphs = '';

    for (let i = 0; i < bins; i++) {
      const v = frame[i] || 0;
      if (v > maxVal) maxVal = v;
      peakHold[i] = v >= peakHold[i] ? v : Math.max(v, peakHold[i] - 0.015);
      const gIdx = Math.max(0, Math.min(7, Math.floor(v * 7.99)));
      glyphs += BLOCK_GLYPHS[gIdx];
    }

    dspGlyphsEl.textContent = glyphs;
    const db = maxVal <= 0.01 ? -60 : Math.round(20 * Math.log10(maxVal) * 10) / 10;
    dspPeakEl.textContent = `PK ${db <= -59 ? '-inf' : db.toFixed(1)}dB`;

    if (dspCtx && dspCanvas) {
      const isLight = currentMode === 'light';
      const w = dspCanvas.width;
      const h = dspCanvas.height;

      // Solid flat tty background
      dspCtx.fillStyle = isLight ? '#f5f5f5' : '#111111';
      dspCtx.fillRect(0, 0, w, h);

      // Crisp 1px horizontal dB guide lines (0dB, -6dB, -12dB)
      dspCtx.fillStyle = isLight ? '#dddddd' : '#2a2a2a';
      dspCtx.fillRect(0, Math.floor(h * 0.25), w, 1);
      dspCtx.fillRect(0, Math.floor(h * 0.5), w, 1);
      dspCtx.fillRect(0, Math.floor(h * 0.75), w, 1);

      const gap = 2;
      const padX = 4;
      const availW = w - padX * 2;
      const colW = Math.max(4, Math.floor((availW - gap * (bins - 1)) / bins));
      const segH = 4;
      const segGap = 1;
      const maxSegs = Math.floor((h - 6) / (segH + segGap));

      for (let i = 0; i < bins; i++) {
        const x = padX + i * (colW + gap);
        const litSegs = Math.max(1, Math.round(frame[i] * maxSegs));

        for (let s = 0; s < litSegs; s++) {
          const y = h - 3 - (s + 1) * (segH + segGap);
          const ratio = (s + 1) / maxSegs;
          if (ratio > 0.9) {
            dspCtx.fillStyle = '#cc3333';
          } else if (ratio > 0.65) {
            dspCtx.fillStyle = isLight ? '#005577' : '#33aacc';
          } else {
            dspCtx.fillStyle = '#005577';
          }
          dspCtx.fillRect(x, y, colW, segH);
        }

        // 1px peak-hold cap
        const pkSeg = Math.max(1, Math.round(peakHold[i] * maxSegs));
        const pkY = h - 3 - pkSeg * (segH + segGap) - 2;
        dspCtx.fillStyle = isLight ? '#222222' : '#eeeeee';
        dspCtx.fillRect(x, Math.max(1, pkY), colW, 2);
      }
    }

    rafId = window.requestAnimationFrame(drawSpectrumFrame);
  }

  function startSpectrumLoop() {
    if (destroyed || rafId !== null || typeof window === 'undefined') return;
    rafId = window.requestAnimationFrame(drawSpectrumFrame);
  }

  function stopSpectrumLoop() {
    if (rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // --- Event Listeners ---
  tagBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = Number(btn.getAttribute('data-r'));
      if (r === 1 || r === 2 || r === 3) {
        currentRendition = r;
        applyRenditionUI();
      }
    });
  });

  layoutBtn.addEventListener('click', () => {
    layoutIdx = (layoutIdx + 1) % LAYOUT_SYMS.length;
    layoutBtn.textContent = LAYOUT_SYMS[layoutIdx];
  });

  // Delegated clicks inside appEl
  appEl.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const cmdBtn = target.closest('[data-cmd]');
    if (cmdBtn) {
      const cmd = cmdBtn.getAttribute('data-cmd');
      if (cmd === 'toggle' || cmd === 'toggle-mini') engine.togglePlay();
      else if (cmd === 'prev') engine.prev();
      else if (cmd === 'next') engine.next();
      else if (cmd === 'shuffle') engine.toggleShuffle();
      else if (cmd === 'repeat') engine.cycleRepeat();
      else if (cmd === 'synth' || cmd === 'synth-dsp') engine.toggleAudioSynth();
      return;
    }

    const volDeltaBtn = target.closest('[data-vol-delta]');
    if (volDeltaBtn) {
      const d = Number(volDeltaBtn.getAttribute('data-vol-delta'));
      engine.setVolume(Math.round((lastState.volume + d) * 100) / 100);
      return;
    }

    const trkRow = target.closest('[data-track-idx]');
    if (trkRow) {
      engine.selectTrack(Number(trkRow.getAttribute('data-track-idx')));
      return;
    }

    const eqDec = target.closest('[data-eq-dec]');
    if (eqDec) {
      const i = Number(eqDec.getAttribute('data-eq-dec'));
      const step = e.shiftKey ? 2.0 : 0.5;
      engine.setEqBand(i, (lastState.eq[i] || 0) - step);
      return;
    }

    const eqInc = target.closest('[data-eq-inc]');
    if (eqInc) {
      const i = Number(eqInc.getAttribute('data-eq-inc'));
      const step = e.shiftKey ? 2.0 : 0.5;
      engine.setEqBand(i, (lastState.eq[i] || 0) + step);
      return;
    }

    const eqBar = target.closest('[data-eq-bar]');
    if (eqBar) {
      const i = Number(eqBar.getAttribute('data-eq-bar'));
      const rect = eqBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      const db = Math.round(((ratio * 24) - 12) * 2) / 2;
      engine.setEqBand(i, db);
      return;
    }

    if (target.closest('[data-eq-flat]')) {
      for (let i = 0; i < lastState.eq.length; i++) {
        engine.setEqBand(i, 0);
      }
      return;
    }

    const lpfDelta = target.closest('[data-lpf-delta]');
    if (lpfDelta) {
      const d = Number(lpfDelta.getAttribute('data-lpf-delta'));
      engine.setFilterCutoff(lastState.filterCutoff + d);
      return;
    }

    const routeBtn = target.closest('[data-route]');
    if (routeBtn) {
      engine.setOutputRoute(routeBtn.getAttribute('data-route'));
      return;
    }
  });

  seekBarBtn.addEventListener('click', (e) => {
    const rect = seekBarBtn.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    engine.seekRatio(ratio);
  });

  volMeterEl.addEventListener('click', (e) => {
    const rect = volMeterEl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    engine.setVolume(Math.round(ratio * 20) / 20);
  });

  lpfBarEl.addEventListener('click', (e) => {
    const rect = lpfBarEl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    engine.setFilterCutoff(Math.max(0.05, ratio));
  });

  searchInput.addEventListener('input', () => {
    engine.setSearch(searchInput.value);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      engine.setSearch('');
      appEl.focus();
      e.stopPropagation();
    } else if (e.key === 'Enter' && lastState.filteredTracks.length > 0) {
      const first = lastState.filteredTracks[0];
      const idx = lastState.tracks.findIndex((t) => t.id === first.id);
      if (idx >= 0) engine.selectTrack(idx);
    }
  });

  searchClrBtn.addEventListener('click', () => {
    searchInput.value = '';
    engine.setSearch('');
    searchInput.focus();
  });

  function onKeyDown(e) {
    if (document.activeElement === searchInput) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    switch (e.key) {
      case ' ':
        e.preventDefault();
        engine.togglePlay();
        break;
      case 'n':
      case 'j':
        e.preventDefault();
        engine.next();
        break;
      case 'p':
      case 'k':
        e.preventDefault();
        engine.prev();
        break;
      case 'h':
      case '-':
        e.preventDefault();
        engine.setVolume(Math.round((lastState.volume - 0.05) * 100) / 100);
        break;
      case 'l':
      case '+':
      case '=':
        e.preventDefault();
        engine.setVolume(Math.round((lastState.volume + 0.05) * 100) / 100);
        break;
      case 's':
        e.preventDefault();
        engine.toggleShuffle();
        break;
      case 'r':
        e.preventDefault();
        engine.cycleRepeat();
        break;
      case '1':
      case '2':
      case '3':
        e.preventDefault();
        currentRendition = Number(e.key);
        applyRenditionUI();
        break;
      case '/':
        e.preventDefault();
        currentRendition = 2;
        applyRenditionUI();
        searchInput.focus();
        break;
      case '0':
        if (currentRendition === 3) {
          e.preventDefault();
          for (let i = 0; i < lastState.eq.length; i++) engine.setEqBand(i, 0);
        }
        break;
      case 'o':
        if (currentRendition === 3) {
          e.preventDefault();
          const routes = lastState.outputRoutes;
          const idx = routes.findIndex((r) => r.id === lastState.outputRoute);
          const next = routes[(idx + 1) % routes.length];
          if (next) engine.setOutputRoute(next.id);
        }
        break;
      default:
        break;
    }
  }

  appEl.addEventListener('keydown', onKeyDown);

  // Initial sync & subscription
  applyModeUI();
  applySimUI();
  applyRenditionUI();
  const unsubscribe = engine.subscribe(renderState);

  return {
    setRendition(r) {
      const n = Number(r);
      if (n === 1 || n === 2 || n === 3) {
        currentRendition = n;
        applyRenditionUI();
      }
    },
    setMode(m) {
      if (m === 'dark' || m === 'light') {
        currentMode = m;
        applyModeUI();
      }
    },
    setSimulatedState(s) {
      if (['rest', 'focus', 'active', 'alert'].includes(s)) {
        currentSim = s;
        applySimUI();
      }
    },
    destroy() {
      destroyed = true;
      stopSpectrumLoop();
      appEl.removeEventListener('keydown', onKeyDown);
      unsubscribe();
      container.innerHTML = '';
    },
  };
}
