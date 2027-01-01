import { DESIGNS, DESIGN_MAP } from './designs/index.js';
import { DNA_AXES } from './scripts/design-contract.js';
import { musicEngine } from './scripts/music-engine.js';
import { TRACKS } from './data/tracks.js';

const RADAR_COLORS = {
  nothing: '#D71921',
  'teenage-engineering': '#FF5A00',
  bauhaus: '#1F4A9E',
  suckless: '#005577',
  metro: '#008A00',
  antigravity: '#0284C7',
  'de-clarus': '#5B7A94',
};

let activeCleanup = [];

function cleanupView() {
  for (const fn of activeCleanup) {
    try { fn(); } catch {}
  }
  activeCleanup = [];
}

function toast(msg) {
  const el = document.getElementById('book-copy-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-shown');
  clearTimeout(window.__bookToastTimer);
  window.__bookToastTimer = setTimeout(() => el.classList.remove('is-shown'), 1800);
}
window.__bookToast = toast;

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function bindCopyHex(root) {
  root.querySelectorAll('[data-copy-hex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hex = btn.getAttribute('data-copy-hex');
      if (navigator.clipboard) navigator.clipboard.writeText(hex).catch(() => {});
      toast(`Copied ${hex}`);
    });
  });
}

function renderNav(route) {
  const links = document.querySelectorAll('.book-nav-link[data-route]');
  links.forEach((a) => {
    if (a.getAttribute('data-route') === route) {
      a.setAttribute('aria-current', 'page');
    } else {
      a.removeAttribute('aria-current');
    }
  });
}

