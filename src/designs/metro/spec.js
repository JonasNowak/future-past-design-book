/**
 * Metro UI (Windows Phone 8.1 / Zune / Microsoft Design Language)
 * Authoritative design specification & interactive primitive workbench.
 */

const ACCENT_PRESETS = [
  { id: 'cobalt', name: 'cobalt', hex: '#1BA1E2' },
  { id: 'crimson', name: 'crimson', hex: '#A20025' },
  { id: 'emerald', name: 'emerald', hex: '#008A00' },
  { id: 'amber', name: 'amber', hex: '#F0A30A' },
];

export const spec = {
  id: 'metro',
  order: 5,
  name: 'Metro UI',
  shortName: 'Metro',
  era: '2010–2015 · Redmond',
  lineage: 'Zune HD · Windows Phone 7–8.1 · Swiss International Typographic Style · Airport Wayfinding',
  tagline:
    'Authentically digital Swiss transit typography where sharp squares, oversized lowercase headers, and fluid motion replace ornamental chrome.',
  authorAgent: 'metro-ui-artisan',
  defaultMode: 'dark',

  manifesto: [
    {
      title: 'Content Before Chrome',
      body: 'Eliminate ornamental borders, card boxes, and glossy bevels. Full-bleed typography, photography, and Live Tiles are the interface itself; system chrome retreats to a single bottom Application Bar.',
    },
    {
      title: 'Typography Is the Interface',
      body: 'Oversized lowercase Selawik Light (Segoe WP metric-equivalent) panoramic headers establish place and scale. Hierarchy comes from size, weight contrast (max 2 weights per screen), and generous negative space.',
    },
    {
      title: 'Authentically Digital',
      body: 'Zero faux leather, zero drop shadows, zero skeuomorphic depth. True #000000 OLED dark canvases and #FFFFFF (87% black ink) light planes let pure color and crisp 90-degree edges speak directly.',
    },
    {
      title: 'Squares & Lines — Circles Reserved',
      body: 'Every tile, border button, toggle track, slider thumb, text box, and dialog obeys strict 0px sharp corners. Circular geometry is reserved exclusively for 42px Application Bar icon rings and radio dots.',
    },
    {
      title: 'One User-Chosen System Accent',
      body: 'A single user-selected WP8 system accent (Cobalt #1BA1E2 default, or Crimson, Emerald, Amber) marks active selection, pivot underlines, progress fill, and live state—never arbitrary multi-hue decoration.',
    },
    {
      title: 'Alive in Motion',
      body: 'Motion explains spatial hierarchy: WinJS cubic-bezier(0.1, 0.9, 0.2, 1) ease-out, 3D perspective tilt-on-press on Live Tiles, down-left press nudge on list rows, turnstile page flips, and 5-dot traveling loaders.',
    },
  ],

  forbidden: [
    'Material Design Floating Action Buttons (FABs), elevated cards, drop shadows, or snackbars',
    'Rounded corners (border-radius > 0) on buttons, Live Tiles, inputs, toggles, photos, or dialogs',
    'Dark-filled TextBoxes or floating labels — WP8 TextBoxes are always light-fill rectangles with dark ink',
    'Top navigation toolbars, hamburger drawers, or bottom pill tab bars — use Pivot, Panorama & bottom App Bar',
    'Material ink ripples or circular spinning loaders — use press nudge, 3D tilt & 5-dot traveling progress',
    'Truncating panoramic or pivot headers with ellipses — single-line headers intentionally clip off the right edge',
  ],

  colors: {
    dark: [
      { name: 'Phone Background', token: '--mt-bg', hex: '#000000', role: 'True OLED black digital canvas' },
      { name: 'Phone Chrome', token: '--mt-chrome', hex: '#1F1F1F', role: 'Bottom App Bar, MessageBox & inactive tiles' },
      { name: 'Phone Foreground', token: '--mt-fg', hex: '#FFFFFF', role: 'Primary typography, 2px borders & monochrome glyphs' },
      { name: 'Phone Subtle', token: '--mt-fg-subtle', hex: '#999999', role: '60% white (#99FFFFFF) subtitles & unselected pivots' },
      { name: 'WP8 Cobalt Accent', token: '--mt-accent', hex: '#1BA1E2', role: 'Default system accent: selection, progress & 3px rail' },
      { name: 'WP8 Crimson', token: '--mt-accent-crimson', hex: '#A20025', role: 'Selectable user accent swatch (high contrast)' },
      { name: 'WP8 Emerald', token: '--mt-accent-emerald', hex: '#008A00', role: 'Selectable user accent swatch' },
      { name: 'WP8 Amber', token: '--mt-accent-amber', hex: '#F0A30A', role: 'Selectable user accent swatch' },
    ],
    light: [
      { name: 'Phone Background', token: '--mt-bg', hex: '#FFFFFF', role: 'Pure white Swiss transit sheet' },
      { name: 'Phone Chrome', token: '--mt-chrome', hex: '#DDDDDD', role: 'Light App Bar & secondary chrome plane' },
      { name: 'Phone Foreground', token: '--mt-fg', hex: '#212121', role: '87% black ink (#DE000000) — never harsh inversion' },
      { name: 'Phone Subtle', token: '--mt-fg-subtle', hex: '#999999', role: '40% black (#66000000) metadata & hints' },
      { name: 'WP8 Cobalt Accent', token: '--mt-accent', hex: '#1BA1E2', role: 'Default system accent across both themes' },
      { name: 'WP8 Red Error', token: '--mt-danger', hex: '#E51400', role: 'Destructive verbs & validation borders' },
    ],
  },

  typography: {
    primary: 'Selawik',
    mono: 'JetBrains Mono',
    display: 'Selawik',
    notes:
      'Selawik is Microsoft’s SIL OFL metric-compatible sibling to Segoe WP / Segoe UI. Panoramic titles and Pivot headers use Selawik Light (300) in lowercase, flush-left, single-line without ellipsis so glyphs bleed past the right edge as a spatial cue. JetBrains Mono is reserved strictly for tabular timecodes and audio telemetry.',
    scale: [
      {
        role: 'Panorama / Page Title',
        family: 'Selawik',
        size: '56px',
        weight: 300,
        tracking: '-0.03em',
        transform: 'lowercase',
        sample: 'now playing',
      },
      {
        role: 'Pivot Header',
        family: 'Selawik',
        size: '28px',
        weight: 300,
        tracking: '-0.02em',
        transform: 'lowercase',
        sample: 'songs  artists  queue',
      },
      {
        role: 'List Item Title',
        family: 'Selawik',
        size: '20px',
        weight: 400,
        tracking: '-0.01em',
        sample: 'Zune Transit Panorama',
      },
      {
        role: 'Section / Button Verb',
        family: 'Selawik',
        size: '15px',
        weight: 600,
        tracking: '0.01em',
        transform: 'lowercase',
        sample: 'save  connect',
      },
      {
        role: 'App Title Overline',
        family: 'Selawik',
        size: '11px',
        weight: 700,
        tracking: '0.14em',
        transform: 'uppercase',
        sample: 'MUSIC + VIDEOS',
      },
      {
        role: 'Signal Telemetry',
        family: 'JetBrains Mono',
        size: '11px',
        weight: 500,
        tracking: '0.04em',
        sample: '01:04 / 04:18 · FLAC 24/48',
      },
    ],
  },

  textures: [
    {
      name: 'Flat Digital Plane',
      className: 'mt-tex-flat-plane',
      recipe: 'Pure #000000/#FFFFFF plane + 24px architectural grid hairline + 3px top accent edge',
      notes: 'Zero grain, zero noise, zero gradients. True OLED canvas that disappears behind typography.',
    },
    {
      name: 'Live Tile Mosaic',
      className: 'mt-tex-live-tile',
      recipe: '0px razor-sharp modular tiles in system accent & #1F1F1F separated by 4px Start gutters',
      notes: 'Each tile is a flat luminance block that responds to touch with 3D perspective tilt.',
    },
    {
      name: 'Panorama Bleed',
      className: 'mt-tex-panorama-bleed',
      recipe: '6px left accent beacon + right-clipped oversized Selawik Light lowercase headline',
      notes: 'Horizontal edge bleed invites swiping across panoramic hubs without needing visible scrollbars.',
    },
    {
      name: 'Chrome & Accent Rail',
      className: 'mt-tex-accent-rail',
      recipe: 'WP8 #1F1F1F / #DDDDDD chrome slab anchored by a 4px vertical system accent rail',
      notes: 'Used for top-anchored MessageDialogs, active list rows, and bottom Application Bar chrome.',
    },
  ],

  geometry: {
    grid: '12dp base spacing unit · 12dp page margins · 4dp Live Tile gutter · 6-column Start grid',
    radii: [
      { name: 'Square Family (Default)', value: '0px', usage: 'Live Tiles, border buttons, toggles, sliders, text boxes, list rows, dialogs' },
      { name: 'App Bar Icon Ring', value: '50% (42px)', usage: 'Strictly reserved for bottom Application Bar monochrome circular action rings' },
      { name: 'Radio Control', value: '50% (20px / 10px)', usage: 'Strictly reserved for mutually exclusive radio rings and inner accent dots' },
    ],
    borders: '2px sharp solid strokes on BorderButtons, ToggleSwitches & CheckBoxes; 3px solid borders on light-fill TextBoxes and Pivot accent underlines.',
    elevation: 'Zero drop shadows. Depth is communicated via 3D turnstile z-axis motion, tilt-on-press, flat #1F1F1F chrome slabs, and typographic scale.',
  },

  motion: {
    duration: '90ms press nudge · 120ms 3D tile tilt · 250ms pivot & toggle snap · 300ms turnstile flip',
    easing: 'WinJS Primary cubic-bezier(0.1, 0.9, 0.2, 1) & Silverlight ExponentialOut(6 / 15)',
    pressFeedback: '3D perspective tilt-on-press on Live Tiles; 6dp down-left nudge on text rows; circular monochrome inversion on App Bar icons.',
    signature: '5-dot traveling indeterminate progress bar (4px accent squares accelerating in, drifting across center, accelerating out).',
  },

  dnaScores: {
    chromeMinimalism: 92,
    latentMateriality: 14,
    cornerSharpness: 96,
    typeAuthority: 98,
    accentRestraint: 90,
    infoDensity: 62,
    spatialStructure: 92,
    kineticMotion: 88,
  },

  atomic: {
    palette: ['#000000', '#1F1F1F', '#FFFFFF', '#1BA1E2', '#A20025'],
    typeFamily: 'Selawik',
    typeWeight: 300,
    monoFamily: 'JetBrains Mono',
    sampleHeading: 'now playing',
    textureClass: 'mt-tex-live-tile',
    textureLabel: 'Live Tile 0px Plane',
  },
};

