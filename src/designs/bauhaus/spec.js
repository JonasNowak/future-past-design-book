/**
 * Bauhaus & Swiss International Typographic Style Specification
 * Grounded in Dessau 1926 (Gropius, Kandinsky, Bayer) & Zurich 1958 (Müller-Brockmann).
 */

export const spec = {
  id: 'bauhaus',
  order: 3,
  name: 'Bauhaus · Swiss International',
  shortName: 'Bauhaus',
  era: '1919–1933 Dessau · 1950s Zurich',
  lineage: 'Walter Gropius · Wassily Kandinsky · Herbert Bayer · Josef Müller-Brockmann',
  tagline:
    'Form follows function: three primary shapes, three primary colours, strict 0px geometry, and an asymmetric 8px architectural grid.',
  authorAgent: 'bauhaus-artisan',
  defaultMode: 'light',

  manifesto: [
    {
      title: 'Form Follows Function',
      body: 'Every visual element must justify its existence through communication, never ornament. Unnecessary chrome is a form of visual noise that disrespects the user.',
    },
    {
      title: 'Kandinsky Shape–Colour Correspondence',
      body: 'Meaning is encoded redundantly through primary form and hue: the Red Square commands primary action and danger; the Yellow Triangle marks caution and Night focus (fill only, never yellow text); the Blue Circle signals information, progress, and active state.',
    },
    {
      title: 'Strict 0px Architectural Geometry',
      body: 'There are no rounded rectangles in the workshop. Every frame, button, input, and bar terminates at crisp 90-degree corners (radius-0); true circles (50%) appear solely for semantic discs and the active Blue Circle switch knob.',
    },
    {
      title: 'The Asymmetric 8px Grid',
      body: 'Reject classical centered symmetry. Content snaps to an 8px baseline module and asymmetric 7/5 or 8/4 proportions divided by decisive 2px–4px solid ink structural rules, making negative space an active structural element.',
    },
    {
      title: 'Typography Is Architecture',
      body: 'Flush-left, ragged-right geometric sans-serifs (Jost, Firmament Sans) and tabular monospace numerals (DM Mono) build the layout hierarchy through drastic scale and weight contrast rather than decorative borders.',
    },
  ],

  forbidden: [
    'Rounded rectangles (border-radius > 0px on buttons, cards, inputs, or bars)',
    'Soft blurred drop shadows or glassmorphic backdrop blur',
    'Smooth multi-stop colour gradients — flat solid pigment fields only',
    'Yellow text on Paper or raised surfaces (Yellow is strictly a fill colour)',
    'Centered prose paragraphs or symmetrical classical card grids',
    'Decorative flourishes, organic icons, or spring/elastic bounce animations',
  ],

  colors: {
    light: [
      { name: 'Paper Stock', token: '--bh-surface', hex: '#EBE3D3', role: 'Uncoated warm cream poster ground' },
      { name: 'Raised Plate', token: '--bh-surface-raised', hex: '#F6F1E6', role: 'Cards, control decks, and elevated sheets' },
      { name: 'Sunk Well', token: '--bh-surface-sunk', hex: '#DDD3BF', role: 'Input fields, meter tracks, analyzer wells' },
      { name: 'Dessau Ink', token: '--bh-ink', hex: '#141210', role: 'Primary text, 2px–4px structural rules, block shadows' },
      { name: 'Muted Ink', token: '--bh-ink-muted', hex: '#5A5248', role: 'Metadata, captions, inactive tabs (≥5:1 contrast)' },
      { name: 'Drafting Line', token: '--bh-line', hex: '#C4B9A3', role: 'Non-semantic 1px hairlines and table dividers' },
      { name: 'Red Square', token: '--bh-red', hex: '#B8231A', role: 'Primary action, active tab bar, danger, active row' },
      { name: 'Yellow Triangle', token: '--bh-yellow', hex: '#E3A51A', role: 'Caution fills, highlights, constructivist mid-band' },
      { name: 'Blue Circle', token: '--bh-blue', hex: '#1F4A9E', role: 'Information, progress, active toggle, Paper focus ring' },
    ],
    dark: [
      { name: 'Night Ground', token: '--bh-surface', hex: '#121110', role: 'Warm charcoal ink canvas' },
      { name: 'Night Plate', token: '--bh-surface-raised', hex: '#1C1A18', role: 'Elevated decks, cards, and console modules' },
      { name: 'Night Well', token: '--bh-surface-sunk', hex: '#0A0908', role: 'Recessed input fields, fader wells, spectrum canvas' },
      { name: 'Paper Ink', token: '--bh-ink', hex: '#EFE7D6', role: 'Primary typography, crisp rules, offset shadows' },
      { name: 'Muted Paper', token: '--bh-ink-muted', hex: '#A39A8A', role: 'Secondary metadata and inactive controls (≥5:1)' },
      { name: 'Night Hairline', token: '--bh-line', hex: '#3A3631', role: 'Subtle horizontal rules and drafting gridlines' },
      { name: 'Night Red Square', token: '--bh-red', hex: '#EC4A36', role: 'Primary action, active indicators, alert state' },
      { name: 'Night Yellow Triangle', token: '--bh-yellow', hex: '#F2B632', role: 'Warning fills and high-contrast Night focus ring' },
      { name: 'Night Blue Circle', token: '--bh-blue', hex: '#5582E0', role: 'Active switch disc, signal progress, route selection' },
    ],
  },

  typography: {
    primary: '"Jost", "Firmament Sans", sans-serif',
    mono: '"DM Mono", monospace',
    display: '"Jost", "Baumans", sans-serif',
    notes:
      'Constructed geometric sans-serifs honouring Renner’s Futura (Jost) and Swiss grotesque precision (Firmament Sans), paired with DM Mono tabular numerals for workshop indices and Baumans for geometric stencil accents. Flush-left alignment; uppercase 0.08em tracking for all labels.',
    scale: [
      { role: 'Poster', family: 'Jost', size: '96px', weight: 800, tracking: '-0.02em', sample: 'BAUHAUS' },
      { role: 'Display', family: 'Jost', size: '64px', weight: 700, tracking: '-0.015em', sample: 'Form follows function' },
      { role: 'Headline', family: 'Jost', size: '40px', weight: 700, tracking: '-0.01em', sample: 'Dessau Sine Study IV' },
      { role: 'Construct Accent', family: 'Baumans', size: '28px', weight: 400, tracking: '0.02em', sample: 'KLANGWERK 1926' },
      { role: 'Panel Title', family: 'Firmament Sans', size: '24px', weight: 700, tracking: '-0.01em', sample: 'Workshop Schedule' },
      { role: 'Body', family: 'Jost', size: '15px', weight: 400, tracking: '0em', sample: 'Three shapes and three colours carry every meaning in this system.' },
      { role: 'Label', family: 'Jost', size: '13px', weight: 600, tracking: '0.08em', transform: 'uppercase', sample: 'PLAYBACK DECK · 01' },
      { role: 'Numeral', family: 'DM Mono', size: '32px', weight: 500, tracking: '-0.02em', sample: '01:04 / 04:18' },
      { role: 'Data Mono', family: 'DM Mono', size: '13px', weight: 400, tracking: '0.04em', sample: 'FLAC 24/48 · 118 BPM' },
    ],
  },

  textures: [
    {
      name: 'Uncoated Poster Stock',
      className: 'bh-tex-paper',
      recipe: 'Inline SVG fractalNoise paper fiber (0.14 opacity) + 4px micro-laid horizontal screen on #EBE3D3 / #121110',
      notes: 'Evokes 1926 Dessau letterpress print stock without distracting from crisp geometric typography.',
    },
    {
      name: 'Misregistered Print Block',
      className: 'bh-tex-hard-shadow',
      recipe: '2px solid ink perimeter + hard 4px 4px 0 0 solid ink offset block shadow (0px blur)',
      notes: 'Mechanical print-register elevation used exclusively for interactive hover lift and alert emphasis.',
    },
    {
      name: 'Kandinsky Triad Band',
      className: 'bh-tex-triad-stripe',
      recipe: 'Hard-stop 12px repeating bands of Red, Yellow, Blue, 4px Ink rule, and 8px ground breath',
      notes: 'Zero smooth gradients — flat pigment fields locked to the 4px/8px mathematical pitch.',
    },
    {
      name: 'Dessau 8px Drafting Grid',
      className: 'bh-tex-constructivist-grid',
      recipe: 'Perpendicular 8px hairline subdivision in --bh-line overlaid by 32px structural ink axes',
      notes: 'Exposes the Müller-Brockmann proportional module system behind every asymmetric layout.',
    },
  ],

  geometry: {
    grid: '8px base module · Asymmetric 12-column (7/5 & 8/4 splits) · 24px/32px architectural gutters',
    radii: [
      { name: 'radius-0', value: '0px', usage: 'Every rectangle: buttons, cards, inputs, tabs, meters, track rows' },
      { name: 'radius-disc', value: '50%', usage: 'Semantic circles only: active Blue Circle switch knob, status discs, rule terminals' },
    ],
    borders: '2px solid ink control frames; 3px–4px vertical poster dividers and Red active tab bars; 1px non-semantic hairlines',
    elevation: 'Flat plane by default; single hard-offset 4px 4px 0 ink shadow on hover/lift — never blurred',
  },

  motion: {
    duration: '120ms linear (controls & tactile register) · 180ms ease-out (panel reveal)',
    easing: 'linear / cubic-bezier(0.2, 0, 0, 1) — zero bounce, zero overshoot',
    pressFeedback: 'Hover lifts translate(-2px, -2px) casting a hard 4px 4px 0 ink shadow; active snaps flat into register',
    signature: 'Architectural poise: geometric switch knob slides across 24px and morphs Square → Blue Circle on activation',
  },

  dnaScores: {
    chromeMinimalism: 78,
    latentMateriality: 48,
    cornerSharpness: 100,
    typeAuthority: 96,
    accentRestraint: 68,
    infoDensity: 66,
    spatialStructure: 98,
    kineticMotion: 28,
  },

  atomic: {
    palette: ['#EBE3D3', '#141210', '#B8231A', '#E3A51A', '#1F4A9E'],
    typeFamily: 'Jost',
    typeWeight: 800,
    monoFamily: 'DM Mono',
    sampleHeading: 'FORM FOLGT FUNKTION',
    textureClass: 'bh-tex-paper',
    textureLabel: 'Dessau Paper Stock',
  },
};

