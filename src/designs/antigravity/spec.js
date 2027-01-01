/**
 * Column 6 — Antigravity IDE Design Language & Latent Materiality Specification
 * Core Thesis: "Minimalism with latent material complexity — using the future
 *               to augment the design of the past."
 */

export const spec = {
  id: 'antigravity',
  order: 6,
  name: 'Antigravity IDE',
  shortName: 'Antigravity',
  era: '2026–Present · Agentic Synthesis',
  lineage:
    'Bauhaus Grid × suckless Discipline × Teenage Engineering Tactility × Nothing Telemetry × Metro Typography',
  tagline:
    'Minimalism with latent material complexity — using the future to augment the design of the past.',
  authorAgent: 'antigravity-ide-artisan',
  defaultMode: 'dark',

  manifesto: [
    {
      title: '01 · Stillness at Rest, Materiality on Engagement',
      body: 'At rest, surfaces remain razor-flat, hairline-bounded, and quiet—honoring suckless and Bauhaus clarity. Hover, focus, or active telemetry wakes latent optical complexity: 1px top specular chamfers, recessed instrument wells, and sub-surface micro-dot matrices.',
    },
    {
      title: '02 · Hairline Architecture Over Decorative Chrome',
      body: 'Every workspace pane is separated by crisp 1px translucent hairlines rather than drop shadows or floating cards. Depth is communicated through value steps (#0D0F12 → #14171C → #1B1F27) and precision inset contours.',
    },
    {
      title: '03 · Tabular Telemetry & Hybrid Type Hierarchy',
      body: 'Inter anchors calm interface prose, Geist Mono governs code, paths, and tabular instrumentation, and Doto surfaces live hardware-grade readouts only where signal telemetry demands immediate visual separation.',
    },
    {
      title: '04 · Single-Signal Cobalt Discipline',
      body: 'Color is reserved for state, focus, and live signal—never mood lighting. Electric cobalt-cyan (#38BDF8 dark / #0284C7 light) marks active execution rails, while amber and crimson are strictly gated to diagnostics.',
    },
    {
      title: '05 · Parametric Future-Past Synthesis',
      body: 'Design tokens are live, inspectable, and remixable at runtime. Corner geometry, density, materiality depth, font stacks, and motion damping can continuously interpolate across five historical design ancestors.',
    },
  ],

  forbidden: [
    'Purple-on-dark AI gradient backdrops or ambient radial wash blobs',
    'Glowing neon borders, blurred outer box-shadow halos, or cyberpunk bloom',
    'Icon-stuffed bento dashboard grids with gratuitous decorative badges',
    'Heavy frosted glassmorphism blur stacks that degrade monospace legibility',
    'Overshooting elastic springs or sluggish theatrics that delay tool input',
  ],

  colors: {
    dark: [
      { name: 'Obsidian Ground', token: '--ag-bg', hex: '#0D0F12', role: 'Primary IDE canvas & workbench recess' },
      { name: 'Slate Pane', token: '--ag-surface', hex: '#14171C', role: 'Docked panels, tabs, and toolbars' },
      { name: 'Elevated Surface', token: '--ag-surface-raised', hex: '#1B1F27', role: 'Hovered controls & active rows' },
      { name: 'Telemetry Well', token: '--ag-well', hex: '#090B0E', role: 'Recessed scope, command input, code editor' },
      { name: 'Primary Ink', token: '--ag-ink', hex: '#EDF1F7', role: 'High-contrast body copy & symbols' },
      { name: 'Muted Ink', token: '--ag-ink-muted', hex: '#8C95A6', role: 'Metadata, secondary labels, timestamps' },
      { name: 'Cobalt Signal', token: '--ag-accent', hex: '#38BDF8', role: 'Active rail, focus caret, live signal peak' },
      { name: 'Caution Amber', token: '--ag-warn', hex: '#F59E0B', role: 'Non-blocking diagnostic warning' },
      { name: 'Alert Crimson', token: '--ag-alert', hex: '#EF4444', role: 'Clip fault, error rail, destructive action' },
    ],
    light: [
      { name: 'Daylight Ground', token: '--ag-bg', hex: '#F7F8FA', role: 'Primary daylight IDE canvas' },
      { name: 'Studio Pane', token: '--ag-surface', hex: '#FFFFFF', role: 'Clean workspace planes & panels' },
      { name: 'Raised Surface', token: '--ag-surface-raised', hex: '#EEF1F5', role: 'Hovered rows & active tabs' },
      { name: 'Recessed Well', token: '--ag-well', hex: '#E9EDF3', role: 'Scope cavity, search bar, editor field' },
      { name: 'Primary Ink', token: '--ag-ink', hex: '#111418', role: 'Crisp editorial & code ink' },
      { name: 'Secondary Ink', token: '--ag-ink-muted', hex: '#5A6577', role: 'Metadata & quiet chrome labels' },
      { name: 'Daylight Cobalt', token: '--ag-accent', hex: '#0284C7', role: 'Active signal & focus indicator' },
      { name: 'Caution Amber', token: '--ag-warn', hex: '#D97706', role: 'Diagnostic warning rail' },
      { name: 'Alert Crimson', token: '--ag-alert', hex: '#DC2626', role: 'Critical fault & destructive state' },
    ],
  },

  typography: {
    primary: 'Inter',
    mono: 'Geist Mono',
    display: 'Doto',
    notes:
      'Engineered for dual legibility: calm humanist-grotesque Inter for hierarchy, Geist Mono with strict tabular-nums for IDE rows and live CSS tokens, and Doto dot-matrix numerals for hardware-inspired signal telemetry.',
    scale: [
      {
        role: 'Workbench Heading',
        family: 'Inter',
        size: '20px',
        weight: 600,
        tracking: '-0.025em',
        sample: 'Latent Materiality',
      },
      {
        role: 'Track / Pane Title',
        family: 'Inter',
        size: '15px',
        weight: 600,
        tracking: '-0.02em',
        sample: 'Latent Specular Drift',
      },
      {
        role: 'Telemetry Readout',
        family: 'Doto',
        size: '13px',
        weight: 700,
        tracking: '0.06em',
        transform: 'uppercase',
        sample: '120 BPM · 48KHZ · MAT 65%',
      },
      {
        role: 'IDE File Tab / Token',
        family: 'Geist Mono',
        size: '11px',
        weight: 500,
        tracking: '0.02em',
        sample: '--ag-materiality: 0.65;',
      },
      {
        role: 'Micro Kicker',
        family: 'Geist Mono',
        size: '10px',
        weight: 500,
        tracking: '0.08em',
        transform: 'uppercase',
        sample: 'SIGNAL LOCK · USB-DAC',
      },
    ],
  },

  textures: [
    {
      name: 'Obsidian Architectural Pane',
      className: 'ag-tex-obsidian-pane',
      recipe: '24px 1px hairline coordinate mesh + 2.5% top luminance falloff',
      notes: 'Baseline quiet IDE canvas plane; establishes geometric alignment without visual noise.',
    },
    {
      name: 'Latent Specular Edge',
      className: 'ag-tex-latent-specular',
      recipe: '1px top chamfer glint + 6px micro-dot matrix scaled by --ag-materiality',
      notes: 'Dormant at rest; illuminates when hovering or focusing precision controls.',
    },
    {
      name: 'Micro-Dot Telemetry Well',
      className: 'ag-tex-micro-dot-telemetry',
      recipe: 'Recessed #090B0E cavity + 5px optical dot array + 7% cobalt horizon tint',
      notes: 'Used inside oscilloscopes, phase wells, and live token editors.',
    },
    {
      name: 'IDE Hairline Rail',
      className: 'ag-tex-ide-hairline',
      recipe: '12px horizontal ledger lines + 2px left cobalt execution accent rail',
      notes: 'Echoes suckless efficiency and code-editor gutters for dense list scanning.',
    },
  ],

  geometry: {
    grid: '4px micro-unit · 1px structural hairline splits · parametric --ag-density scaling',
    radii: [
      { name: 'Micro Crisp', value: 'var(--ag-radius-sm) · 1px', usage: 'Meter fills, slider thumbs, inline tags' },
      { name: 'Native IDE', value: 'var(--ag-radius) · 2px', usage: 'Buttons, tabs, panes, inputs (live 0–24px)' },
      { name: 'Outer Shell', value: 'var(--ag-radius-lg) · 3px', usage: 'Workbench frame & dialog enclosures' },
    ],
    borders: '1px solid rgba(255,255,255,0.09) dark / rgba(15,23,42,0.10) light; 2px solid accent rails for active state',
    elevation: 'Zero ambient drop shadows; depth via luminance steps + latent 1px top specular chamfer + inset well shadow',
  },

  motion: {
    duration: '140ms default (live parametric 0ms / 140ms / 280ms)',
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1) — critically damped precision deceleration',
    pressFeedback: '1px mechanical vertical travel + inset recessed shadow on active trigger',
    signature: 'Latent optical wake: specular chamfer & micro-dot telemetry crossfade silently on engagement',
  },

  dnaScores: {
    chromeMinimalism: 90,
    latentMateriality: 78,
    cornerSharpness: 88,
    typeAuthority: 82,
    accentRestraint: 92,
    infoDensity: 84,
    spatialStructure: 92,
    kineticMotion: 46,
  },

  atomic: {
    palette: ['#0D0F12', '#14171C', '#1B1F27', '#EDF1F7', '#38BDF8'],
    typeFamily: 'Inter',
    typeWeight: 500,
    monoFamily: 'Geist Mono',
    sampleHeading: 'Latent Materiality',
    textureClass: 'ag-tex-latent-specular',
    textureLabel: 'Latent Specular Edge',
  },
};