function attachTileTilt(el) {
  const onDown = (e) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty('--mt-tilt-x', `${(-ny * 9).toFixed(2)}deg`);
    el.style.setProperty('--mt-tilt-y', `${(nx * 9).toFixed(2)}deg`);
    el.classList.add('is-tilting');
  };
  const onUp = () => {
    el.classList.remove('is-tilting');
  };
  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointerleave', onUp);
  el.addEventListener('pointercancel', onUp);
}

function makeAppBarSvg(name) {
  const common = 'width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter" aria-hidden="true"';
  switch (name) {
    case 'play':
      return `<svg ${common}><polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/></svg>`;
    case 'pin':
      return `<svg ${common}><path d="M9 4h6v5l3 3v2H6v-2l3-3V4z"/><line x1="12" y1="14" x2="12" y2="21"/></svg>`;
    case 'sync':
      return `<svg ${common}><path d="M4 12a8 8 0 0 1 13.7-5.6"/><polyline points="18,3 18,7 14,7"/><path d="M20 12a8 8 0 0 1-13.7 5.6"/><polyline points="6,21 6,17 10,17"/></svg>`;
    case 'settings':
      return `<svg ${common}><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>`;
    default:
      return '';
  }
}

export function mountPrimitives(container, { mode = 'dark' } = {}) {
  container.dataset.lang = 'metro';
  container.dataset.mode = mode === 'light' ? 'light' : 'dark';
  if (!container.dataset.accent) {
    container.dataset.accent = 'cobalt';
  }

  let activeAccent = container.dataset.accent || 'cobalt';
  let activePivot = 'all';
  let toggleOn = true;
  let sliderVal = 72;
  let alertVisible = true;
  let appbarExpanded = false;
  let lastAction = 'ready · wp8.1 toolkit';

  container.innerHTML = `
    <div class="mt-prim-root">
      <!-- Top-Anchored WP8 Flat Banner Alert -->
      <div class="mt-alert-banner" data-el="alert" role="status">
        <div class="mt-alert-head">
          <p class="mt-alert-title">Sync complete</p>
          <span class="mt-alert-tag">SYSTEM TOAST</span>
        </div>
        <p class="mt-alert-copy">Top-anchored 0px chrome panel with 4px system accent rail — never a centered rounded card.</p>
        <div class="mt-alert-actions">
          <button type="button" class="mt-btn" data-action="dismiss-alert">close</button>
          <button type="button" class="mt-btn mt-btn-danger" data-action="danger-alert">flag</button>
        </div>
      </div>

      <div class="mt-prim-body">
        <!-- System Accent Switcher + Status Badges -->
        <div class="mt-prim-section">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <p class="mt-overline">SYSTEM ACCENT · LIVE SWITCHER</p>
            <div style="display:flex;gap:6px;align-items:center;">
              <span class="mt-badge" data-el="badge">LIVE</span>
              <span class="mt-badge mt-badge-chrome" data-el="action-readout">ready</span>
            </div>
          </div>
          <div class="mt-accent-strip" role="group" aria-label="WP8 System Accent">
            ${ACCENT_PRESETS.map(
              (a) =>
                `<button type="button" class="mt-accent-chip mt-tilt" data-accent-pick="${a.id}" style="background:${a.hex}" aria-label="${a.name} accent" aria-pressed="${a.id === activeAccent}"></button>`
            ).join('')}
            <span class="mt-accent-name" data-el="accent-name">${activeAccent}</span>
          </div>
        </div>

        <!-- Pivot Headers (Lowercase Selawik Light + 3px Accent Underline) -->
        <div class="mt-prim-section">
          <p class="mt-overline">PIVOT HEADERS · 3PX ACCENT UNDERLINE</p>
          <div class="mt-pivot-bar" role="tablist" aria-label="Metro Pivot">
            <button type="button" class="mt-pivot-tab" role="tab" data-pivot="all" aria-selected="true">all</button>
            <button type="button" class="mt-pivot-tab" role="tab" data-pivot="pinned" aria-selected="false">pinned</button>
            <button type="button" class="mt-pivot-tab" role="tab" data-pivot="system" aria-selected="false">system</button>
          </div>
          <div style="font-size:13px;color:var(--mt-fg-subtle);" data-el="pivot-copy">
            Viewing all controls — single-line lowercase pivot labels bleed cleanly past the viewport edge.
          </div>
        </div>

        <!-- Square-Bordered Metro Buttons -->
        <div class="mt-prim-section">
          <p class="mt-overline">BORDER TEXT BUTTONS · 0PX SQUARE FAMILY</p>
          <div class="mt-btn-row">
            <button type="button" class="mt-btn mt-btn-primary mt-tilt" data-verb="save">save</button>
            <button type="button" class="mt-btn mt-tilt" data-verb="connect">connect</button>
            <button type="button" class="mt-btn mt-btn-danger mt-tilt" data-verb="delete">delete</button>
            <button type="button" class="mt-btn" disabled>offline</button>
            <button type="button" class="mt-btn" data-action="show-alert" hidden>show banner</button>
          </div>
        </div>

        <!-- ToggleSwitch (52x20px sharp rectangle) + Checkbox vs Reserved Radio -->
        <div class="mt-prim-section">
          <p class="mt-overline">TOGGLESWITCH (52×20PX) &amp; SQUARE VS ROUND RULE</p>
          <div class="mt-toggle-row">
            <div class="mt-toggle-meta">
              <span class="mt-toggle-label">Background audio sync</span>
              <span class="mt-toggle-state" data-el="toggle-state">On</span>
            </div>
            <button type="button" class="mt-toggle" role="switch" aria-checked="true" aria-label="Background audio sync" data-el="toggle-btn">
              <span class="mt-toggle-fill"></span>
              <span class="mt-toggle-thumb"></span>
            </button>
          </div>

          <div class="mt-choice-row" style="margin-top:4px;">
            <label class="mt-check-label">
              <input type="checkbox" class="mt-check-input" checked data-el="chk-tile" />
              <span class="mt-check-box" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter">
                  <polyline points="2,6 5,9 10,3" />
                </svg>
              </span>
              <span>Square checkbox (0px)</span>
            </label>

            <label class="mt-radio-label">
              <input type="radio" name="mt-prim-radio" class="mt-check-input" checked />
              <span class="mt-radio-outer" aria-hidden="true"><span class="mt-radio-dot"></span></span>
              <span>Radio A (round)</span>
            </label>

            <label class="mt-radio-label">
              <input type="radio" name="mt-prim-radio" class="mt-check-input" />
              <span class="mt-radio-outer" aria-hidden="true"><span class="mt-radio-dot"></span></span>
              <span>Radio B</span>
            </label>
          </div>
        </div>

        <!-- Rectangular Slider -->
        <div class="mt-prim-section">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <p class="mt-overline">RECTANGULAR SLIDER · 10×24PX THUMB</p>
            <span style="font-family:var(--mt-font-mono);font-size:12px;color:var(--mt-accent);" data-el="slider-readout">${sliderVal}%</span>
          </div>
          <div class="mt-slider-wrap">
            <input type="range" class="mt-slider" min="0" max="100" value="${sliderVal}" style="--mt-fill-pct:${sliderVal}%" aria-label="Metro gain slider" data-el="slider" />
          </div>
        </div>

        <!-- Authentic Light-Fill Metro TextBox -->
        <div class="mt-prim-section">
          <p class="mt-overline">LIGHT-FILL TEXTBOX · ALWAYS DARK INK ON LIGHT FILL</p>
          <div class="mt-input-wrap">
            <input type="text" class="mt-textbox" value="Zune Transit Panorama" placeholder="search music, artists, albums" aria-label="Metro TextBox sample" data-el="textbox" />
            <button type="button" class="mt-textbox-clear" aria-label="Clear text" data-action="clear-text">×</button>
          </div>
        </div>

        <!-- 5-Dot Traveling Progress Bar + Determinate Bar -->
        <div class="mt-prim-section">
          <p class="mt-overline">5-DOT TRAVELING PROGRESS &amp; DETERMINATE BAR</p>
          <div class="mt-dots-track" aria-label="Loading progress">
            <span class="mt-dot"></span>
            <span class="mt-dot"></span>
            <span class="mt-dot"></span>
            <span class="mt-dot"></span>
            <span class="mt-dot"></span>
          </div>
          <div class="mt-progress-bar">
            <div class="mt-progress-fill" data-el="det-fill" style="width:${sliderVal}%"></div>
          </div>
        </div>
      </div>

      <!-- Authentic WP8 Bottom Application Bar (Circular 42px Outlined Icon Buttons) -->
      <div class="mt-appbar" data-el="appbar">
        <div class="mt-appbar-row">
          ${[
            { id: 'play', label: 'play' },
            { id: 'pin', label: 'pin' },
            { id: 'sync', label: 'sync' },
            { id: 'settings', label: 'settings' },
          ]
            .map(
              (item) => `
              <div class="mt-appbar-item">
                <button type="button" class="mt-appbar-btn" data-appbar-cmd="${item.id}" aria-label="${item.label}">
                  ${makeAppBarSvg(item.id)}
                </button>
                <span class="mt-appbar-label">${item.label}</span>
              </div>`
            )
            .join('')}
          <button type="button" class="mt-appbar-dots" data-action="toggle-appbar" aria-label="Expand application bar" aria-expanded="false">···</button>
        </div>
        <div class="mt-appbar-menu">
          <button type="button" class="mt-appbar-menu-btn" data-verb="pin to start">pin to start</button>
          <button type="button" class="mt-appbar-menu-btn" data-verb="theme + accent">theme + accent</button>
        </div>
      </div>
    </div>
  `;

  const root = container.querySelector('.mt-prim-root');
  const alertEl = root.querySelector('[data-el="alert"]');
  const showAlertBtn = root.querySelector('[data-action="show-alert"]');
  const accentNameEl = root.querySelector('[data-el="accent-name"]');
  const actionReadout = root.querySelector('[data-el="action-readout"]');
  const pivotCopy = root.querySelector('[data-el="pivot-copy"]');
  const toggleBtn = root.querySelector('[data-el="toggle-btn"]');
  const toggleStateEl = root.querySelector('[data-el="toggle-state"]');
  const sliderEl = root.querySelector('[data-el="slider"]');
  const sliderReadout = root.querySelector('[data-el="slider-readout"]');
  const detFill = root.querySelector('[data-el="det-fill"]');
  const textboxEl = root.querySelector('[data-el="textbox"]');
  const appbarEl = root.querySelector('[data-el="appbar"]');
  const appbarDotsBtn = root.querySelector('[data-action="toggle-appbar"]');

  const setReadout = (msg) => {
    lastAction = msg;
    actionReadout.textContent = lastAction;
  };

  // Attach 3D tilt-on-press to tile chips & buttons
  root.querySelectorAll('.mt-tilt').forEach(attachTileTilt);

  // Accent switcher
  root.querySelectorAll('[data-accent-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAccent = btn.dataset.accentPick;
      container.dataset.accent = activeAccent;
      const preset = ACCENT_PRESETS.find((p) => p.id === activeAccent);
      if (preset) {
        container.style.setProperty('--mt-accent', preset.hex);
      }
      root.querySelectorAll('[data-accent-pick]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.accentPick === activeAccent));
      });
      accentNameEl.textContent = activeAccent;
      setReadout(`accent: ${activeAccent}`);
    });
  });

  // Pivot switcher
  const PIVOT_NOTES = {
    all: 'Viewing all controls — single-line lowercase pivot labels bleed cleanly past the viewport edge.',
    pinned: 'Pinned Live Tiles — 0px sharp squares on a 12dp grid with 3D perspective press tilt.',
    system: 'System chrome — true #000000 / #FFFFFF digital planes paired with bottom circular App Bar icons.',
  };

  root.querySelectorAll('[data-pivot]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activePivot = tab.dataset.pivot;
      root.querySelectorAll('[data-pivot]').forEach((t) => {
        t.setAttribute('aria-selected', String(t.dataset.pivot === activePivot));
      });
      pivotCopy.textContent = PIVOT_NOTES[activePivot] || '';
      setReadout(`pivot: ${activePivot}`);
    });
  });

  // Verbs & Alert actions
  root.querySelectorAll('[data-verb]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setReadout(`cmd: ${btn.dataset.verb}`);
    });
  });

  root.querySelector('[data-action="dismiss-alert"]').addEventListener('click', () => {
    alertVisible = false;
    alertEl.hidden = true;
    showAlertBtn.hidden = false;
    setReadout('banner closed');
  });

  root.querySelector('[data-action="danger-alert"]').addEventListener('click', () => {
    alertEl.classList.toggle('mt-alert-danger');
    setReadout(alertEl.classList.contains('mt-alert-danger') ? 'alert: critical' : 'alert: info');
  });

  showAlertBtn.addEventListener('click', () => {
    alertVisible = true;
    alertEl.hidden = false;
    showAlertBtn.hidden = true;
    setReadout('banner restored');
  });

  // ToggleSwitch
  toggleBtn.addEventListener('click', () => {
    toggleOn = !toggleOn;
    toggleBtn.setAttribute('aria-checked', String(toggleOn));
    toggleStateEl.textContent = toggleOn ? 'On' : 'Off';
    setReadout(`sync: ${toggleOn ? 'on' : 'off'}`);
  });

  // Slider
  sliderEl.addEventListener('input', () => {
    sliderVal = Number(sliderEl.value);
    sliderEl.style.setProperty('--mt-fill-pct', `${sliderVal}%`);
    sliderReadout.textContent = `${sliderVal}%`;
    detFill.style.width = `${sliderVal}%`;
  });

  // Clear TextBox
  root.querySelector('[data-action="clear-text"]').addEventListener('click', () => {
    textboxEl.value = '';
    textboxEl.focus();
    setReadout('input cleared');
  });

  // App Bar commands + overflow expand
  root.querySelectorAll('[data-appbar-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.appbarCmd;
      root.querySelectorAll('[data-appbar-cmd]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      setReadout(`appbar: ${cmd}`);
    });
  });

  appbarDotsBtn.addEventListener('click', () => {
    appbarExpanded = !appbarExpanded;
    appbarEl.classList.toggle('is-expanded', appbarExpanded);
    appbarDotsBtn.setAttribute('aria-expanded', String(appbarExpanded));
  });

  return {
    setMode(nextMode) {
      container.dataset.mode = nextMode === 'light' ? 'light' : 'dark';
    },
    destroy() {
      container.innerHTML = '';
    },
  };
}
