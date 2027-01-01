import { formatTime } from '../../data/tracks.js';

/**
 * DE-CLARUS 3-Rendition Music App Prototype
 * - Persistent top edge-flush dwm telemetry bar (0px top)
 * - Continuous NOS-style morphing command bar (expands rightward + multiline)
 * - 4-tier monochrome-inverted inline token sentences + unified 1em Nerd Font glyphs
 * - Edge-Truth corners + Semantic Vanity Gaps + Dual-Register Latent Materiality
 */
export function mountMusicMockup(container, engine, options = {}) {
  let rendition = options.rendition || 1;
  let mode = options.mode || 'light';
  let field = mode === 'dark' ? 'obsidian' : 'slate';
  let cmdOpen = false;
  let activePane = 'main';
  let rafId = null;

  container.setAttribute('data-lang', 'de-clarus');
  container.setAttribute('data-mode', mode);
  container.setAttribute('data-field', field);

  container.innerHTML = `
    <div class="dc-shell">
      <!-- Persistent Edge-Flush Top Telemetry Bar (0px top) -->
      <div class="dc-topbar">
        <div class="dc-tags">
          <button type="button" class="dc-tag" data-dc-r="1">1·DECK</button>
          <button type="button" class="dc-tag" data-dc-r="2">2·QUEUE</button>
          <button type="button" class="dc-tag" data-dc-r="3">3·SIGNAL</button>
        </div>

        <!-- Continuous NOS-Style Morphing Command Bar -->
        <div class="dc-cmd-wrap">
          <div class="dc-cmd" data-dc-cmd>
            <div class="dc-cmd-head" data-dc-cmd-head>
              <span class="dc-nf">\uf002</span>
              <input class="dc-cmd-input" data-dc-cmd-input type="text" placeholder="CMD" aria-label="DE-CLARUS command and search bar" />
              <span class="dc-tok-dim" style="font-size:10px;" data-dc-cmd-badge>⤢</span>
            </div>
            <div class="dc-cmd-body">
              <div class="dc-cmd-body-inner">
                <div class="dc-cmd-split">
                  <div class="dc-cmd-left">
                    <button type="button" class="dc-cmd-item" data-dc-cmd-act="play"><span>\uf04b toggle play/pause</span><span>SPC</span></button>
                    <button type="button" class="dc-cmd-item" data-dc-cmd-act="next"><span>\uf051 next track</span><span>N</span></button>
                    <button type="button" class="dc-cmd-item" data-dc-cmd-act="audio"><span>\uf028 toggle live synth</span><span data-dc-cmd-audio>OFF</span></button>
                    <button type="button" class="dc-cmd-item" data-dc-cmd-act="cycle-field"><span>\uf185 cycle field tint</span><span data-dc-cmd-field>SLATE</span></button>
                  </div>
                  <div class="dc-cmd-right">
                    <div style="font-family:var(--dc-font-highlight); font-size:16px; font-weight:600; line-height:1.1;" data-dc-cmd-clock>01:05</div>
                    <div data-dc-cmd-track style="font-family:var(--dc-font-ui); font-size:12px;">Dessau Sine Study IV</div>
                    <div class="dc-stream" style="font-size:10px;">
                      <span class="dc-tok-star" data-dc-cmd-bpm>118 BPM</span>
                      <span class="dc-tok-outline" data-dc-cmd-fmt>FLAC 24/48</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- RENDITION 1: NOW PLAYING (Tiled Typographic Stream) -->
      <div class="dc-workspace" data-dc-view="1" style="padding-top:0;">
        <div class="dc-coupled-group">
          <section class="dc-pane dc-flush-t dc-flush-l dc-flush-r is-active" data-dc-pane="main">
            <div class="dc-pane-chrome">
              <span><span class="dc-nf">\uf001</span> STREAM · DECK · ACTIVE SHADOW</span>
              <div class="dc-lights" title="Dormant contextual controls">
                <button type="button" class="dc-light-dot" data-dc-field-cycle title="Cycle field"></button>
                <button type="button" class="dc-light-dot" data-dc-cmd-toggle title="Command bar"></button>
                <button type="button" class="dc-light-dot is-close" data-dc-act="play" title="Pause"></button>
              </div>
            </div>

            <!-- Inline Token Telemetry Sentence -->
            <div class="dc-stream" style="margin-bottom:10px;">
              <span class="dc-tok-fill" data-dc-r1-num>01</span>
              <span class="dc-tok-outline" data-dc-r1-fmt>FLAC 24/48</span>
              <span class="dc-tok-star" data-dc-r1-key>A MIN</span>
              <span class="dc-tok-under" data-dc-r1-time>01:04 / 04:18</span>
            </div>

            <h2 class="dc-title-highlight" data-dc-r1-title>Dessau Sine Study IV</h2>
            <p class="dc-sub-ui" data-dc-r1-sub>Klangwerk 26 · Atelier Geometrie</p>

            <!-- Scrubbable Hairline Timeline -->
            <div class="dc-scrub" data-dc-scrub style="margin:12px 0 10px;" title="Click to seek">
              <div class="dc-scrub-track">
                <div class="dc-scrub-fill" data-dc-scrub-fill style="width:25%;">
                  <span class="dc-scrub-knob"></span>
                </div>
              </div>
            </div>

            <!-- Tactile Inline Token Transport Controls -->
            <div class="dc-stream">
              <button type="button" class="dc-tok-outline" data-dc-act="prev" title="Previous">\uf048</button>
              <button type="button" class="dc-tok-fill is-signal" data-dc-act="play" data-dc-play-pill>\uf04c PAUSE</button>
              <button type="button" class="dc-tok-outline" data-dc-act="next" title="Next">\uf051</button>
              <button type="button" class="dc-tok-outline" data-dc-act="shuffle" data-dc-shuf>SHF</button>
              <button type="button" class="dc-tok-outline" data-dc-act="repeat" data-dc-rep>RPT:ALL</button>
              <span class="dc-gauge" data-dc-vol-gauge title="Click to step volume" style="margin-left:auto;">
                <span class="dc-gauge-bar">
                  <span class="dc-gauge-cap-t"></span>
                  <span class="dc-gauge-stem"></span>
                  <span class="dc-gauge-cap-b"></span>
                  <span class="dc-gauge-ptr" data-dc-vol-ptr style="top:2px;"></span>
                </span>
                <span data-dc-vol-val>78%</span>
              </span>
            </div>
          </section>

          <!-- Coupled Sibling Pane: 0px Seam -->
          <section class="dc-pane dc-flush-l dc-flush-r" data-dc-pane="meta" style="padding:10px 14px;">
            <div class="dc-stream" style="font-size:11px;">
              <span class="dc-tok-dim"><span class="dc-nf">\uf017</span> BPM</span>
              <span class="dc-tok-outline" data-dc-r1-bpm>118</span>
              <span class="dc-tok-dim">RATE</span>
              <span class="dc-tok-bare" data-dc-r1-rate>1411 kbps</span>
              <button type="button" class="dc-tok-outline" data-dc-field-cycle style="margin-left:auto;" data-dc-field-pill>\uf185 SLATE</button>
            </div>
          </section>
        </div>

        <!-- Distinct Context Strip: 10px Semantic Vanity Gap -->
        <section class="dc-pane dc-flush-l dc-flush-r dc-flush-b" data-dc-pane="next" style="padding:10px 14px;">
          <div class="dc-stream" style="font-size:11px;">
            <span class="dc-tok-dim">NEXT UP</span>
            <button type="button" class="dc-tok-outline" data-dc-act="next" data-dc-next-title>02 · Tape Loop 07 (Field) →</button>
          </div>
        </section>
      </div>

      <!-- RENDITION 2: LIBRARY, QUEUE & SEARCH -->
      <div class="dc-workspace" data-dc-view="2" style="display:none; padding-top:0;">
        <section class="dc-pane dc-flush-t dc-flush-l dc-flush-r dc-flush-b is-active" data-dc-pane="queue" style="flex:1;">
          <div class="dc-pane-chrome">
            <span><span class="dc-nf">\uf03a</span> LIBRARY STREAM · <span data-dc-q-count>06</span> TRACKS</span>
            <button type="button" class="dc-tok-outline" style="font-size:10px; padding:0 6px;" data-dc-q-clear>CLR</button>
          </div>

          <div class="dc-stream" style="margin-bottom:10px;">
            <span class="dc-nf">\uf002</span>
            <input
              type="text"
              class="dc-cmd-input"
              data-dc-search-input
              placeholder="filter tracks, artists, tags..."
              style="border-bottom:1px solid var(--dc-hairline-strong); padding:3px 2px; flex:1;"
              aria-label="Filter library tracks"
            />
          </div>

          <div class="dc-track-list" data-dc-track-list></div>
        </section>
      </div>

      <!-- RENDITION 3: SIGNAL, EQ & TELEMETRY -->
      <div class="dc-workspace" data-dc-view="3" style="display:none; padding-top:0;">
        <section class="dc-pane dc-flush-t dc-flush-l dc-flush-r is-active" data-dc-pane="dsp">
          <div class="dc-pane-chrome">
            <span><span class="dc-nf">\uf1de</span> SIGNAL SCOPE · 16-BAND FFT</span>
            <button type="button" class="dc-tok-outline" style="font-size:10px; padding:0 6px;" data-dc-act="audio" data-dc-r3-synth>SYNTH: OFF</button>
          </div>

          <div class="dc-canvas-well" style="margin-bottom:10px;">
            <canvas class="dc-canvas" data-dc-canvas></canvas>
          </div>

          <div class="dc-eq-grid" data-dc-eq-grid></div>
        </section>

        <!-- Distinct Output Route & Cutoff Pane (10px Vanity Gap) -->
        <section class="dc-pane dc-flush-l dc-flush-r dc-flush-b" data-dc-pane="bus" style="padding:10px 14px;">
          <div class="dc-stream" style="font-size:11px; margin-bottom:8px;">
            <span class="dc-tok-dim">LPF CUTOFF</span>
            <input type="range" min="0.05" max="1" step="0.01" value="0.76" data-dc-cutoff style="flex:1; accent-color:var(--dc-signal);" aria-label="Filter cutoff" />
            <span class="dc-tok-under" data-dc-cutoff-val>76%</span>
          </div>
          <div class="dc-stream" style="font-size:10.5px;" data-dc-routes></div>
        </section>
      </div>
    </div>
  `;

  // Static DOM references (updated in-place so inputs/sliders never lose focus)
  const views = {
    1: container.querySelector('[data-dc-view="1"]'),
    2: container.querySelector('[data-dc-view="2"]'),
    3: container.querySelector('[data-dc-view="3"]'),
  };
  const cmdEl = container.querySelector('[data-dc-cmd]');
  const cmdInput = container.querySelector('[data-dc-cmd-input]');
  const searchInput = container.querySelector('[data-dc-search-input]');
  const trackListEl = container.querySelector('[data-dc-track-list]');
  const eqGridEl = container.querySelector('[data-dc-eq-grid]');
  const routesEl = container.querySelector('[data-dc-routes]');
  const cutoffInput = container.querySelector('[data-dc-cutoff]');
  const canvas = container.querySelector('[data-dc-canvas]');

  // Build EQ controls once (in-place value updates)
  const initSt = engine.getState();
  eqGridEl.innerHTML = initSt.eqBands
    .map(
      (b, idx) => `
      <div class="dc-eq-col">
        <span style="font-size:9.5px; opacity:0.85;" data-dc-eq-db="${idx}">+0.0</span>
        <input type="range" class="dc-eq-range" min="-12" max="12" step="0.5" value="${initSt.eq[idx]}" data-dc-eq-slider="${idx}" aria-label="${b.label} EQ" />
        <span style="font-size:9.5px; font-weight:700;">${b.short}</span>
      </div>`
    )
    .join('');

  eqGridEl.querySelectorAll('[data-dc-eq-slider]').forEach((inp) => {
    inp.addEventListener('input', () => {
      engine.setEqBand(Number(inp.getAttribute('data-dc-eq-slider')), Number(inp.value));
    });
  });

  // Build Output routes once
  routesEl.innerHTML = `<span class="dc-tok-dim">BUS</span>` + initSt.outputRoutes
    .map((r) => `<button type="button" class="dc-tok-outline" data-dc-route="${r.id}">${r.short}</button>`)
    .join('');
  routesEl.querySelectorAll('[data-dc-route]').forEach((b) => {
    b.addEventListener('click', () => engine.setOutputRoute(b.getAttribute('data-dc-route')));
  });

  const fieldOrder = ['slate', 'obsidian', 'paper', 'sage'];
  function applyField(nextField) {
    field = nextField;
    container.setAttribute('data-field', field);
    container.setAttribute('data-mode', field === 'obsidian' || field === 'sage' ? 'dark' : 'light');
    const fp = container.querySelector('[data-dc-field-pill]');
    const cf = container.querySelector('[data-dc-cmd-field]');
    if (fp) fp.textContent = `\uf185 ${field.toUpperCase()}`;
    if (cf) cf.textContent = field.toUpperCase();
  }

  function cycleField() {
    const next = fieldOrder[(fieldOrder.indexOf(field) + 1) % fieldOrder.length];
    applyField(next);
  }

  function setRenditionView(r) {
    rendition = r;
    [1, 2, 3].forEach((n) => {
      if (views[n]) views[n].style.display = n === r ? 'flex' : 'none';
    });
    container.querySelectorAll('[data-dc-r]').forEach((b) => {
      b.classList.toggle('is-active', Number(b.getAttribute('data-dc-r')) === r);
    });
    if (r === 3) startSpectrum();
    else stopSpectrum();
  }

  function setCmdOpen(open) {
    cmdOpen = open;
    cmdEl.classList.toggle('is-open', open);
    const badge = container.querySelector('[data-dc-cmd-badge]');
    if (badge) badge.textContent = open ? 'ESC' : '⤢';
    if (open) cmdInput.focus();
  }

  // Spectrum rAF loop (Rendition 3 only)
  function drawSpectrum() {
    if (!canvas || rendition !== 3) {
      rafId = null;
      return;
    }
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const w = Math.floor(rect.width * dpr);
      const h = Math.floor(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext('2d');
      const cs = getComputedStyle(container);
      const ink = cs.getPropertyValue('--dc-ink').trim() || '#FFFFFF';
      const signal = cs.getPropertyValue('--dc-signal').trim() || '#FF5A00';
      const hairline = cs.getPropertyValue('--dc-hairline').trim() || 'rgba(255,255,255,0.3)';

      ctx.clearRect(0, 0, w, h);
      const bins = engine.getSpectrumFrame(16);
      const pad = 6 * dpr;
      const availW = w - pad * 2;
      const barW = Math.max(4 * dpr, (availW / bins.length) - 4 * dpr);
      const step = availW / bins.length;
      const cutoff = engine.getState().filterCutoff;

      // Baseline rule
      ctx.strokeStyle = hairline;
      ctx.lineWidth = 1 * dpr;
      ctx.beginPath();
      ctx.moveTo(pad, h - pad);
      ctx.lineTo(w - pad, h - pad);
      ctx.stroke();

      bins.forEach((v, i) => {
        const bh = Math.max(3 * dpr, v * (h - pad * 2.4));
        const x = pad + i * step + (step - barW) / 2;
        const y = h - pad - bh;
        const norm = i / (bins.length - 1);
        ctx.fillStyle = norm > cutoff ? hairline : v > 0.78 ? signal : ink;
        // Rounded top pill-bar silhouette
        ctx.fillRect(x, y, barW, bh);
      });
    }
    rafId = requestAnimationFrame(drawSpectrum);
  }

  function startSpectrum() {
    if (!rafId) rafId = requestAnimationFrame(drawSpectrum);
  }
  function stopSpectrum() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // Track list cache key to avoid needless DOM teardown during playback ticks
  let lastListSig = '';
  function syncState(st) {
    const t = st.track;
    const nextTrack = st.tracks[(st.currentIndex + 1) % st.tracks.length];

    const setText = (sel, val) => {
      const el = container.querySelector(sel);
      if (el && el.textContent !== val) el.textContent = val;
    };

    setText('[data-dc-r1-num]', t.number);
    setText('[data-dc-r1-fmt]', t.format);
    setText('[data-dc-r1-key]', t.key.toUpperCase());
    setText('[data-dc-r1-time]', `${formatTime(st.elapsedSec)} / ${formatTime(t.durationSec)}`);
    setText('[data-dc-r1-title]', t.title);
    setText('[data-dc-r1-sub]', `${t.artist} · ${t.album}`);
    setText('[data-dc-r1-bpm]', String(t.bpm));
    setText('[data-dc-r1-rate]', t.bitrate);
    setText('[data-dc-next-title]', `${nextTrack.number} · ${nextTrack.title} →`);
    setText('[data-dc-vol-val]', `${Math.round(st.volume * 100)}%`);
    setText('[data-dc-cmd-clock]', formatTime(st.elapsedSec));
    setText('[data-dc-cmd-track]', t.title);
    setText('[data-dc-cmd-bpm]', `${t.bpm} BPM`);
    setText('[data-dc-cmd-fmt]', t.format);
    setText('[data-dc-cmd-audio]', st.audioEnabled ? 'ON' : 'OFF');
    setText('[data-dc-r3-synth]', st.audioEnabled ? 'SYNTH: ON' : 'SYNTH: OFF');

    const playPill = container.querySelector('[data-dc-play-pill]');
    if (playPill) {
      playPill.textContent = st.isPlaying ? '\uf04c PAUSE' : '\uf04b PLAY';
      playPill.classList.toggle('is-signal', st.isPlaying);
    }

    const shuf = container.querySelector('[data-dc-shuf]');
    if (shuf) shuf.classList.toggle('dc-tok-fill', st.shuffle);
    const rep = container.querySelector('[data-dc-rep]');
    if (rep) rep.textContent = `RPT:${st.repeat.toUpperCase()}`;

    const fill = container.querySelector('[data-dc-scrub-fill]');
    if (fill) fill.style.width = `${(st.progress * 100).toFixed(2)}%`;

    const volPtr = container.querySelector('[data-dc-vol-ptr]');
    if (volPtr) volPtr.style.top = `${Math.round((1 - st.volume) * 10)}px`;

    // Sync search input only if not actively focused
    if (searchInput && document.activeElement !== searchInput && searchInput.value !== st.searchQuery) {
      searchInput.value = st.searchQuery;
    }

    // Update track list only when filtered IDs or active track changes
    const sig = `${st.currentIndex}|${st.filteredTracks.map((x) => x.id).join(',')}`;
    if (sig !== lastListSig) {
      lastListSig = sig;
      setText('[data-dc-q-count]', String(st.filteredTracks.length).padStart(2, '0'));
      trackListEl.innerHTML = st.filteredTracks
        .map((tr) => {
          const origIdx = st.tracks.findIndex((x) => x.id === tr.id);
          const isCurr = origIdx === st.currentIndex;
          return `
            <button type="button" class="dc-track-row ${isCurr ? 'is-current' : ''}" data-dc-play-idx="${origIdx}">
              <span class="${isCurr ? 'dc-tok-fill is-signal' : 'dc-tok-outline'}" style="justify-content:center; padding:0 5px; font-size:10px;">
                ${isCurr ? '\uf04b' : tr.number}
              </span>
              <span style="min-width:0;">
                <div class="dc-track-name">${tr.title}</div>
                <div class="dc-track-meta">${tr.artist} · ${tr.format}</div>
              </span>
              <span class="dc-track-meta">${formatTime(tr.durationSec)}</span>
            </button>
          `;
        })
        .join('');
      trackListEl.querySelectorAll('[data-dc-play-idx]').forEach((row) => {
        row.addEventListener('click', () => engine.selectTrack(Number(row.getAttribute('data-dc-play-idx'))));
      });
    }

    // Sync EQ readouts & sliders
    st.eq.forEach((db, idx) => {
      setText(`[data-dc-eq-db="${idx}"]`, `${db >= 0 ? '+' : ''}${db.toFixed(1)}`);
      const sl = eqGridEl.querySelector(`[data-dc-eq-slider="${idx}"]`);
      if (sl && document.activeElement !== sl && Number(sl.value) !== db) sl.value = String(db);
    });

    if (cutoffInput && document.activeElement !== cutoffInput) cutoffInput.value = String(st.filterCutoff);
    setText('[data-dc-cutoff-val]', `${Math.round(st.filterCutoff * 100)}%`);

    routesEl.querySelectorAll('[data-dc-route]').forEach((b) => {
      const active = b.getAttribute('data-dc-route') === st.outputRoute;
      b.className = active ? 'dc-tok-fill is-signal' : 'dc-tok-outline';
    });
  }

  // Wire interactions
  container.querySelectorAll('[data-dc-r]').forEach((b) => {
    b.addEventListener('click', () => setRenditionView(Number(b.getAttribute('data-dc-r'))));
  });

  container.querySelectorAll('[data-dc-act]').forEach((b) => {
    b.addEventListener('click', () => {
      const act = b.getAttribute('data-dc-act');
      if (act === 'play') engine.togglePlay();
      else if (act === 'next') engine.next();
      else if (act === 'prev') engine.prev();
      else if (act === 'shuffle') engine.toggleShuffle();
      else if (act === 'repeat') engine.cycleRepeat();
      else if (act === 'audio') engine.toggleAudioSynth();
    });
  });

  container.querySelectorAll('[data-dc-field-cycle]').forEach((b) => b.addEventListener('click', cycleField));

  // Active pane focus shadow click transfer
  container.querySelectorAll('[data-dc-pane]').forEach((p) => {
    p.addEventListener('click', (e) => {
      if (e.target.closest('button, input')) return;
      const id = p.getAttribute('data-dc-pane');
      activePane = id;
      container.querySelectorAll('[data-dc-pane]').forEach((x) => x.classList.toggle('is-active', x === p));
    });
  });

  // Timeline scrub click
  container.querySelector('[data-dc-scrub]')?.addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    engine.seekRatio((e.clientX - rect.left) / Math.max(1, rect.width));
  });

  // Volume I◀ inline gauge step
  container.querySelector('[data-dc-vol-gauge]')?.addEventListener('click', () => {
    const cur = engine.getState().volume;
    engine.setVolume(cur >= 0.95 ? 0.25 : +(cur + 0.25).toFixed(2));
  });

  // Search filter
  searchInput?.addEventListener('input', () => engine.setSearch(searchInput.value));
  container.querySelector('[data-dc-q-clear]')?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    engine.setSearch('');
  });

  // Cutoff slider
  cutoffInput?.addEventListener('input', () => engine.setFilterCutoff(Number(cutoffInput.value)));

  // Continuous Morphing Command Bar events
  container.querySelector('[data-dc-cmd-head]')?.addEventListener('click', (e) => {
    if (e.target === cmdInput) {
      if (!cmdOpen) setCmdOpen(true);
    } else {
      setCmdOpen(!cmdOpen);
    }
  });
  container.querySelectorAll('[data-dc-cmd-toggle]').forEach((b) => b.addEventListener('click', () => setCmdOpen(!cmdOpen)));
  cmdInput?.addEventListener('focus', () => { if (!cmdOpen) setCmdOpen(true); });
  cmdInput?.addEventListener('input', () => {
    engine.setSearch(cmdInput.value);
    if (cmdInput.value.trim() && rendition !== 2) setRenditionView(2);
  });
  cmdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setCmdOpen(false);
      cmdInput.blur();
    }
  });
  container.querySelectorAll('[data-dc-cmd-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const a = btn.getAttribute('data-dc-cmd-act');
      if (a === 'play') engine.togglePlay();
      else if (a === 'next') engine.next();
      else if (a === 'audio') engine.toggleAudioSynth();
      else if (a === 'cycle-field') cycleField();
    });
  });

  const unsub = engine.subscribe(syncState);
  setRenditionView(rendition);

  return {
    setRendition(r) {
      setRenditionView(Number(r));
    },
    setMode(nextMode) {
      mode = nextMode;
      applyField(nextMode === 'dark' ? 'obsidian' : 'slate');
    },
    setSimulatedState(sim) {
      container.setAttribute('data-sim', sim);
    },
    destroy() {
      stopSpectrum();
      unsub();
    },
  };
}