/**
 * Mount interactive Antigravity IDE atomic primitives showcase.
 * Demonstrates hover/active-revealed latent materiality, crisp hairlines,
 * single-signal cobalt focus, and live materiality tuning.
 */
export function mountPrimitives(container, { mode } = {}) {
  if (!container) return;
  container.setAttribute('data-lang', 'antigravity');
  if (mode === 'dark' || mode === 'light') {
    container.setAttribute('data-mode', mode);
  } else if (!container.getAttribute('data-mode')) {
    container.setAttribute('data-mode', spec.defaultMode);
  }

  let materiality = 0.65;
  let latentEnabled = true;
  let progressVal = 68;
  let activeTab = 'deck.ui';
  let diagDismissed = false;

  container.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'ag-prim-root';

  // 1) IDE File-Tab Bar
  const tabSection = document.createElement('div');
  tabSection.className = 'ag-prim-section';
  tabSection.innerHTML = `
    <div class="ag-prim-label"><span>IDE File Tabs</span><span class="ag-prim-tab-echo">deck.ui</span></div>
  `;
  const tabBar = document.createElement('div');
  tabBar.className = 'ag-prim-tabs ag-latent-surface';
  tabBar.setAttribute('role', 'tablist');
  const tabNames = ['deck.ui', 'signal.dsp', 'tokens.css'];
  const tabBtns = tabNames.map((name) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ag-prim-tab';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(name === activeTab));
    b.textContent = name;
    b.addEventListener('click', () => {
      activeTab = name;
      tabBtns.forEach((btn) => btn.setAttribute('aria-selected', String(btn.textContent === activeTab)));
      const echo = tabSection.querySelector('.ag-prim-tab-echo');
      if (echo) echo.textContent = activeTab;
    });
    tabBar.appendChild(b);
    return b;
  });
  tabSection.appendChild(tabBar);
  root.appendChild(tabSection);

  // 2) Action Buttons (Primary / Secondary / Destructive)
  const btnSection = document.createElement('div');
  btnSection.className = 'ag-prim-section';
  const btnLabel = document.createElement('div');
  btnLabel.className = 'ag-prim-label';
  const btnStatus = document.createElement('span');
  btnStatus.textContent = 'IDLE';
  btnLabel.innerHTML = '<span>Actions · Hover for Specular Edge</span>';
  btnLabel.appendChild(btnStatus);

  const btnRow = document.createElement('div');
  btnRow.className = 'ag-prim-row';

  const makeBtn = (label, cls, actionTag) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ag-btn ${cls}`.trim();
    b.textContent = label;
    b.addEventListener('click', () => {
      btnStatus.textContent = actionTag;
    });
    return b;
  };
  btnRow.appendChild(makeBtn('Apply Signal', 'ag-btn-primary', 'APPLIED'));
  btnRow.appendChild(makeBtn('Inspect', '', 'INSPECTED'));
  btnRow.appendChild(makeBtn('Flush Bus', 'ag-btn-danger', 'FLUSHED'));

  btnSection.appendChild(btnLabel);
  btnSection.appendChild(btnRow);
  root.appendChild(btnSection);

  // 3) Precision Toggle + Latent Materiality Slider
  const ctrlSection = document.createElement('div');
  ctrlSection.className = 'ag-prim-section ag-latent-surface';
  ctrlSection.style.padding = '8px 9px';

  const toggleRow = document.createElement('div');
  toggleRow.className = 'ag-prim-label';
  const toggleText = document.createElement('span');
  toggleText.textContent = 'Latent Materiality';

  const toggleRight = document.createElement('div');
  toggleRight.style.display = 'inline-flex';
  toggleRight.style.alignItems = 'center';
  toggleRight.style.gap = '7px';

  const matReadout = document.createElement('span');
  matReadout.textContent = '65%';

  const switchBtn = document.createElement('button');
  switchBtn.type = 'button';
  switchBtn.className = 'ag-switch';
  switchBtn.setAttribute('role', 'switch');
  switchBtn.setAttribute('aria-checked', 'true');
  switchBtn.setAttribute('aria-label', 'Toggle latent materiality');

  toggleRight.appendChild(matReadout);
  toggleRight.appendChild(switchBtn);
  toggleRow.appendChild(toggleText);
  toggleRow.appendChild(toggleRight);

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.className = 'ag-range';
  slider.min = '0';
  slider.max = '100';
  slider.value = '65';
  slider.setAttribute('aria-label', 'Latent materiality intensity');

  const syncMateriality = () => {
    const eff = latentEnabled ? materiality : 0;
    container.style.setProperty('--ag-materiality', eff.toFixed(2));
    matReadout.textContent = `${Math.round(eff * 100)}%`;
  };

  switchBtn.addEventListener('click', () => {
    latentEnabled = !latentEnabled;
    switchBtn.setAttribute('aria-checked', String(latentEnabled));
    syncMateriality();
  });

  slider.addEventListener('input', () => {
    materiality = Number(slider.value) / 100;
    if (!latentEnabled && materiality > 0) {
      latentEnabled = true;
      switchBtn.setAttribute('aria-checked', 'true');
    }
    syncMateriality();
  });

  ctrlSection.appendChild(toggleRow);
  ctrlSection.appendChild(slider);
  root.appendChild(ctrlSection);

  // 4) Command Palette Input
  const cmdSection = document.createElement('div');
  cmdSection.className = 'ag-prim-section';
  const cmdLabel = document.createElement('div');
  cmdLabel.className = 'ag-prim-label';
  const cmdCount = document.createElement('span');
  cmdCount.textContent = '0 CHARS';
  cmdLabel.innerHTML = '<span>Command Input</span>';
  cmdLabel.appendChild(cmdCount);

  const cmdWrap = document.createElement('div');
  cmdWrap.className = 'ag-cmd-wrap';
  const caret = document.createElement('span');
  caret.className = 'ag-cmd-caret';
  caret.textContent = '>';
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'ag-cmd-input';
  input.placeholder = 'run token.sync --latent...';
  input.setAttribute('aria-label', 'Antigravity command input');
  input.addEventListener('input', () => {
    cmdCount.textContent = `${input.value.length} CHARS`;
  });
  cmdWrap.appendChild(caret);
  cmdWrap.appendChild(input);
  cmdSection.appendChild(cmdLabel);
  cmdSection.appendChild(cmdWrap);
  root.appendChild(cmdSection);

  // 5) Status Pills + Slim Telemetry Progress Bar
  const statusSection = document.createElement('div');
  statusSection.className = 'ag-prim-section';

  const pillRow = document.createElement('div');
  pillRow.className = 'ag-prim-row';
  pillRow.innerHTML = `
    <span class="ag-pill"><span class="ag-dot ag-dot-accent"></span>48KHZ LOCK</span>
    <span class="ag-pill"><span class="ag-dot ag-dot-ok"></span>SYNC</span>
    <span class="ag-pill"><span class="ag-dot ag-dot-warn"></span>LATENT</span>
  `;

  const meterLabel = document.createElement('div');
  meterLabel.className = 'ag-prim-label';
  const meterVal = document.createElement('span');
  meterVal.textContent = `${progressVal}%`;
  meterLabel.innerHTML = '<span>Telemetry Meter (Click to Scrub)</span>';
  meterLabel.appendChild(meterVal);

  const meterTrack = document.createElement('div');
  meterTrack.className = 'ag-meter-track';
  const meterFill = document.createElement('div');
  meterFill.className = 'ag-meter-fill';
  meterFill.style.width = `${progressVal}%`;
  meterTrack.appendChild(meterFill);
  meterTrack.addEventListener('click', (e) => {
    const rect = meterTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    progressVal = Math.round(ratio * 100);
    meterFill.style.width = `${progressVal}%`;
    meterVal.textContent = `${progressVal}%`;
  });

  statusSection.appendChild(pillRow);
  statusSection.appendChild(meterLabel);
  statusSection.appendChild(meterTrack);
  root.appendChild(statusSection);

  // 6) Inline Diagnostic Banner
  const diag = document.createElement('div');
  diag.className = 'ag-diag-banner';
  const diagMsg = document.createElement('span');
  diagMsg.textContent = 'DIAG · Clock drift 0.02ms · Hairline locked';
  const diagBtn = document.createElement('button');
  diagBtn.type = 'button';
  diagBtn.className = 'ag-btn';
  diagBtn.style.padding = '3px 6px';
  diagBtn.style.fontSize = '9.5px';
  diagBtn.textContent = 'Ack';
  diagBtn.addEventListener('click', () => {
    diagDismissed = !diagDismissed;
    diagMsg.textContent = diagDismissed
      ? 'DIAG · Acknowledged · Surface nominal'
      : 'DIAG · Clock drift 0.02ms · Hairline locked';
    diagBtn.textContent = diagDismissed ? 'Reset' : 'Ack';
  });
  diag.appendChild(diagMsg);
  diag.appendChild(diagBtn);
  root.appendChild(diag);

  container.appendChild(root);
  syncMateriality();
}