function renderCover(main) {
  main.innerHTML = `
    <div class="book-wrap">
      <section class="cover-hero">
        <div>
          <p class="book-kicker">VOL. 01 · COMPARATIVE INTERFACE ARCHIVE &amp; SYNTHESIS LAB</p>
          <h1 class="book-h1">Minimalism with Latent Material Complexity</h1>
          <p class="book-lead">
            Using the future to augment the design of the past. Five canonical design languages—<strong>Nothing OS</strong>,
            <strong>Teenage Engineering</strong>, <strong>Bauhaus</strong>, <strong>suckless</strong>, and <strong>Metro UI</strong>—placed
            side-by-side with a live <strong>6th Column: Antigravity IDE Synthesis Workbench</strong>. Every design system and
            3-rendition JavaScript music mockup is authored independently by its own specialist subagent from measured source specs.
          </p>
          <div class="cover-actions">
            <a href="#/compare" class="book-btn book-btn-primary">Open 6-Column Compare Observatory →</a>
            <a href="#/music" class="book-btn">Launch 3-Rendition Music Studio</a>
            <a href="#/book/nothing" class="book-btn">Start Reading Chapter 01</a>
          </div>
        </div>
        <aside class="colophon-box" aria-label="Edition Colophon">
          <p class="book-kicker" style="margin-bottom:10px;">EDITION COLOPHON</p>
          <div class="colophon-row"><span class="colophon-key">Bundle</span><span class="colophon-val">Standalone Self-Contained HTML</span></div>
          <div class="colophon-row"><span class="colophon-key">Authorship</span><span class="colophon-val">6 Isolated Specialist Subagents</span></div>
          <div class="colophon-row"><span class="colophon-key">Typography</span><span class="colophon-val">Inlined Local SIL OFL Fonts</span></div>
          <div class="colophon-row"><span class="colophon-key">Mockup Engine</span><span class="colophon-val">3 Renditions × 6 Dialects = 18 Views</span></div>
          <div class="colophon-row"><span class="colophon-key">Column 6</span><span class="colophon-val">Antigravity IDE + Live Synthesizer</span></div>
        </aside>
      </section>

      <section class="plates-section">
        <div class="chapter-section-head">
          <div>
            <p class="book-kicker">CHAPTER PLATES · LIVE SPECIMENS</p>
            <h2 class="book-h2">Six Design Languages, Six Independent Artisans</h2>
          </div>
          <p style="font-size:13px; color:var(--book-ink-2); margin:0;">
            Each cover plate renders live with its language’s authentic local fonts, palette, and procedural texture.
          </p>
        </div>

        <div class="plates-grid">
          ${DESIGNS.map((d) => {
            const pal = d.defaultMode === 'light' ? d.colors.light : d.colors.dark;
            const bg = pal[0]?.hex || '#111111';
            const fg = pal.find((c) => /ink|text|fg|foreground/i.test(c.name))?.hex || (d.defaultMode === 'light' ? '#141210' : '#FFFFFF');
            const accent = d.atomic?.palette?.[d.atomic.palette.length - 1] || '#D71921';
            const dotRad = d.id === 'nothing' || d.id === 'teenage-engineering' ? '999px' : '0px';
            return `
              <a href="#/book/${esc(d.id)}" class="plate-card">
                <div class="plate-specimen ${esc(d.atomic?.textureClass || '')}" data-lang="${esc(d.id)}" data-mode="${esc(d.defaultMode || 'dark')}" style="background-color:${esc(bg)}; color:${esc(fg)};">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span style="font-family:${esc(d.atomic?.monoFamily || 'monospace')}; font-size:11px; letter-spacing:0.12em; text-transform:uppercase; opacity:0.8;">
                      CH. 0${d.order} · ${esc(d.era)}
                    </span>
                    <span style="width:10px; height:10px; background:${esc(accent)}; display:inline-block; border-radius:${dotRad};"></span>
                  </div>
                  <div>
                    <div style="font-family:${esc(d.atomic?.typeFamily || 'sans-serif')}; font-weight:${d.atomic?.typeWeight || 600}; font-size:30px; line-height:1.08; letter-spacing:-0.02em;">
                      ${esc(d.atomic?.sampleHeading || d.name)}
                    </div>
                    <div style="font-family:${esc(d.atomic?.monoFamily || 'monospace')}; font-size:11px; margin-top:8px; opacity:0.75;">
                      ${esc(d.typography.display)} / ${esc(d.typography.mono)} · ${esc(d.geometry.grid)}
                    </div>
                  </div>
                </div>
                <div class="plate-meta">
                  <div class="plate-head">
                    <span class="book-h3" style="margin:0;">${esc(d.name)}</span>
                    <span class="plate-agent">${esc(d.authorAgent)}</span>
                  </div>
                  <p style="margin:0; font-size:13px; color:var(--book-ink-2);">${esc(d.tagline)}</p>
                  <div class="plate-swatches">
                    ${(d.atomic?.palette || []).map((hex) => `<span class="plate-swatch" style="background:${esc(hex)};" title="${esc(hex)}"></span>`).join('')}
                  </div>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderChapter(main, slug) {
  const design = DESIGN_MAP[slug] || DESIGNS[0];
  const idx = DESIGNS.findIndex((d) => d.id === design.id);
  const prevDesign = DESIGNS[(idx - 1 + DESIGNS.length) % DESIGNS.length];
  const nextDesign = DESIGNS[(idx + 1) % DESIGNS.length];
  let currentMode = design.defaultMode || 'dark';

  const renderSwatches = (arr) =>
    arr
      .map(
        (c) => `
      <button type="button" class="color-card" data-copy-hex="${esc(c.hex)}">
        <div class="color-chip" style="background:${esc(c.hex)};"></div>
        <div class="color-info">
          <div class="color-name"><span>${esc(c.name)}</span><span class="color-hex">${esc(c.hex)}</span></div>
          <div class="color-hex" style="margin-top:2px; opacity:0.75;">${esc(c.token)}</div>
          <div class="color-role">${esc(c.role)}</div>
        </div>
      </button>`
      )
      .join('');

  main.innerHTML = `
    <div class="book-wrap">
      <header class="chapter-header">
        <div>
          <p class="book-kicker">CHAPTER 0${design.order} · ${esc(design.era)} · AUTHORED BY ${esc(design.authorAgent)}</p>
          <h1 class="book-h1" style="font-family:${esc(design.atomic?.typeFamily || 'inherit')};">${esc(design.name)}</h1>
          <p class="book-lead">${esc(design.tagline)}</p>
          <p style="font-size:13px; color:var(--book-ink-2); margin:10px 0 0;"><strong>Lineage:</strong> ${esc(design.lineage)}</p>
        </div>
        <div class="toolbar-group">
          <button type="button" class="book-btn book-btn-sm" data-chapter-mode="dark">Dark Mode</button>
          <button type="button" class="book-btn book-btn-sm" data-chapter-mode="light">Light Mode</button>
          <a href="#/compare" class="book-btn book-btn-sm book-btn-primary">Compare 6-Col →</a>
        </div>
      </header>

      <section class="chapter-section">
        <div class="chapter-section-head"><div><p class="book-kicker">01 · PHILOSOPHY &amp; GRAMMAR</p><h2 class="book-h2">Core Design Manifesto</h2></div></div>
        <div class="manifesto-list">
          ${design.manifesto
            .map(
              (m, i) => `
            <article class="manifesto-item">
              <p class="book-kicker" style="margin-bottom:4px;">RULE 0${i + 1}</p>
              <h4>${esc(m.title)}</h4>
              <p>${esc(m.body)}</p>
            </article>`
            )
            .join('')}
        </div>
        <div class="forbidden-box">
          <p class="book-kicker" style="margin-bottom:4px;">BANNED ANTI-PATTERNS · NEVER DO</p>
          <ul class="forbidden-list">${design.forbidden.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        </div>
      </section>

      <section class="chapter-section">
        <div class="chapter-section-head">
          <div><p class="book-kicker">02 · CHROMATIC SYSTEM</p><h2 class="book-h2">Color Ladders &amp; Accent Restraint</h2></div>
          <span style="font-family:var(--book-font-mono); font-size:11px; color:var(--book-ink-2);">Click any swatch to copy HEX</span>
        </div>
        <h3 class="book-h3" style="margin-bottom:10px;">Dark Polarity Tokens</h3>
        <div class="swatch-grid" style="margin-bottom:26px;">${renderSwatches(design.colors.dark)}</div>
        <h3 class="book-h3" style="margin-bottom:10px;">Light Polarity Tokens</h3>
        <div class="swatch-grid">${renderSwatches(design.colors.light)}</div>
      </section>

      <section class="chapter-section">
        <div class="chapter-section-head">
          <div><p class="book-kicker">03 · TYPOGRAPHY &amp; TABULAR METRICS</p><h2 class="book-h2">Live Type Scale Specimen</h2></div>
          <div style="font-family:var(--book-font-mono); font-size:11px; color:var(--book-ink-2);">
            Display: ${esc(design.typography.display)} · Body: ${esc(design.typography.primary)} · Mono: ${esc(design.typography.mono)}
          </div>
        </div>
        <p style="font-size:14px; color:var(--book-ink-2); margin:0 0 18px; max-width:72ch;">${esc(design.typography.notes)}</p>
        <div class="type-lab-bar">
          <input id="type-lab-input" class="type-lab-input" type="text" placeholder="Type custom specimen text to test all weights and tracking live..." />
          <button type="button" class="book-btn book-btn-sm" id="type-lab-reset">Reset Samples</button>
        </div>
        <div class="type-scale-list">
          ${design.typography.scale
            .map(
              (row) => `
            <div class="type-row">
              <div class="type-row-meta">
                <strong style="color:var(--book-ink); font-size:12px;">${esc(row.role)}</strong><br/>
                ${esc(row.family)}<br/>
                ${esc(row.size)} · w${row.weight} · trk ${esc(row.tracking)}
              </div>
              <div class="type-row-sample" data-default-sample="${esc(row.sample)}" style="font-family:${esc(row.family)}; font-size:${esc(row.size)}; font-weight:${row.weight}; letter-spacing:${esc(row.tracking)}; text-transform:${esc(row.transform || 'none')}; line-height:1.18; font-variant-numeric:tabular-nums;">
                ${esc(row.sample)}
              </div>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <section class="chapter-section">
        <div class="chapter-section-head"><div><p class="book-kicker">04 · SURFACES, DEPTH &amp; TEXTURES</p><h2 class="book-h2">Procedural Material &amp; Surface Recipes</h2></div></div>
        <div class="texture-grid">
          ${design.textures
            .map(
              (tex) => `
            <article class="texture-card">
              <div class="texture-preview ${esc(tex.className)}" data-lang="${esc(design.id)}" data-mode="${esc(currentMode)}" data-chapter-themed>
                <span style="font-family:var(--book-font-mono); font-size:10px; padding:3px 7px; background:rgba(0,0,0,0.68); color:#fff;">.${esc(tex.className)}</span>
              </div>
              <div class="texture-body">
                <h3 class="book-h3">${esc(tex.name)}</h3>
                <code>${esc(tex.recipe)}</code>
                <p style="margin:6px 0 0; font-size:12px; color:var(--book-ink-2);">${esc(tex.notes)}</p>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="chapter-section">
        <div class="chapter-section-head"><div><p class="book-kicker">05 · SPATIAL GEOMETRY &amp; MOTION GRAMMAR</p><h2 class="book-h2">Grid, Radii, Borders &amp; Kinetic Physics</h2></div></div>
        <div class="chapter-grid-2">
          <div class="manifesto-item">
            <p class="book-kicker">SPATIAL &amp; CORNER RULES</p>
            <p style="margin-bottom:10px;"><strong>Grid:</strong> ${esc(design.geometry.grid)}</p>
            <p style="margin-bottom:10px;"><strong>Borders:</strong> ${esc(design.geometry.borders)}</p>
            <p style="margin-bottom:12px;"><strong>Elevation:</strong> ${esc(design.geometry.elevation)}</p>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${design.geometry.radii
                .map(
                  (r) => `
                <div style="border:1px solid var(--book-rule-strong); padding:8px 10px; font-family:var(--book-font-mono); font-size:11px;">
                  <span style="display:inline-block; width:14px; height:14px; border:2px solid var(--book-ink); border-radius:${esc(r.value)}; vertical-align:middle; margin-right:6px;"></span>
                  <strong>${esc(r.name)}</strong>: ${esc(r.value)} — <span style="color:var(--book-ink-2);">${esc(r.usage)}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>
          <div class="manifesto-item">
            <p class="book-kicker">MOTION &amp; FEEDBACK SPEC</p>
            <p style="margin-bottom:8px;"><strong>Duration:</strong> <code>${esc(design.motion.duration)}</code></p>
            <p style="margin-bottom:8px;"><strong>Easing:</strong> <code>${esc(design.motion.easing)}</code></p>
            <p style="margin-bottom:8px;"><strong>Press Feedback:</strong> ${esc(design.motion.pressFeedback)}</p>
            <p style="margin-bottom:14px;"><strong>Signature Behavior:</strong> ${esc(design.motion.signature)}</p>
            <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px; padding-top:10px; border-top:1px solid var(--book-rule);">
              ${DNA_AXES.map((ax) => `<div style="font-family:var(--book-font-mono); font-size:11px; display:flex; justify-content:space-between;"><span style="color:var(--book-ink-2);">${esc(ax.label)}</span><strong>${design.dnaScores[ax.key]}</strong></div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="chapter-section">
        <div class="chapter-section-head">
          <div><p class="book-kicker">06 · ELEMENT INVENTORY</p><h2 class="book-h2">Interactive UI Primitives &amp; Controls</h2></div>
          <span style="font-family:var(--book-font-mono); font-size:11px; color:var(--book-ink-2);">Mounted live from src/designs/${esc(design.id)}/spec.js</span>
        </div>
        <div class="stage-frame">
          <div id="chapter-primitives-stage" data-lang="${esc(design.id)}" data-mode="${esc(currentMode)}" data-chapter-themed></div>
        </div>
      </section>

      <section class="chapter-section" style="border-bottom:none;">
        <div class="chapter-section-head">
          <div><p class="book-kicker">07 · FUNCTIONAL APPLICATION STUDY</p><h2 class="book-h2">Three-Rendition JS Music App Mockup</h2></div>
          <div class="toolbar-group">
            <button type="button" class="book-btn book-btn-sm is-active" data-ch-rendition="1">01 Now Playing</button>
            <button type="button" class="book-btn book-btn-sm" data-ch-rendition="2">02 Library &amp; Queue</button>
            <button type="button" class="book-btn book-btn-sm" data-ch-rendition="3">03 Signal &amp; EQ</button>
            <button type="button" class="book-btn book-btn-sm" id="chapter-audio-btn">Audio: Muted</button>
          </div>
        </div>
        <div class="stage-frame" style="max-width:780px;">
          <div id="chapter-music-stage" data-lang="${esc(design.id)}" data-mode="${esc(currentMode)}" data-chapter-themed></div>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:40px; padding-top:24px; border-top:1px solid var(--book-rule);">
          <a href="#/book/${esc(prevDesign.id)}" class="book-btn">← Ch. 0${prevDesign.order} ${esc(prevDesign.name)}</a>
          <a href="#/book/${esc(nextDesign.id)}" class="book-btn book-btn-primary">Ch. 0${nextDesign.order} ${esc(nextDesign.name)} →</a>
        </div>
      </section>
    </div>
  `;

  bindCopyHex(main);
  const typeInput = main.querySelector('#type-lab-input');
  const typeReset = main.querySelector('#type-lab-reset');
  const samples = main.querySelectorAll('.type-row-sample');
  typeInput?.addEventListener('input', () => {
    const val = typeInput.value.trim();
    samples.forEach((el) => (el.textContent = val || el.getAttribute('data-default-sample')));
  });
  typeReset?.addEventListener('click', () => {
    typeInput.value = '';
    samples.forEach((el) => (el.textContent = el.getAttribute('data-default-sample')));
  });

  const primStage = main.querySelector('#chapter-primitives-stage');
  const musicStage = main.querySelector('#chapter-music-stage');
  const musicCtrl = design.mountMusicMockup(musicStage, musicEngine, { rendition: 1, mode: currentMode, compact: false });
  if (musicCtrl?.destroy) activeCleanup.push(() => musicCtrl.destroy());

  function applyMode(m) {
    currentMode = m;
    main.querySelectorAll('[data-chapter-themed]').forEach((el) => el.setAttribute('data-mode', m));
    main.querySelectorAll('[data-chapter-mode]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-chapter-mode') === m));
    primStage.innerHTML = '';
    design.mountPrimitives(primStage, { mode: m });
    musicCtrl?.setMode?.(m);
  }
  applyMode(currentMode);

  main.querySelectorAll('[data-chapter-mode]').forEach((b) => b.addEventListener('click', () => applyMode(b.getAttribute('data-chapter-mode'))));
  main.querySelectorAll('[data-ch-rendition]').forEach((b) => {
    b.addEventListener('click', () => {
      main.querySelectorAll('[data-ch-rendition]').forEach((x) => x.classList.toggle('is-active', x === b));
      musicCtrl?.setRendition?.(Number(b.getAttribute('data-ch-rendition')));
    });
  });

  const audioBtn = main.querySelector('#chapter-audio-btn');
  const unsub = musicEngine.subscribe((st) => {
    if (audioBtn) {
      audioBtn.textContent = st.audioEnabled ? 'Audio: Live Synth ON' : 'Audio: Muted';
      audioBtn.classList.toggle('is-active', st.audioEnabled);
    }
  });
  activeCleanup.push(unsub);
  audioBtn?.addEventListener('click', () => musicEngine.toggleAudioSynth());
}

function renderMusicStudio(main) {
  main.innerHTML = `
    <div class="compare-toolbar">
      <div class="compare-toolbar-inner">
        <div class="toolbar-group">
          <span class="toolbar-label">Dialect (1–6):</span>
          ${DESIGNS.map((d) => `<button type="button" class="book-btn book-btn-sm ${d.order === 1 ? 'is-active' : ''}" data-studio-lang="${esc(d.id)}">0${d.order} ${esc(d.shortName)}</button>`).join('')}
        </div>
        <div class="toolbar-group">
          <span class="toolbar-label">Polarity:</span>
          <button type="button" class="book-btn book-btn-sm is-active" data-studio-mode="dark">Dark</button>
          <button type="button" class="book-btn book-btn-sm" data-studio-mode="light">Light</button>
          <button type="button" class="book-btn book-btn-sm" id="studio-play-btn">Pause</button>
          <button type="button" class="book-btn book-btn-sm" id="studio-audio-btn">Audio: Muted</button>
        </div>
      </div>
    </div>
    <div class="book-wrap-wide">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:12px;">
        <div>
          <p class="book-kicker" id="studio-kicker">THREE RENDITIONS · ONE SHARED VANILLA JS ENGINE</p>
          <h1 class="book-h2" id="studio-title" style="font-size:28px;">Nothing OS — 3-Rendition Music App Study</h1>
        </div>
        <a id="studio-chapter-link" href="#/book/nothing" class="book-btn book-btn-sm">Read Full Chapter Spec →</a>
      </div>
      <div class="music-studio-grid">
        <section class="studio-pane"><header class="studio-pane-head"><span>Rendition I · Now Playing / Transport Deck</span><span>[01]</span></header><div class="studio-pane-body"><div id="studio-r1"></div></div></section>
        <section class="studio-pane"><header class="studio-pane-head"><span>Rendition II · Library, Queue &amp; Search</span><span>[02]</span></header><div class="studio-pane-body"><div id="studio-r2"></div></div></section>
        <section class="studio-pane"><header class="studio-pane-head"><span>Rendition III · Signal, EQ &amp; Telemetry</span><span>[03]</span></header><div class="studio-pane-body"><div id="studio-r3"></div></div></section>
      </div>
    </div>
  `;

  let ctrls = [];
  let activeMode = 'dark';
  const r1 = main.querySelector('#studio-r1');
  const r2 = main.querySelector('#studio-r2');
  const r3 = main.querySelector('#studio-r3');
  const titleEl = main.querySelector('#studio-title');
  const kickerEl = main.querySelector('#studio-kicker');
  const linkEl = main.querySelector('#studio-chapter-link');

  function mountStudio(langId, mode) {
    ctrls.forEach((c) => c?.destroy?.());
    ctrls = [];
    activeMode = mode;
    const design = DESIGN_MAP[langId];
    if (!design) return;
    titleEl.textContent = `${design.name} — 3-Rendition Music App Study`;
    kickerEl.textContent = `CH. 0${design.order} · AUTHORED BY ${design.authorAgent.toUpperCase()} · ONE SHARED JS ENGINE`;
    linkEl.setAttribute('href', `#/book/${design.id}`);
    main.querySelectorAll('[data-studio-lang]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-studio-lang') === langId));
    main.querySelectorAll('[data-studio-mode]').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-studio-mode') === mode));

    [{ el: r1, r: 1 }, { el: r2, r: 2 }, { el: r3, r: 3 }].forEach(({ el, r }) => {
      el.innerHTML = '';
      el.setAttribute('data-lang', design.id);
      el.setAttribute('data-mode', mode);
      ctrls.push(design.mountMusicMockup(el, musicEngine, { rendition: r, mode, compact: false }));
    });
  }

  activeCleanup.push(() => ctrls.forEach((c) => c?.destroy?.()));

  main.querySelectorAll('[data-studio-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.getAttribute('data-studio-lang');
      mountStudio(id, DESIGN_MAP[id]?.defaultMode || activeMode);
    });
  });

  main.querySelectorAll('[data-studio-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      const m = b.getAttribute('data-studio-mode');
      activeMode = m;
      main.querySelectorAll('[data-studio-mode]').forEach((x) => x.classList.toggle('is-active', x === b));
      [r1, r2, r3].forEach((el) => el.setAttribute('data-mode', m));
      ctrls.forEach((c) => c?.setMode?.(m));
    });
  });

  const playBtn = main.querySelector('#studio-play-btn');
  const audioBtn = main.querySelector('#studio-audio-btn');
  const unsub = musicEngine.subscribe((st) => {
    if (playBtn) playBtn.textContent = st.isPlaying ? 'Pause' : 'Play';
    if (audioBtn) {
      audioBtn.textContent = st.audioEnabled ? 'Audio: Live Synth ON' : 'Audio: Muted';
      audioBtn.classList.toggle('is-active', st.audioEnabled);
    }
  });
  activeCleanup.push(unsub);
  playBtn?.addEventListener('click', () => musicEngine.togglePlay());
  audioBtn?.addEventListener('click', () => musicEngine.toggleAudioSynth());

  mountStudio(DESIGNS[0].id, DESIGNS[0].defaultMode || 'dark');
}

