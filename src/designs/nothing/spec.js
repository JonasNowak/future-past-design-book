/**
 * Nothing OS 5 — Design Language Specification & Interactive Primitives
 * Grounded in measured Nothing OS 5 / Nothing X / Brand Reference corpus.
 */

export const spec = {
  id: 'nothing',
  order: 1,
  name: 'Nothing OS 5',
  shortName: 'Nothing',
  era: '2022–2026 · London',
  lineage:
    'Braun industrial honesty · Teenage Engineering hardware discipline · Industrial dot-matrix printers · Olivetti Lexikon 82 · OLED Android 17 minimalism',
  tagline:
    'Technical warmth on true OLED black: monochrome hardware inversion, frosted OS 5 glass, dot-matrix numerals, and surgical #D71921 signal red.',
  authorAgent: 'nothing-os-artisan',
  defaultMode: 'dark',

  manifesto: [
    {
      title: 'True OLED Void & Monochrome Inversion',
      body: 'Dark mode starts at true #000000—never muddy near-black. Active controls do not colorize; they invert cleanly (white track with black knob in dark mode; #0A0A0A fill with white ink in light mode).',
    },
    {
      title: 'Signal Red Budget: 0–2 Focal Points',
      body: 'Canonical device-measured #D71921 is a hardware recording LED, destructive confirm, alert threshold, or companion primary CTA—never navigation chrome, body copy, or routine switches. On press, red darkens to #B21319.',
    },
    {
      title: 'OS 5 Frosted Surfaces & Single Hairline',
      body: 'Translucent cards use rgba(20, 20, 20, 0.66) + blur(24px) saturate(1.4) over a subtle 16px micro-dot substrate with exactly ONE 1px hairline border. Modals and alerts fall back to solid #141414 / #FFFFFF—never double-frosted.',
    },
    {
      title: 'Three-Tier Type Discipline',
      body: 'Geist carries functional UI, Geist Mono drives tabular telemetry and OS 5 metrics, and Doto (kept at weight 400–500 with high roundness) is reserved exclusively for hero dot-matrix numerals and logotype moments.',
    },
    {
      title: 'Complete Circles & Zero Emoji Icons',
      body: 'Every dot-matrix glyph is built from complete, unclipped circular LED cells (9×9 status or 25×25 hero Glyph Matrix). Functional icons are 1.5–2px monochrome inline SVG outlines—never platform emoji characters.',
    },
    {
      title: 'Mechanical Motion & Sliding Selection',
      body: 'Selection physically moves: segmented pills slide an inverted thumb across slots (280ms cubic-bezier(0.4,0,0.2,1)), presses depress to scale(0.97) in 140ms, and LEDs pulse in discrete steps(4) ticks with zero bouncy springs.',
    },
  ],

  forbidden: [
    'Drop shadows or colored neon glows anywhere on cards, headers, or marks (only monochrome white Glyph optical bloom is allowed).',
    'Near-black dark canvas backgrounds (#0D0D0D, #121212) instead of true OLED #000000.',
    'Using #D71921 signal red on navigation tabs, standard switches, dividers, body text, or more than 2 regions per screen.',
    'Rendering Doto at heavy weights (700–900) where adjacent dots smear together, or setting body paragraphs in dot-matrix type.',
    'Unicode symbol characters (⏮ ⏭ ✕ ◎ ❚❚) in place of geometric inline SVG strokes or dot matrices.',
    'Instant fill-swaps on segmented controls instead of a physically sliding thumb, or lightening signal red on press.',
  ],

  colors: {
    dark: [
      { name: 'OLED Black', token: '--nt-bg', hex: '#000000', role: 'True OLED canvas background' },
      { name: 'OS 5 Frost Base', token: '--nt-surface-fallback', hex: '#141414', role: 'Solid overlay fallback; rgba(20,20,20,0.66) + 24px blur for cards' },
      { name: 'System Surface', token: '--nt-surface-solid', hex: '#1B1B1B', role: 'Settings cards, Quick Settings tiles, pill search bars' },
      { name: 'Elevated Surface', token: '--nt-surface-elevated', hex: '#242424', role: 'Pressed cards, inactive switch tracks, raised chips' },
      { name: 'Pure Ink', token: '--nt-text', hex: '#FFFFFF', role: 'Primary text, inverted ON switches, active QS fills' },
      { name: 'Dim Ink (55%)', token: '--nt-text-dim', hex: '#8C8C8C', role: 'Secondary labels, uppercase kickers, timestamps (AA 5.3:1+)' },
      { name: 'Signal Red', token: '--nt-accent', hex: '#D71921', role: 'Canonical device-measured red: live LED, destructive, primary audio CTA' },
      { name: 'Signal Red Press', token: '--nt-accent-press', hex: '#B21319', role: 'Tactile pressed state (~12% darker, never lightened)' },
    ],
    light: [
      { name: 'Light Canvas', token: '--nt-bg', hex: '#EBEBEB', role: 'Primary light page background (OS 5 shade #E2E2E2)' },
      { name: 'Pure Card', token: '--nt-surface-solid', hex: '#FFFFFF', role: 'Cards & overlays; rgba(255,255,255,0.72) + blur for OS 5 frost' },
      { name: 'Elevated Light', token: '--nt-surface-elevated', hex: '#E2E2E2', role: 'Pressed surfaces, circle icon chips, QS shade' },
      { name: 'Recessed Tile', token: '--nt-tile', hex: '#D1D1D1', role: 'Inactive Quick Settings tile & recessed track contrast' },
      { name: 'Primary Ink', token: '--nt-text', hex: '#0A0A0A', role: 'Primary text, inverted ON switches, active control fills' },
      { name: 'Dim Ink (54%)', token: '--nt-text-dim', hex: '#757575', role: 'Kickers, metadata, placeholders, inactive labels' },
      { name: 'Signal Red', token: '--nt-accent', hex: '#D71921', role: 'Unchanged canonical signal red across dark & light modes' },
      { name: 'Signal Red Press', token: '--nt-accent-press', hex: '#B21319', role: 'Pressed state darkening rule holds invariant across modes' },
    ],
  },

  typography: {
    primary: 'Geist',
    mono: 'Geist Mono',
    display: 'Doto',
    notes:
      'Open SIL OFL 1.1 stand-ins for Nothing’s proprietary NType82, NDot 55, and Lettera Mono LL. OS 5 uses Geist for functional UI and Geist Mono for tabular telemetry (Classic pairs Space Grotesk + Space Mono). Doto is reserved strictly for hero dot-matrix numerals at weight 400–500 (ROND 100) so dots remain circular and un-smeared. Numerals never render in body sans.',
    scale: [
      {
        role: 'Hero Dot-Matrix Numeral',
        family: 'Doto',
        size: '2.75rem',
        weight: 500,
        tracking: '0.02em',
        sample: '01:04',
      },
      {
        role: 'Page Headline',
        family: 'Geist',
        size: '1.625rem',
        weight: 600,
        tracking: '-0.02em',
        sample: 'Technical warmth.',
      },
      {
        role: 'Card Title',
        family: 'Geist',
        size: '1.05rem',
        weight: 600,
        tracking: '-0.01em',
        sample: 'Glyph Matrix Nocturne',
      },
      {
        role: 'Section Kicker',
        family: 'Geist',
        size: '0.6875rem',
        weight: 500,
        tracking: '0.16em',
        transform: 'uppercase',
        sample: 'AUDIO TELEMETRY · OS 5',
      },
      {
        role: 'Functional Body',
        family: 'Geist',
        size: '0.875rem',
        weight: 400,
        tracking: '0em',
        sample: 'Essential tools built for clarity, restraint, and immediate tactile response.',
      },
      {
        role: 'Tabular Telemetry',
        family: 'Geist Mono',
        size: '0.78rem',
        weight: 500,
        tracking: '0.06em',
        sample: 'FLAC 24/48 · 118 BPM · -0.5 dB',
      },
    ],
  },

  textures: [
    {
      name: '16px Micro-Dot Matrix',
      className: 'nt-tex-dotgrid',
      recipe: 'radial-gradient(circle, 1px dot at 16px pitch) over #000000 / #EBEBEB',
      notes: 'Subtle mechanical depth grid resting behind OS 5 translucent cards.',
    },
    {
      name: 'OS 5 Translucent Frost',
      className: 'nt-tex-frost',
      recipe: 'rgba(20,20,20,0.66) + backdrop-filter: blur(24px) saturate(1.4) + 1px hairline',
      notes: 'Single hairline border, top specular micro-sheen, zero drop shadow.',
    },
    {
      name: 'Glyph LED Halo Bloom',
      className: 'nt-tex-glyph-halo',
      recipe: 'Monochrome radial white diffusion (0 0 24px rgba(ink,0.18)) over 12px dot lattice',
      notes: 'Pure white optical LED bloom from rear Glyph hardware—never colored neon.',
    },
    {
      name: 'OLED Anodized Tile',
      className: 'nt-tex-oled-tile',
      recipe: '#1B1B1B solid container + micro-grain lattice + 1px 10% hairline',
      notes: 'Opaque hardware surface used in system settings, Quick Settings, and solid overlay sheets.',
    },
  ],

  geometry: {
    grid: '4px base unit · 16px micro-dot matrix · 2-column control grid · 44dp min touch rows · 2.3% brand canvas margin',
    radii: [
      { name: 'Small (Controls)', value: '12px', usage: 'List rows, inset tiles, compact sliders (8px Classic)' },
      { name: 'Medium (Panels)', value: '20px', usage: 'Telemetry cards, Quick Settings tiles, alert banners (16px Classic)' },
      { name: 'Large (Containers)', value: '28px', usage: 'Hero deck frames, widget panels, sheets (24px Classic)' },
      { name: 'Stadium / Pill', value: '999px', usage: 'Capsules, search bars, toggle switches, segmented controls, floating nav' },
    ],
    borders:
      'Classic panels are borderless. OS 5 cards carry strictly ONE 1px hairline (rgba(255,255,255,0.10) dark / rgba(0,0,0,0.08) light) — never nested double borders.',
    elevation:
      'Zero box-shadow drop shadows anywhere. Elevation is communicated strictly by luminance steps (#000000 → #1B1B1B → #242424), OS 5 backdrop frost, and monochrome white Glyph bloom.',
  },

  motion: {
    duration: '140ms micro · 280ms standard · 400ms emphatic',
    easing: 'Entrances: cubic-bezier(0.2, 0, 0, 1) · Standard: cubic-bezier(0.4, 0, 0.2, 1)',
    pressFeedback: 'transform: scale(0.97) + opacity: 0.85 (140ms); signal red darkens #D71921 → #B21319',
    signature:
      'Physically sliding monochrome thumbs in segmented controls and pill nav; stepped steps(4) mechanical LED cadence; transform + opacity only with zero spring overshoot.',
  },

  dnaScores: {
    chromeMinimalism: 84,
    latentMateriality: 78,
    cornerSharpness: 16,
    typeAuthority: 82,
    accentRestraint: 94,
    infoDensity: 54,
    spatialStructure: 76,
    kineticMotion: 66,
  },

  atomic: {
    palette: ['#000000', '#1B1B1B', '#FFFFFF', '#8C8C8C', '#D71921'],
    typeFamily: 'Doto',
    typeWeight: 500,
    monoFamily: 'Geist Mono',
    sampleHeading: 'GLYPH 05',
    textureClass: 'nt-tex-dotgrid',
    textureLabel: '16px Micro-Dot',
  },
};