function createSvgGlyph(kind, size = 10) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 12 12');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.display = 'block';
  svg.style.flex = 'none';

  if (kind === 'square') {
    const r = document.createElementNS(ns, 'rect');
    r.setAttribute('x', '1');
    r.setAttribute('y', '1');
    r.setAttribute('width', '10');
    r.setAttribute('height', '10');
    r.setAttribute('fill', 'currentColor');
    svg.appendChild(r);
  } else if (kind === 'triangle') {
    const p = document.createElementNS(ns, 'polygon');
    p.setAttribute('points', '6,1 11.5,11 0.5,11');
    p.setAttribute('fill', 'currentColor');
    svg.appendChild(p);
  } else {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', '6');
    c.setAttribute('cy', '6');
    c.setAttribute('r', '5');
    c.setAttribute('fill', 'currentColor');
    svg.appendChild(c);
  }
  return svg;
}

/**
 * Mount interactive Bauhaus & Swiss International UI primitives specimen sheet.
 */
export function mountPrimitives(container, { mode } = {}) {
  if (!container) return { destroy() {} };
  container.dataset.lang = 'bauhaus';
  if (mode === 'light' || mode === 'dark') {
    container.dataset.mode = mode;
  } else if (!container.dataset.mode) {
    container.dataset.mode = spec.defaultMode;
  }

  container.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'bh-primitives bh-tex-paper';

  // Header
  const header = document.createElement('div');
  header.className = 'bh-prim-header';
  header.innerHTML = `
    <h3 class="bh-prim-title">WERKSTATT PRIMITIVES · 8PX GRID</h3>
    <span class="bh-eyebrow">RADIUS-0 · KANDINSKY TRIAD</span>
  `;
  root.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'bh-prim-grid';

  // 1. Buttons (Primary Red Square, Secondary Ink-Outlined, Destructive)
  const btnCell = document.createElement('section');
  btnCell.className = 'bh-prim-cell';
  const btnEye = document.createElement('p');
  btnEye.className = 'bh-eyebrow';
  btnEye.textContent = '01 · ACTIONS (HARD-OFFSET REGISTER)';
  const btnRow = document.createElement('div');
  btnRow.className = 'bh-row';

  let pressCount = 0;
  const btnStatus = document.createElement('span');
  btnStatus.className = 'bh-eyebrow';
  btnStatus.textContent = 'REGISTER: IDLE · 00 IMPULSES';

  const primaryBtn = document.createElement('button');
  primaryBtn.type = 'button';
  primaryBtn.className = 'bh-btn bh-btn-primary';
  primaryBtn.appendChild(createSvgGlyph('square', 9));
  primaryBtn.appendChild(document.createTextNode('Execute'));
  primaryBtn.addEventListener('click', () => {
    pressCount += 1;
    btnStatus.textContent = `REGISTER: PRIMARY · ${String(pressCount).padStart(2, '0')} IMPULSES`;
  });

  const secondaryBtn = document.createElement('button');
  secondaryBtn.type = 'button';
  secondaryBtn.className = 'bh-btn bh-btn-secondary';
  secondaryBtn.textContent = 'Archive';
  secondaryBtn.addEventListener('click', () => {
    pressCount += 1;
    btnStatus.textContent = `REGISTER: ARCHIVE · ${String(pressCount).padStart(2, '0')} IMPULSES`;
  });

  const dangerBtn = document.createElement('button');
  dangerBtn.type = 'button';
  dangerBtn.className = 'bh-btn bh-btn-danger bh-btn-sm';
  dangerBtn.appendChild(createSvgGlyph('square', 8));
  dangerBtn.appendChild(document.createTextNode('Purge'));
  dangerBtn.addEventListener('click', () => {
    pressCount = 0;
    btnStatus.textContent = 'REGISTER: PURGED · 00 IMPULSES';
  });

  btnRow.append(primaryBtn, secondaryBtn, dangerBtn);
  btnCell.append(btnEye, btnRow, btnStatus);

  // 2. Geometric Toggle Switch + Status Badges
  const switchCell = document.createElement('section');
  switchCell.className = 'bh-prim-cell';
  const swEye = document.createElement('p');
  swEye.className = 'bh-eyebrow';
  swEye.textContent = '02 · GEOMETRIC SWITCH & TRIAD BADGES';

  const swBtn = document.createElement('button');
  swBtn.type = 'button';
  swBtn.className = 'bh-switch';
  swBtn.setAttribute('role', 'switch');
  swBtn.setAttribute('aria-checked', 'true');
  swBtn.innerHTML = `
    <span class="bh-switch-track"><span class="bh-switch-knob"></span></span>
    <span class="bh-switch-label">GRID SNAP · BLUE CIRCLE ON</span>
  `;
  const swLabel = swBtn.querySelector('.bh-switch-label');
  swBtn.addEventListener('click', () => {
    const next = swBtn.getAttribute('aria-checked') !== 'true';
    swBtn.setAttribute('aria-checked', String(next));
    swLabel.textContent = next ? 'GRID SNAP · BLUE CIRCLE ON' : 'GRID SNAP · INK SQUARE OFF';
  });

  const badgeRow = document.createElement('div');
  badgeRow.className = 'bh-row';
  const badges = [
    { cls: 'bh-badge bh-badge-red', kind: 'square', text: 'Danger' },
    { cls: 'bh-badge bh-badge-yellow', kind: 'triangle', text: 'Caution' },
    { cls: 'bh-badge bh-badge-blue', kind: 'circle', text: 'Signal' },
  ];
  for (const b of badges) {
    const el = document.createElement('span');
    el.className = b.cls;
    el.appendChild(createSvgGlyph(b.kind, 9));
    el.appendChild(document.createTextNode(b.text));
    badgeRow.appendChild(el);
  }
  switchCell.append(swEye, swBtn, badgeRow);

  // 3. Square-Bordered Input
  const inputCell = document.createElement('section');
  inputCell.className = 'bh-prim-cell';
  const inEye = document.createElement('p');
  inEye.className = 'bh-eyebrow';
  inEye.textContent = '03 · SQUARE-BORDERED FIELD';

  const field = document.createElement('div');
  field.className = 'bh-field';
  const fieldLabel = document.createElement('label');
  fieldLabel.className = 'bh-field-label';
  const inputId = `bh-prim-in-${Math.random().toString(36).slice(2, 7)}`;
  fieldLabel.setAttribute('for', inputId);
  const labelText = document.createElement('span');
  labelText.textContent = 'Catalogue Code';
  const charCount = document.createElement('span');
  charCount.className = 'bh-eyebrow';
  charCount.textContent = '10 CHARS';
  fieldLabel.append(labelText, charCount);

  const input = document.createElement('input');
  input.id = inputId;
  input.type = 'text';
  input.className = 'bh-input';
  input.value = 'DESSAU-026';
  input.placeholder = 'ENTER CODE...';
  input.addEventListener('input', () => {
    charCount.textContent = `${String(input.value.length).padStart(2, '0')} CHARS`;
  });

  field.append(fieldLabel, input);
  inputCell.append(inEye, field);

  // 4. Range Control + Sharp Segmented Meter
  const meterCell = document.createElement('section');
  meterCell.className = 'bh-prim-cell';
  const mEye = document.createElement('p');
  mEye.className = 'bh-eyebrow';
  mEye.textContent = '04 · SEGMENTED METER & FADER';

  const meter = document.createElement('div');
  meter.className = 'bh-meter';
  const meterHead = document.createElement('div');
  meterHead.className = 'bh-meter-head';
  const meterLbl = document.createElement('span');
  meterLbl.className = 'bh-meter-label';
  meterLbl.appendChild(createSvgGlyph('circle', 9));
  meterLbl.appendChild(document.createTextNode('Output Level'));
  const meterVal = document.createElement('span');
  meterVal.className = 'bh-meter-value';
  meterVal.textContent = '72%';
  meterHead.append(meterLbl, meterVal);

  const meterTrack = document.createElement('div');
  meterTrack.className = 'bh-meter-track';
  const meterFill = document.createElement('div');
  meterFill.className = 'bh-meter-fill';
  meterFill.style.width = '72%';
  meterTrack.appendChild(meterFill);

  const range = document.createElement('input');
  range.type = 'range';
  range.min = '0';
  range.max = '100';
  range.value = '72';
  range.className = 'bh-range';
  range.setAttribute('aria-label', 'Output level percentage');
  range.addEventListener('input', () => {
    const v = Number(range.value);
    meterFill.style.width = `${v}%`;
    meterVal.textContent = `${v}%`;
    meterFill.style.background =
      v >= 85 ? 'var(--bh-red)' : v >= 60 ? 'var(--bh-blue)' : 'var(--bh-yellow)';
  });

  meter.append(meterHead, meterTrack, range);
  meterCell.append(mEye, meter);

  // 5. Uppercase 0.08em Tracked Tabs with Red Active Bar
  const tabsCell = document.createElement('section');
  tabsCell.className = 'bh-prim-cell bh-prim-cell--wide';
  const tEye = document.createElement('p');
  tEye.className = 'bh-eyebrow';
  tEye.textContent = '05 · ARCHITECTURAL TABS (0.08EM TRACKED · 4PX RED BAR)';

  const tabData = [
    { id: 'weimar', label: 'Weimar 1919', copy: 'Unification of fine craft and industrial production under Walter Gropius’s manifesto.' },
    { id: 'dessau', label: 'Dessau 1926', copy: 'Glass curtain walls, Kandinsky’s colour-form correspondence, and Herbert Bayer’s universal geometric typography.' },
    { id: 'zurich', label: 'Zurich 1958', copy: 'Josef Müller-Brockmann codifies asymmetric mathematical grids and flush-left objective typography.' },
  ];

  const tabList = document.createElement('div');
  tabList.className = 'bh-tabs-list';
  tabList.setAttribute('role', 'tablist');

  const tabPanel = document.createElement('p');
  tabPanel.className = 'bh-tab-panel';
  tabPanel.textContent = tabData[1].copy;

  const tabBtns = tabData.map((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bh-tab';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === 1 ? 'true' : 'false');
    btn.textContent = item.label;
    btn.addEventListener('click', () => {
      tabBtns.forEach((b, i) => b.setAttribute('aria-selected', i === idx ? 'true' : 'false'));
      tabPanel.textContent = item.copy;
    });
    tabList.appendChild(btn);
    return btn;
  });

  tabsCell.append(tEye, tabList, tabPanel);

  // 6. Triad-Coded Alert Banner
  const alertBanner = document.createElement('div');
  alertBanner.className = 'bh-alert bh-prim-cell--wide';
  alertBanner.setAttribute('role', 'status');

  const stripe = document.createElement('span');
  stripe.className = 'bh-alert-stripe';
  stripe.setAttribute('aria-hidden', 'true');

  const alertBody = document.createElement('div');
  alertBody.className = 'bh-alert-body';
  const alertTitle = document.createElement('div');
  alertTitle.className = 'bh-alert-title';
  alertTitle.appendChild(createSvgGlyph('triangle', 10));
  const alertHeadingText = document.createElement('span');
  alertHeadingText.textContent = 'TRIAD NOTICE · CALIBRATION READY';
  alertTitle.appendChild(alertHeadingText);

  const alertCopy = document.createElement('p');
  alertCopy.className = 'bh-alert-copy';
  alertCopy.textContent = 'Primary pigment registers aligned on 8px baseline. Zero rounded corners detected.';
  alertBody.append(alertTitle, alertCopy);

  let acknowledged = false;
  const alertAck = document.createElement('button');
  alertAck.type = 'button';
  alertAck.className = 'bh-btn bh-btn-secondary bh-btn-sm';
  alertAck.textContent = 'Verify';
  alertAck.addEventListener('click', () => {
    acknowledged = !acknowledged;
    alertHeadingText.textContent = acknowledged
      ? 'TRIAD VERIFIED · DESSAU ARCHIVE LOCKED'
      : 'TRIAD NOTICE · CALIBRATION READY';
    alertAck.textContent = acknowledged ? 'Reset' : 'Verify';
  });

  alertBanner.append(stripe, alertBody, alertAck);

  grid.append(btnCell, switchCell, inputCell, meterCell, tabsCell, alertBanner);
  root.appendChild(grid);
  container.appendChild(root);

  return {
    destroy() {
      container.innerHTML = '';
    },
  };
}