function renderCompare(main) {
  main.innerHTML = `
    <div class="compare-toolbar">
      <div class="compare-toolbar-inner">
        <div class="toolbar-group">
          <span class="toolbar-label">Rendition:</span>
          <button type="button" class="book-btn book-btn-sm is-active" data-cmp-rendition="1">01 Now Playing</button>
          <button type="button" class="book-btn book-btn-sm" data-cmp-rendition="2">02 Library</button>
          <button type="button" class="book-btn book-btn-sm" data-cmp-rendition="3">03 Signal/EQ</button>
        </div>
        <div class="toolbar-group">
          <span class="toolbar-label">Polarity:</span>
          <button type="button" class="book-btn book-btn-sm is-active" data-cmp-mode="native">Native</button>
          <button type="button" class="book-btn book-btn-sm" data-cmp-mode="dark">All Dark</button>
          <button type="button" class="book-btn book-btn-sm" data-cmp-mode="light">All Light</button>
        </div>
        <div class="toolbar-group">
          <span class="toolbar-label">State:</span>
          <button type="button" class="book-btn book-btn-sm is-active" data-cmp-sim="rest">Rest</button>
          <button type="button" class="book-btn book-btn-sm" data-cmp-sim="focus">Focus</button>
          <button type="button" class="book-btn book-btn-sm" data-cmp-sim="active">Active</button>
          <button type="button" class="book-btn book-btn-sm" data-cmp-sim="alert">Alert</button>
        </div>
        <div class="toolbar-group">
          <span class="toolbar-label">Transport:</span>
          <button type="button" class="book-btn book-btn-sm" id="cmp-play-btn">Pause</button>
          <select id="cmp-track-select" style="padding:5px 8px; font-family:var(--book-font-mono); font-size:11px; border:1px solid var(--book-ink); background:var(--book-surface);">
            ${TRACKS.map((t, i) => `<option value="${i}">${esc(t.number)} · ${esc(t.title)}</option>`).join('')}
          </select>
          <button type="button" class="book-btn book-btn-sm" id="cmp-audio-btn">Audio: Muted</button>
        </div>
      </div>
      <div class="compare-toolbar-inner" style="margin-top:8px; padding-top:8px; border-top:1px solid var(--book-rule);">
        <div class="toolbar-group">
          <span class="toolbar-label">Columns:</span>
          ${DESIGNS.map((d) => `<label style="display:inline-flex; align-items:center; gap:5px; font-family:var(--book-font-mono); font-size:11px; cursor:pointer; padding:2px 6px; border:1px solid var(--book-rule-strong); background:var(--book-surface);"><input type="checkbox" checked data-col-toggle="${esc(d.id)}" /><span>0${d.order} ${esc(d.shortName)}</span></label>`).join('')}
        </div>
        <span style="font-family:var(--book-font-mono); font-size:11px; color:var(--book-ink-2);">Column 06 = Live Antigravity IDE Workbench (switch tabs inside Col 6 for Mixer &amp; Live CSS Editor)</span>
      </div>
    </div>

    <div class="book-wrap-wide">
      <section>
        <div class="chapter-section-head" style="margin-bottom:14px;">
          <div>
            <p class="book-kicker">LAYER 01 · SYNCHRONIZED ROSETTA STONE</p>
            <h1 class="book-h2" style="font-size:26px;">Same Music App Engine, Six Independent Subagent Dialects</h1>
          </div>
          <span style="font-family:var(--book-font-mono); font-size:11px; color:var(--book-ink-2);">Interacting with any column synchronizes playback, track, search, and EQ across all 6 columns.</span>
        </div>

        <div id="rosetta-grid" class="rosetta-grid" style="--visible-cols:6;">
          ${DESIGNS.map(
            (d) => `
            <article class="rosetta-col" data-col-id="${esc(d.id)}">
              <header class="rosetta-col-head">
                <div>
                  <div class="rosetta-col-title"><span>0${d.order}</span><span>${esc(d.shortName)}</span></div>
                  <div class="rosetta-col-sub">${esc(d.authorAgent)}</div>
                </div>
                <a href="#/book/${esc(d.id)}" class="book-btn book-btn-sm" style="padding:3px 7px; font-size:10px;">Book →</a>
              </header>
              <div class="rosetta-col-body">
                <div class="rosetta-mount" data-mount-lang="${esc(d.id)}" data-default-mode="${esc(d.defaultMode || 'dark')}" data-lang="${esc(d.id)}" data-mode="${esc(d.defaultMode || 'dark')}"></div>
              </div>
            </article>`
          ).join('')}
        </div>
      </section>

      <section class="atomic-section">
        <p class="book-kicker">LAYER 02 · ATOMIC SIDE-BY-SIDE STRIPS</p>
        <h2 class="book-h2">Palette, Typography, Material Texture &amp; Control Primitives</h2>

        <div class="atomic-band">
          <div class="atomic-band-head">A · Color Ladder &amp; Signal Accent Budget</div>
          <div class="atomic-row" data-atomic-row>
            ${DESIGNS.map(
              (d) => `
              <div class="atomic-cell" data-col-id="${esc(d.id)}">
                <div style="font-size:12px; font-weight:600; margin-bottom:8px;">0${d.order} ${esc(d.shortName)}</div>
                <div style="display:flex; height:32px; gap:3px; margin-bottom:8px;">
                  ${(d.atomic?.palette || []).map((hex) => `<button type="button" data-copy-hex="${esc(hex)}" title="Copy ${esc(hex)}" style="flex:1; background:${esc(hex)}; border:1px solid rgba(18,18,16,0.18); cursor:pointer; padding:0;"></button>`).join('')}
                </div>
                <div style="font-family:var(--book-font-mono); font-size:10px; color:var(--book-ink-2); display:flex; flex-wrap:wrap; gap:4px 8px;">
                  ${(d.atomic?.palette || []).map((hex) => `<span>${esc(hex)}</span>`).join('')}
                </div>
              </div>`
            ).join('')}
          </div>
        </div>

        <div class="atomic-band">
          <div class="atomic-band-head">B · Typography Voice &amp; Tabular Readout (0123456789 · 48.00 kHz)</div>
          <div class="atomic-row" data-atomic-row>
            ${DESIGNS.map(
              (d) => `
              <div class="atomic-cell" data-col-id="${esc(d.id)}">
                <div style="font-family:${esc(d.atomic?.typeFamily)}; font-weight:${d.atomic?.typeWeight || 600}; font-size:24px; line-height:1.1; margin-bottom:6px;">${esc(d.atomic?.sampleHeading || d.name)}</div>
                <div style="font-family:${esc(d.atomic?.monoFamily)}; font-size:12px; font-variant-numeric:tabular-nums; color:var(--book-ink-2);">0123456789 · 48.00 kHz · -6.0 dB</div>
                <div style="font-family:var(--book-font-mono); font-size:10px; color:var(--book-ink-3); margin-top:6px;">${esc(d.typography.display)} + ${esc(d.typography.mono)}</div>
              </div>`
            ).join('')}
          </div>
        </div>

        <div class="atomic-band">
          <div class="atomic-band-head">C · Signature Surface &amp; Procedural Texture</div>
          <div class="atomic-row" data-atomic-row>
            ${DESIGNS.map(
              (d) => `
              <div class="atomic-cell" data-col-id="${esc(d.id)}">
                <div class="${esc(d.atomic?.textureClass || '')}" data-lang="${esc(d.id)}" data-mode="${esc(d.defaultMode || 'dark')}" style="height:74px; border:1px solid var(--book-rule-strong); margin-bottom:8px; display:flex; align-items:flex-end; padding:6px;">
                  <span style="font-family:var(--book-font-mono); font-size:10px; background:rgba(0,0,0,0.7); color:#fff; padding:2px 6px;">${esc(d.atomic?.textureLabel || d.textures[0]?.name)}</span>
                </div>
                <div style="font-size:11px; color:var(--book-ink-2);">${esc(d.geometry.elevation)}</div>
              </div>`
            ).join('')}
          </div>
        </div>

        <div class="atomic-band">
          <div class="atomic-band-head">D · Corner Geometry, Grid &amp; Motion Grammar</div>
          <div class="atomic-row" data-atomic-row>
            ${DESIGNS.map(
              (d) => `
              <div class="atomic-cell" data-col-id="${esc(d.id)}" style="font-size:12px;">
                <div style="margin-bottom:5px;"><strong>Grid:</strong> ${esc(d.geometry.grid)}</div>
                <div style="margin-bottom:5px;"><strong>Motion:</strong> <code>${esc(d.motion.duration)}</code></div>
                <div style="color:var(--book-ink-2); font-size:11px;">${esc(d.motion.pressFeedback)}</div>
              </div>`
            ).join('')}
          </div>
        </div>
      </section>

      <section class="atomic-section">
        <p class="book-kicker">LAYER 03 · 8-AXIS STRUCTURAL DNA MATRIX</p>
        <h2 class="book-h2">Quantitative Architectural Profile (0–100)</h2>
        <div class="dna-layout">
          <div class="dna-radar-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong style="font-size:13px;">Interactive 8-Axis Radar</strong>
              <span style="font-family:var(--book-font-mono); font-size:10px; color:var(--book-ink-2);">Click legend to isolate</span>
            </div>
            <svg id="dna-radar-svg" viewBox="0 0 540 420" style="width:100%; max-width:440px; display:block; margin:0 auto;"></svg>
            <div id="dna-radar-legend" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:12px; justify-content:center;"></div>
          </div>
          <div class="dna-table-wrap">
            <table class="dna-table">
              <thead><tr><th>Structural Axis</th>${DESIGNS.map((d) => `<th data-col-id="${esc(d.id)}">0${d.order} ${esc(d.shortName)}</th>`).join('')}</tr></thead>
              <tbody>
                ${DNA_AXES.map(
                  (ax) => `
                  <tr>
                    <td><strong>${esc(ax.label)}</strong></td>
                    ${DESIGNS.map((d) => {
                      const val = d.dnaScores[ax.key] ?? 0;
                      const col = d.atomic?.palette?.[d.atomic.palette.length - 1] || '#121210';
                      return `<td data-col-id="${esc(d.id)}"><div class="dna-bar-cell"><div class="dna-bar-track"><div class="dna-bar-fill" style="width:${val}%; background:${esc(col)};"></div></div><span>${val}</span></div></td>`;
                    }).join('')}
                  </tr>`
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `;

  bindCopyHex(main);
  const controllers = new Map();
  const visibleCols = new Set(DESIGNS.map((d) => d.id));

  main.querySelectorAll('.rosetta-mount').forEach((el) => {
    const id = el.getAttribute('data-mount-lang');
    const defMode = el.getAttribute('data-default-mode') || 'dark';
    const d = DESIGN_MAP[id];
    if (!d?.mountMusicMockup) return;
    const ctrl = d.mountMusicMockup(el, musicEngine, { rendition: 1, mode: defMode, compact: true });
    controllers.set(id, { ctrl, el, defMode });
  });
  activeCleanup.push(() => controllers.forEach(({ ctrl }) => ctrl?.destroy?.()));

  main.querySelectorAll('[data-cmp-rendition]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = Number(btn.getAttribute('data-cmp-rendition'));
      main.querySelectorAll('[data-cmp-rendition]').forEach((b) => b.classList.toggle('is-active', b === btn));
      musicEngine.setRendition(r);
      controllers.forEach(({ ctrl }) => ctrl?.setRendition?.(r));
    });
  });

  main.querySelectorAll('[data-cmp-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pm = btn.getAttribute('data-cmp-mode');
      main.querySelectorAll('[data-cmp-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
      controllers.forEach(({ ctrl, el, defMode }) => {
        const nextMode = pm === 'native' ? defMode : pm;
        el.setAttribute('data-mode', nextMode);
        ctrl?.setMode?.(nextMode);
      });
    });
  });

  main.querySelectorAll('[data-cmp-sim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sim = btn.getAttribute('data-cmp-sim');
      main.querySelectorAll('[data-cmp-sim]').forEach((b) => b.classList.toggle('is-active', b === btn));
      musicEngine.setSimulatedState(sim);
      controllers.forEach(({ ctrl, el }) => {
        el.setAttribute('data-sim', sim);
        ctrl?.setSimulatedState?.(sim);
      });
    });
  });

  function updateCols() {
    const count = Math.max(1, visibleCols.size);
    const grid = main.querySelector('#rosetta-grid');
    if (grid) grid.style.setProperty('--visible-cols', String(count));
    main.querySelectorAll('[data-atomic-row]').forEach((r) => r.style.setProperty('--visible-cols', String(count)));
    main.querySelectorAll('[data-col-id]').forEach((el) => el.classList.toggle('is-hidden', !visibleCols.has(el.getAttribute('data-col-id'))));
  }

  main.querySelectorAll('[data-col-toggle]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.getAttribute('data-col-toggle');
      if (cb.checked) visibleCols.add(id);
      else if (visibleCols.size > 1) visibleCols.delete(id);
      else cb.checked = true;
      updateCols();
    });
  });

  const playBtn = main.querySelector('#cmp-play-btn');
  const trackSel = main.querySelector('#cmp-track-select');
  const audioBtn = main.querySelector('#cmp-audio-btn');
  const unsub = musicEngine.subscribe((st) => {
    if (playBtn) playBtn.textContent = st.isPlaying ? 'Pause' : 'Play';
    if (trackSel && Number(trackSel.value) !== st.currentIndex) trackSel.value = String(st.currentIndex);
    if (audioBtn) {
      audioBtn.textContent = st.audioEnabled ? 'Audio: Live Synth ON' : 'Audio: Muted';
      audioBtn.classList.toggle('is-active', st.audioEnabled);
    }
  });
  activeCleanup.push(unsub);
  playBtn?.addEventListener('click', () => musicEngine.togglePlay());
  trackSel?.addEventListener('change', () => musicEngine.selectTrack(Number(trackSel.value)));
  audioBtn?.addEventListener('click', () => musicEngine.toggleAudioSynth());

  const activeRadar = new Set(DESIGNS.map((d) => d.id));
  function drawRadar() {
    const svg = main.querySelector('#dna-radar-svg');
    if (!svg) return;
    const cx = 270, cy = 210, radius = 124, n = DNA_AXES.length;
    let out = '';
    [0.25, 0.5, 0.75, 1].forEach((r) => {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        pts.push(`${(cx + Math.cos(ang) * radius * r).toFixed(1)},${(cy + Math.sin(ang) * radius * r).toFixed(1)}`);
      }
      out += `<polygon points="${pts.join(' ')}" fill="none" stroke="rgba(18,18,16,0.14)" stroke-width="1" />`;
    });
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
      const x2 = cx + Math.cos(ang) * radius;
      const y2 = cy + Math.sin(ang) * radius;
      const lx = cx + Math.cos(ang) * (radius + 24);
      const ly = cy + Math.sin(ang) * (radius + 24);
      const anchor = Math.abs(Math.cos(ang)) < 0.2 ? 'middle' : Math.cos(ang) > 0 ? 'start' : 'end';
      out += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(18,18,16,0.12)" stroke-width="1" />`;
      out += `<text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="${anchor}" font-family="Geist Mono, monospace" font-size="10" fill="#57554E">${DNA_AXES[i].label}</text>`;
    }
    DESIGNS.forEach((d) => {
      if (!activeRadar.has(d.id)) return;
      const col = RADAR_COLORS[d.id] || '#121210';
      const pts = DNA_AXES.map((ax, i) => {
        const val = (d.dnaScores[ax.key] ?? 50) / 100;
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        return `${(cx + Math.cos(ang) * radius * val).toFixed(1)},${(cy + Math.sin(ang) * radius * val).toFixed(1)}`;
      });
      out += `<polygon points="${pts.join(' ')}" fill="${col}" fill-opacity="0.12" stroke="${col}" stroke-width="2" />`;
    });
    svg.innerHTML = out;
  }

  const legend = main.querySelector('#dna-radar-legend');
  DESIGNS.forEach((d) => {
    const col = RADAR_COLORS[d.id] || '#121210';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'book-btn book-btn-sm is-active';
    btn.style.fontSize = '11px';
    btn.innerHTML = `<span style="width:8px;height:8px;background:${col};display:inline-block;"></span> ${esc(d.shortName)}`;
    btn.addEventListener('click', () => {
      if (activeRadar.has(d.id)) {
        if (activeRadar.size > 1) { activeRadar.delete(d.id); btn.classList.remove('is-active'); }
      } else {
        activeRadar.add(d.id); btn.classList.add('is-active');
      }
      drawRadar();
    });
    legend.appendChild(btn);
  });
  drawRadar();
}

function route() {
  cleanupView();
  const main = document.getElementById('app-main');
  if (!main) return;
  const hash = (window.location.hash || '#/compare').replace(/^#/, '') || '/compare';
  renderNav(hash);
  if (hash === '/' || hash === '/cover') {
    renderCover(main);
  } else if (hash === '/compare') {
    renderCompare(main);
  } else if (hash === '/music') {
    renderMusicStudio(main);
  } else if (hash.startsWith('/book/')) {
    renderChapter(main, hash.slice(6));
  } else {
    renderCompare(main);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', route);
if (document.readyState !== 'loading') route();