/* ==========================================================================
 * INLINE SVG HELPERS (1.75px stroke, round caps, currentColor — zero emoji)
 * ========================================================================== */

const SVG_SEARCH = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;
const SVG_CLEAR = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
const SVG_REC = `<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><circle cx="6" cy="6" r="4"/></svg>`;

/* 9×9 complete-circle dot-matrix glyph (Glyph ring + center signal dot) */
const GLYPH_9X9_MAP = [
  '001111100',
  '010000010',
  '100111001',
  '101000101',
  '1010S0101',
  '101000101',
  '100111001',
  '010000010',
  '001111100',
];

function buildGlyph9x9HTML() {
  let cells = '';
  for (const row of GLYPH_9X9_MAP) {
    for (const ch of row) {
      if (ch === '1') cells += '<i class="on"></i>';
      else if (ch === 'S') cells += '<i class="sig"></i>';
      else cells += '<i></i>';
    }
  }
  return `<span class="nt-glyph-9x9" aria-hidden="true">${cells}</span>`;
}

/**
 * Mounts interactive Nothing OS 5 design primitives inside `container`.
 */
export function mountPrimitives(container, { mode } = {}) {
  if (!container) return { destroy() {} };

  container.dataset.lang = 'nothing';
  if (mode === 'dark' || mode === 'light') {
    container.dataset.mode = mode;
  } else if (!container.dataset.mode) {
    container.dataset.mode = 'dark';
  }

  let triggerCount = 0;
  let glyphEnabled = true;
  let segIndex = 1; // 0: CLASSIC, 1: OS 5, 2: GLYPH
  let sliderVal = 68;
  let alertDismissed = false;

  const DOT_COUNT = 20;
  let dotCellsHTML = '';
  for (let i = 0; i < DOT_COUNT; i++) {
    dotCellsHTML += `<span class="nt-dot-progress__cell" data-dot-idx="${i}" role="button" tabindex="0" aria-label="Set progress to ${Math.round(((i + 1) / DOT_COUNT) * 100)}%"></span>`;
  }

  container.innerHTML = `
    <div class="nt-prim-root">
      <div class="nt-prim-grid">
        <!-- 1. Tactile Capsule Buttons -->
        <section class="nt-prim-card">
          <div class="nt-prim-head">
            <span class="nt-kicker">Buttons · Capsules</span>
            <span class="nt-mono nt-kicker" data-nt-press-readout>00 TRIG</span>
          </div>
          <div class="nt-prim-row">
            <button type="button" class="nt-btn nt-btn--primary" data-nt-action="signal">
              ${SVG_REC}
              <span>Record</span>
            </button>
            <button type="button" class="nt-btn nt-btn--invert" data-nt-action="confirm">
              Confirm
            </button>
            <button type="button" class="nt-btn nt-btn--frost" data-nt-action="frost">
              Frosted
            </button>
            <button type="button" class="nt-btn nt-btn--outline" data-nt-action="outline">
              Outline
            </button>
          </div>
        </section>

        <!-- 2. Monochrome Toggle Switch & Sliding Segmented Pill -->
        <section class="nt-prim-card">
          <div class="nt-prim-head">
            <span class="nt-kicker">Selection · Inversion & Slide</span>
            <span class="nt-mono nt-kicker" data-nt-mode-readout>OS 5</span>
          </div>
          <div class="nt-prim-switch-row">
            <div>
              <div class="nt-prim-switch-title">Glyph Interface</div>
              <div class="nt-prim-switch-sub" data-nt-switch-sub>Rear LED matrix active · Invert ON</div>
            </div>
            <button
              type="button"
              class="nt-switch"
              role="switch"
              aria-checked="true"
              aria-label="Toggle Glyph Interface"
              data-nt-switch
            >
              <span class="nt-switch__knob"></span>
            </button>
          </div>
          <div class="nt-seg" role="tablist" aria-label="Surface Mode" style="--nt-seg-count: 3; --nt-seg-index: 1;" data-nt-seg>
            <span class="nt-seg__thumb" aria-hidden="true"></span>
            <button type="button" class="nt-seg__btn" role="tab" aria-selected="false" data-seg-idx="0">Classic</button>
            <button type="button" class="nt-seg__btn" role="tab" aria-selected="true" data-seg-idx="1">OS 5</button>
            <button type="button" class="nt-seg__btn" role="tab" aria-selected="false" data-seg-idx="2">Glyph</button>
          </div>
        </section>

        <!-- 3. Dot-Track Slider & Dot-Matrix Progress Bar -->
        <section class="nt-prim-card">
          <div class="nt-prim-head">
            <span class="nt-kicker">Dot-Track Slider & Matrix Bar</span>
            <span class="nt-doto" style="font-size: 1.05rem;" data-nt-slider-val>68%</span>
          </div>
          <div class="nt-slider-track" style="--nt-pct: 68%;" data-nt-slider-track>
            <div class="nt-slider-rail"><div class="nt-slider-fill"></div></div>
            <div class="nt-slider-notches" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
            <input
              type="range"
              class="nt-range"
              min="0"
              max="100"
              value="68"
              aria-label="Glyph intensity"
              data-nt-range
            />
          </div>
          <div class="nt-dot-progress" data-nt-dot-bar aria-label="Dot matrix progress indicator">
            ${dotCellsHTML}
          </div>
        </section>

        <!-- 4. Stadium Input & Glyph LED Status Badge -->
        <section class="nt-prim-card">
          <div class="nt-prim-head">
            <span class="nt-kicker">Input & Glyph LED Status</span>
            <span class="nt-chip nt-chip--live" data-nt-status-chip>
              <span class="nt-led-dot nt-led-dot--signal"></span>
              <span>LIVE · 48KHZ</span>
            </span>
          </div>
          <div class="nt-input-wrap">
            <span class="nt-input-icon">${SVG_SEARCH}</span>
            <input
              type="text"
              class="nt-input"
              placeholder="Filter devices, glyphs, routes..."
              aria-label="Filter devices or routes"
              data-nt-prim-input
            />
            <button type="button" class="nt-input-clear" aria-label="Clear input" data-nt-prim-clear hidden>
              ${SVG_CLEAR}
            </button>
          </div>
          <div class="nt-prim-row" style="justify-content: space-between;">
            <span class="nt-chip">
              ${buildGlyph9x9HTML()}
              <span>9×9 MATRIX OK</span>
            </span>
            <span class="nt-mono nt-kicker" data-nt-input-echo>READY</span>
          </div>
        </section>

        <!-- 5. Solid Fallback Alert Banner -->
        <section class="nt-prim-card nt-prim-card--full" style="padding: 0; background: transparent; border: none; backdrop-filter: none;">
          <div class="nt-alert-banner" data-nt-alert>
            <div class="nt-alert-banner__lead">
              <span class="nt-led-dot nt-led-dot--signal" style="margin-top: 5px;"></span>
              <div>
                <div class="nt-kicker" style="margin-bottom: 3px;">SIGNAL ALERT · SOLID OVERLAY</div>
                <p class="nt-alert-banner__title" data-nt-alert-title>DAC Clock Drift Detected (+1.2ms)</p>
                <p class="nt-alert-banner__body" data-nt-alert-body>
                  Overlays never frost over dimmed backdrops. Signal red #D71921 is reserved strictly for status confirmation.
                </p>
              </div>
            </div>
            <button type="button" class="nt-btn nt-btn--outline nt-btn--sm" data-nt-alert-btn>
              Acknowledge
            </button>
          </div>
        </section>
      </div>
    </div>
  `;

  const pressReadout = container.querySelector('[data-nt-press-readout]');
  const switchBtn = container.querySelector('[data-nt-switch]');
  const switchSub = container.querySelector('[data-nt-switch-sub]');
  const segEl = container.querySelector('[data-nt-seg]');
  const segBtns = Array.from(container.querySelectorAll('[data-seg-idx]'));
  const modeReadout = container.querySelector('[data-nt-mode-readout]');
  const rangeInput = container.querySelector('[data-nt-range]');
  const sliderTrack = container.querySelector('[data-nt-slider-track]');
  const sliderValEl = container.querySelector('[data-nt-slider-val]');
  const dotCells = Array.from(container.querySelectorAll('[data-dot-idx]'));
  const textInput = container.querySelector('[data-nt-prim-input]');
  const clearBtn = container.querySelector('[data-nt-prim-clear]');
  const inputEcho = container.querySelector('[data-nt-input-echo]');
  const alertTitle = container.querySelector('[data-nt-alert-title]');
  const alertBody = container.querySelector('[data-nt-alert-body]');
  const alertBtn = container.querySelector('[data-nt-alert-btn]');

  const SEG_LABELS = ['CLASSIC', 'OS 5', 'GLYPH'];

  function syncSlider(val) {
    sliderVal = Math.max(0, Math.min(100, Math.round(Number(val) || 0)));
    rangeInput.value = String(sliderVal);
    sliderTrack.style.setProperty('--nt-pct', `${sliderVal}%`);
    sliderValEl.textContent = `${sliderVal}%`;
    const litCount = Math.round((sliderVal / 100) * DOT_COUNT);
    dotCells.forEach((cell, idx) => {
      const isLit = idx < litCount;
      const isHead = litCount > 0 && idx === litCount - 1;
      cell.classList.toggle('is-lit', isLit && !isHead);
      cell.classList.toggle('is-head', isHead);
    });
  }

  function syncSegment(idx) {
    segIndex = idx;
    segEl.style.setProperty('--nt-seg-index', String(idx));
    modeReadout.textContent = SEG_LABELS[idx] || 'OS 5';
    segBtns.forEach((btn, i) => {
      btn.setAttribute('aria-selected', String(i === idx));
    });
  }

  container.querySelectorAll('[data-nt-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      triggerCount += 1;
      const kind = btn.getAttribute('data-nt-action').toUpperCase();
      pressReadout.textContent = `${String(triggerCount).padStart(2, '0')} ${kind}`;
    });
  });

  switchBtn.addEventListener('click', () => {
    glyphEnabled = !glyphEnabled;
    switchBtn.setAttribute('aria-checked', String(glyphEnabled));
    switchSub.textContent = glyphEnabled
      ? 'Rear LED matrix active · Invert ON'
      : 'Rear LED matrix standby · OFF';
  });

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      syncSegment(Number(btn.getAttribute('data-seg-idx')));
    });
  });

  rangeInput.addEventListener('input', (e) => {
    syncSlider(e.target.value);
  });

  dotCells.forEach((cell, idx) => {
    const pick = () => syncSlider(Math.round(((idx + 1) / DOT_COUNT) * 100));
    cell.addEventListener('click', pick);
    cell.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pick();
      }
    });
  });

  textInput.addEventListener('input', () => {
    const v = textInput.value.trim();
    clearBtn.hidden = v.length === 0;
    inputEcho.textContent = v ? `QUERY: ${v.slice(0, 12).toUpperCase()}` : 'READY';
  });

  clearBtn.addEventListener('click', () => {
    textInput.value = '';
    clearBtn.hidden = true;
    inputEcho.textContent = 'READY';
    textInput.focus();
  });

  alertBtn.addEventListener('click', () => {
    alertDismissed = !alertDismissed;
    if (alertDismissed) {
      alertTitle.textContent = 'Signal Sync Restored (0.0ms)';
      alertBody.textContent = 'Clock locked to USB-C DAC master oscillator. Click restore to inspect alert state.';
      alertBtn.textContent = 'Simulate Alert';
    } else {
      alertTitle.textContent = 'DAC Clock Drift Detected (+1.2ms)';
      alertBody.textContent =
        'Overlays never frost over dimmed backdrops. Signal red #D71921 is reserved strictly for status confirmation.';
      alertBtn.textContent = 'Acknowledge';
    }
  });

  syncSlider(sliderVal);
  syncSegment(segIndex);

  return {
    destroy() {
      container.innerHTML = '';
    },
  };
}
