// DE-CLARUS Design System — Chapter 07 Specification & Interactive Prototype Lab

export const spec = {
  id: 'de-clarus',
  order: 7,
  name: 'DE-CLARUS',
  shortName: 'DE-CLARUS',
  era: '2027 · Future-Past Synthesis',
  lineage: 'dwm tiling × Metro content-as-chrome × Bauhaus Jost geometry × TE tactile micro-bevels × Nothing continuous telemetry',
  tagline: 'Highly text-driven tiled typographic streams with Edge-Truth corners, Semantic Vanity Gaps, adaptive fields, and dual-register latent materiality.',
  authorAgent: 'de-clarus-core',
  defaultMode: 'light',

  manifesto: [
    {
      title: 'Content Is Chrome',
      body: 'Live data streams, Nerd Font icons, and 4-tier inverted inline tokens form the UI structure directly. No element exists merely out of convention.',
    },
    {
      title: 'Edge-Truth Corners',
      body: 'Any pane edge flush against a screen boundary or coupled sibling stays strictly 0px sharp; interior free-standing corners take light 6px rounding.',
    },
    {
      title: 'Semantic Vanity Gaps',
      body: 'Zero gap + 1px hairline seam binds coupled contexts together; a deliberate 10px vanity gap separates unrelated contexts so whitespace carries meaning.',
    },
    {
      title: 'Dual-Register Latent Materiality',
      body: 'Completely flat ink-on-field typography at rest. Active windows earn a crisp directional shadow; hovered/pressed inline tokens awaken TE-style tactile bevels and recessed wells.',
    },
    {
      title: 'Unified 1em Glyph Stream',
      body: 'JetBrains Mono Nerd Font glyphs and modern sculptural vector symbols share an identical 1em vertical rhythm so inline data sentences never wobble.',
    },
    {
      title: 'Continuous Morphing Command Bar',
      body: 'One continuous NOS-style element expands rapidly rightward (contextual detail) and vertically (multiline telemetry) instead of spawning detached popups.',
    },
  ],

  forbidden: [
    'Hamburger menus and hidden drawer navigation.',
    'Bottom tab bars.',
    'Unlabelled icon-only controls without inline text or keybind syntax.',
    'Drop shadows on inactive panes or resting passive containers.',
    'Nested rounded cards inside rounded cards.',
    'Decorative multi-color gradients or arbitrary brand accents that break monochrome field-vs-ink inversion.',
  ],

  colors: {
    light: [
      { name: 'Mineral Slate Field', token: '--dc-field (slate)', hex: '#A6B7C6', role: 'Canonical baseline resting field inspired by architectural mineral stock.' },
      { name: 'Resting Pane', token: '--dc-pane', hex: '#9EB0C0', role: 'Flush inactive tiled pane surface—zero shadow.' },
      { name: 'Active Pane', token: '--dc-pane-active', hex: '#AEC0CF', role: 'Focused window luminance step paired with directional elevation shadow.' },
      { name: 'Recessed Well', token: '--dc-well', hex: '#92A6B8', role: 'Command bar, spectrum scopes, and pressed tactile wells.' },
      { name: 'Primary Ink', token: '--dc-ink', hex: '#FFFFFF', role: 'Single crisp foreground ink + solid inverted pill fill.' },
      { name: 'Inverse Ink', token: '--dc-ink-inv', hex: '#4C6378', role: 'Legible text inside solid inverted pills and starburst badges.' },
      { name: 'Adaptive Signal', token: '--dc-signal', hex: '#FF5A00', role: 'Reserved strictly for keyboard focus, live playback, or urgent alerts.' },
      { name: 'Warm Paper Alt', token: '--dc-field (paper)', hex: '#E7E2D8', role: 'Alternative light adaptive field paired with #161412 ink.' },
    ],
    dark: [
      { name: 'Obsidian Night Field', token: '--dc-field (obsidian)', hex: '#0E1318', role: 'Deep mineral night canvas.' },
      { name: 'Resting Pane', token: '--dc-pane', hex: '#131A21', role: 'Flat inactive tiled pane surface.' },
      { name: 'Active Pane', token: '--dc-pane-active', hex: '#1A232D', role: 'Focused window surface lifted with crisp directional shadow.' },
      { name: 'Recessed Well', token: '--dc-well', hex: '#0A0E12', role: 'Command bar well and signal scope backdrop.' },
      { name: 'Primary Ink', token: '--dc-ink', hex: '#EDF2F7', role: 'High-contrast foreground text and inverted token fill.' },
      { name: 'Adaptive Signal', token: '--dc-signal', hex: '#38BDF8', role: 'Electric cobalt focus, active playback, and live telemetry indicator.' },
      { name: 'Sage Mineral Alt', token: '--dc-field (sage)', hex: '#263532', role: 'Alternative dark mineral field paired with #F2B632 signal.' },
    ],
  },

  typography: {
    display: 'Jost',
    primary: 'Selawik',
    mono: 'JetBrains Mono NF',
    notes: 'Three-voice hierarchy: JetBrains Mono Nerd Font anchors the live text stream, tabular numerals, and inline 1em Nerd Font glyphs; Selawik delivers calm humanist UI reading; Jost supplies Bauhaus geometric emphasis for titles and structural highlights.',
    scale: [
      { role: 'Highlight / Title', family: '"Jost", sans-serif', size: '34px', weight: 600, tracking: '-0.02em', sample: 'DE-CLARUS · Tiled Typographic Stream' },
      { role: 'Section Heading', family: '"Jost", sans-serif', size: '22px', weight: 600, tracking: '-0.015em', sample: 'Content Is Chrome · Latent Depth' },
      { role: 'Normal Interface', family: '"Selawik", sans-serif', size: '15px', weight: 400, tracking: '0em', sample: 'Dense information aspects balanced with idealized whitespace.' },
      { role: 'Inline Token Stream', family: '"JetBrains Mono NF", monospace', size: '13.5px', weight: 400, tracking: '0.04em', sample: '\uf073 SAT [15] (AUG) *EST* 10:53 · \uf185 80°F [SUNNY]' },
      { role: 'Tabular Telemetry', family: '"JetBrains Mono NF", monospace', size: '13px', weight: 700, tracking: '0.08em', sample: '\uf001 01:05 / 04:18 · 48.0 KHZ · -6.0 DB · 118 BPM' },
      { role: 'Dormant Chrome Micro', family: '"JetBrains Mono NF", monospace', size: '10.5px', weight: 700, tracking: '0.12em', transform: 'uppercase', sample: 'PANE 01 · COUPLED SEAM 0PX · ACTIVE SHADOW ON' },
    ],
  },

  textures: [
    {
      name: 'Mineral Adaptive Field',
      className: 'dc-tex-mineral-field',
      recipe: 'background: var(--dc-field) + subtle hairline rhythm',
      notes: 'Serene low-glare architectural field that adapts effortlessly across Slate, Obsidian, Paper, and Sage.',
    },
    {
      name: 'Positive / Negative Token Inversion',
      className: 'dc-tex-token-inversion',
      recipe: 'bare text · 1px outline pill · solid var(--dc-ink) fill',
      notes: 'Primary resting hierarchy achieved purely through ink polarity inversion rather than multi-color clutter.',
    },
    {
      name: 'Latent Tactile Micro-Bevel',
      className: 'dc-tex-latent-bevel',
      recipe: 'inset 0 1px 0 var(--dc-hi), 0 2px 5px var(--dc-sh)',
      notes: 'Completely dormant at rest; awakens on hover, focus, or press to give text tokens machined physicality.',
    },
    {
      name: 'Edge-Truth Seam & Vanity Gap',
      className: 'dc-tex-edge-seam',
      recipe: 'coupled 0px + 1px seam · distinct 10px vanity gap',
      notes: 'Spatial separation encodes semantic coupling: zero gap between related panes, open field between distinct contexts.',
    },
  ],

  geometry: {
    grid: '4px micro rhythm · 0px coupled seams · 10px semantic vanity gaps',
    borders: '1px solid var(--dc-hairline) between coupled panes; elevated hairline-strong on active window',
    elevation: 'Flat at rest; crisp directional shadow exclusively on the active pane + tactile bevels on engaged inline tokens',
    radii: [
      { name: 'Edge-Flush', value: '0px', usage: 'Any pane edge touching screen boundary or coupled sibling' },
      { name: 'Interior Pane', value: '6px', usage: 'Free-standing interior pane corners' },
      { name: 'Inline Pill', value: '999px', usage: 'Outlined & solid inverted inline data tokens' },
      { name: 'Morphing Bar', value: '12px', usage: 'Continuous command bar in expanded multiline state' },
    ],
  },

  motion: {
    duration: '45ms macro · 140ms micro',
    easing: 'cubic-bezier(0.2, 0, 0, 1)',
    pressFeedback: 'Macro pane focus snaps in 45ms; engaged inline tokens lift with tactile bevel on hover and sink into recessed well on press.',
    signature: 'Single-element Continuous Command Bar rapidly morphs rightward (contextual detail) and vertically (multiline telemetry) in 140ms.',
  },

  dnaScores: {
    chromeMinimalism: 94,
    latentMateriality: 82,
    cornerSharpness: 74,
    typeAuthority: 96,
    accentRestraint: 92,
    infoDensity: 88,
    spatialStructure: 91,
    kineticMotion: 72,
  },

  atomic: {
    palette: ['#A6B7C6', '#9EB0C0', '#0E1318', '#FFFFFF', '#FF5A00'],
    typeFamily: '"Jost", sans-serif',
    typeWeight: 600,
    monoFamily: '"JetBrains Mono NF", monospace',
    sampleHeading: 'DE-CLARUS',
    textureClass: 'dc-tex-mineral-field',
    textureLabel: 'Mineral Field + 4-Tier Tokens',
  },
};

const FIELDS = [
  { id: 'slate', label: 'SLATE', desc: '#A6B7C6 Mineral' },
  { id: 'obsidian', label: 'OBSIDIAN', desc: '#0E1318 Night' },
  { id: 'paper', label: 'PAPER', desc: '#E7E2D8 Warm' },
  { id: 'sage', label: 'SAGE', desc: '#263532 Mineral' },
];

const CMD_ACTIONS = [
  { cmd: 'field slate', icon: '\uf185', cat: 'FIELD', detail: 'Switch canvas to #A6B7C6 Mineral Slate + #FFFFFF ink inversion', action: 'slate' },
  { cmd: 'field obsidian', icon: '\uf186', cat: 'FIELD', detail: 'Switch canvas to #0E1318 Obsidian Night + #38BDF8 cobalt signal', action: 'obsidian' },
  { cmd: 'field paper', icon: '\uf0f6', cat: 'FIELD', detail: 'Switch canvas to #E7E2D8 Warm Paper + #161412 architectural ink', action: 'paper' },
  { cmd: 'field sage', icon: '\uf06c', cat: 'FIELD', detail: 'Switch canvas to #263532 Sage Mineral + #F2B632 amber signal', action: 'sage' },
  { cmd: 'toggle float chrome', icon: '\uf2d2', cat: 'CHROME', detail: 'Reveal dormant traffic-light window controls on the active pane', action: 'float' },
  { cmd: 'pulse signal alert', icon: '\uf071', cat: 'STATE', detail: 'Inject adaptive signal highlight across live inline telemetry', action: 'signal' },
];

export function mountPrimitives(container, { mode = 'light' } = {}) {
  const defaultField = mode === 'dark' ? 'obsidian' : 'slate';
  container.setAttribute('data-lang', 'de-clarus');
  container.setAttribute('data-mode', mode);
  container.setAttribute('data-field', defaultField);

  let activePane = 'a';
  let isFloating = false;
  let tempLevel = 0.72;
  let unit = 'F';
  let weather = 'SUNNY';
  let signalLit = false;
  let cmdOpen = false;
  let cmdQuery = '';
  let selectedCmdIdx = 0;

  container.innerHTML = `
    <div class="dc-shell">
      <!-- Persistent Edge-Flush Top Telemetry Bar (0px top corners) -->
      <div class="dc-topbar">
        <div class="dc-tags">
          <span class="dc-nf" style="margin-right:4px;">\uf120</span>
          ${FIELDS.map((f) => `<button type="button" class="dc-tag ${f.id === defaultField ? 'is-active' : ''}" data-dc-field="${f.id}">${f.label}</button>`).join('')}
        </div>

        <!-- Continuous NOS-Style Morphing Command Bar -->
        <div class="dc-cmd-wrap">
          <div class="dc-cmd" data-dc-cmd>
            <div class="dc-cmd-head" data-dc-cmd-trigger>
              <span class="dc-nf">\uf002</span>
              <input class="dc-cmd-input" data-dc-cmd-input type="text" placeholder="CMD /" aria-label="Continuous command bar" />
              <span class="dc-tok-dim" style="font-size:10px;" data-dc-cmd-hint>⤢</span>
            </div>
            <div class="dc-cmd-body">
              <div class="dc-cmd-body-inner">
                <div class="dc-cmd-split">
                  <div class="dc-cmd-left" data-dc-cmd-list></div>
                  <div class="dc-cmd-right" data-dc-cmd-ctx></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Workspace demonstrating Edge-Truth Corners + Semantic Vanity Gaps -->
      <div class="dc-prim-stage">
        <div class="dc-workspace">
          <!-- Coupled Pair: 0px gap + 1px hairline seam -->
          <div class="dc-coupled-row">
            <section class="dc-pane dc-flush-l is-active" data-dc-pane="a">
              <div class="dc-pane-chrome">
                <span><span class="dc-nf">\uf073</span> COUPLED PANE A · FLUSH LEFT (0PX) · ACTIVE SHADOW</span>
                <div class="dc-lights" title="Dormant contextual window controls">
                  <button type="button" class="dc-light-dot" data-dc-float title="Toggle floating chrome"></button>
                  <button type="button" class="dc-light-dot" data-dc-float title="Resize context"></button>
                  <button type="button" class="dc-light-dot is-close" data-dc-float title="Dismiss chrome"></button>
                </div>
              </div>

              <h3 class="dc-title-highlight" style="margin-bottom:4px;">Inline Token Sentence Stream</h3>
              <p class="dc-sub-ui" style="margin-bottom:14px;">Click any pill, unit circle, or I◀ gauge to feel latent tactile bevels.</p>

              <!-- Line 1: Date & Time -->
              <div class="dc-stream" style="margin-bottom:8px;">
                <span class="dc-tok-bare"><span class="dc-nf">\uf073</span> SAT</span>
                <button type="button" class="dc-tok-fill" data-dc-signal-btn>15</button>
                <button type="button" class="dc-tok-outline" data-dc-cycle-month>AUG</button>
                <span class="dc-tok-star">EST</span>
                <span class="dc-tok-bare">10:53</span>
              </div>

              <!-- Line 2: Weather & Inline I◀ Gauge -->
              <div class="dc-stream" style="margin-bottom:8px;">
                <span class="dc-gauge" data-dc-gauge title="Click to step inline gauge">
                  <span class="dc-gauge-bar">
                    <span class="dc-gauge-cap-t"></span>
                    <span class="dc-gauge-stem"></span>
                    <span class="dc-gauge-cap-b"></span>
                    <span class="dc-gauge-ptr" data-dc-gauge-ptr style="top:3px;"></span>
                  </span>
                  <span data-dc-temp-val>80°</span>
                </span>
                <button type="button" class="dc-tok-outline" style="padding:0 5px;" data-dc-unit title="Toggle unit">
                  <span class="dc-unit-circle" style="border:none;" data-dc-unit-text>F</span>
                </button>
                <span class="dc-nf" style="font-size:1.05em;">\uf185</span>
                <button type="button" class="dc-tok-fill" data-dc-weather>SUNNY</button>
              </div>

              <!-- Line 3: Event & Countdown -->
              <div class="dc-stream">
                <span class="dc-nf">\uf0a1</span>
                <span class="dc-tok-bare">WEEKLY DESIGN SYNC</span>
                <button type="button" class="dc-tok-fill" data-dc-open-cmd title="Open continuous command bar">→</button>
                <span class="dc-tok-dim">STARTING</span>
                <span class="dc-tok-under" data-dc-countdown>\uf017 6MIN</span>
              </div>
            </section>

            <section class="dc-pane dc-flush-r" data-dc-pane="b" style="border-left:1px solid var(--dc-hairline);">
              <div class="dc-pane-chrome">
                <span><span class="dc-nf">\uf1de</span> COUPLED PANE B · 0PX SEAM</span>
                <div class="dc-lights">
                  <button type="button" class="dc-light-dot" data-dc-float></button>
                  <button type="button" class="dc-light-dot" data-dc-float></button>
                  <button type="button" class="dc-light-dot is-close" data-dc-float></button>
                </div>
              </div>

              <div class="dc-stream" style="margin-bottom:10px;">
                <span class="dc-tok-dim">TIER 1 BARE</span>
                <button type="button" class="dc-tok-outline">TIER 2 OUTLINE</button>
                <button type="button" class="dc-tok-fill">TIER 3 INVERTED</button>
                <span class="dc-tok-under">TIER 4 LIVE</span>
              </div>

              <p class="dc-sub-ui" style="font-size:12.5px; margin-bottom:12px;">
                Pane A &amp; B share a related context: <strong>0px gap</strong> with a 1px hairline seam. Click Pane B to transfer the active directional elevation shadow in 45ms.
              </p>

              <div class="dc-stream">
                <button type="button" class="dc-tok-fill is-signal" data-dc-open-cmd>\uf002 EXPAND COMMAND BAR</button>
                <button type="button" class="dc-tok-outline" data-dc-float>\uf2d2 TOGGLE CHROME</button>
              </div>
            </section>
          </div>

          <!-- Unrelated Context Pane: Separated by 10px Semantic Vanity Gap -->
          <section class="dc-pane dc-flush-l dc-flush-r dc-flush-b" data-dc-pane="c">
            <div class="dc-pane-chrome">
              <span><span class="dc-nf">\uf0e7</span> UNRELATED CONTEXT PANE C · 10PX VANITY GAP ABOVE · FLUSH BOTTOM/SIDES (0PX)</span>
              <div class="dc-lights">
                <button type="button" class="dc-light-dot" data-dc-float></button>
                <button type="button" class="dc-light-dot" data-dc-float></button>
                <button type="button" class="dc-light-dot is-close" data-dc-float></button>
              </div>
            </div>
            <div class="dc-stream">
              <span class="dc-tok-bare"><span class="dc-nf">\uf120</span> EDGE-TRUTH:</span>
              <span class="dc-tok-outline">SCREEN EDGE = 0PX</span>
              <span class="dc-tok-outline">INTERIOR = 6PX</span>
              <span class="dc-tok-outline">COUPLED = 0PX SEAM</span>
              <span class="dc-tok-fill">UNRELATED = 10PX GAP</span>
              <span class="dc-tok-under" data-dc-active-readout>FOCUS: PANE A</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  `;

  const cmdEl = container.querySelector('[data-dc-cmd]');
  const cmdInput = container.querySelector('[data-dc-cmd-input]');
  const cmdList = container.querySelector('[data-dc-cmd-list]');
  const cmdCtx = container.querySelector('[data-dc-cmd-ctx]');

  function setField(fieldId) {
    container.setAttribute('data-field', fieldId);
    container.setAttribute('data-mode', fieldId === 'obsidian' || fieldId === 'sage' ? 'dark' : 'light');
    container.querySelectorAll('[data-dc-field]').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-dc-field') === fieldId);
    });
  }

  function renderCmdContent() {
    const q = cmdQuery.trim().toLowerCase();
    const matches = q
      ? CMD_ACTIONS.filter((a) => a.cmd.includes(q) || a.detail.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q))
      : CMD_ACTIONS;
    if (selectedCmdIdx >= matches.length) selectedCmdIdx = 0;

    cmdList.innerHTML = matches.length
      ? matches
          .map(
            (a, i) => `
          <button type="button" class="dc-cmd-item ${i === selectedCmdIdx ? 'is-selected' : ''}" data-cmd-idx="${i}">
            <span><span class="dc-nf" style="margin-right:5px;">${a.icon}</span>${a.cmd}</span>
            <span style="opacity:0.7; font-size:9.5px;">${a.cat}</span>
          </button>`
          )
          .join('')
      : `<div class="dc-tok-dim" style="font-size:11px; padding:4px;">No matching command</div>`;

    const sel = matches[selectedCmdIdx] || matches[0];
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    cmdCtx.innerHTML = `
      <div style="font-family:var(--dc-font-highlight); font-size:18px; font-weight:600; line-height:1.1;">${hh}:${mm} <span class="dc-tok-star" style="font-size:9px; vertical-align:middle;">LIVE</span></div>
      <div style="color:var(--dc-ink);">${sel ? sel.detail : 'Type to filter live actions and fields.'}</div>
      <div class="dc-stream" style="font-size:10px; margin-top:2px;">
        <span class="dc-tok-outline">FIELD: ${(container.getAttribute('data-field') || 'slate').toUpperCase()}</span>
        <span class="dc-tok-under">PANE ${activePane.toUpperCase()}</span>
      </div>
    `;

    cmdList.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        selectedCmdIdx = Number(btn.getAttribute('data-cmd-idx'));
        renderCmdContent();
      });
      btn.addEventListener('click', () => {
        const item = matches[Number(btn.getAttribute('data-cmd-idx'))];
        if (!item) return;
        if (['slate', 'obsidian', 'paper', 'sage'].includes(item.action)) {
          setField(item.action);
        } else if (item.action === 'float') {
          toggleFloat();
        } else if (item.action === 'signal') {
          toggleSignal();
        }
        renderCmdContent();
      });
    });
  }

  function setCmdOpen(open) {
    cmdOpen = open;
    cmdEl.classList.toggle('is-open', open);
    const hint = container.querySelector('[data-dc-cmd-hint]');
    if (hint) hint.textContent = open ? 'ESC' : '⤢';
    if (open) {
      renderCmdContent();
      cmdInput.focus();
    }
  }

  function setActivePane(id) {
    activePane = id;
    container.querySelectorAll('[data-dc-pane]').forEach((p) => {
      p.classList.toggle('is-active', p.getAttribute('data-dc-pane') === id);
    });
    const r = container.querySelector('[data-dc-active-readout]');
    if (r) r.textContent = `FOCUS: PANE ${id.toUpperCase()}`;
    if (cmdOpen) renderCmdContent();
  }

  function toggleFloat() {
    isFloating = !isFloating;
    container.querySelectorAll('[data-dc-pane]').forEach((p) => p.classList.toggle('is-floating', isFloating));
  }

  function toggleSignal() {
    signalLit = !signalLit;
    const btn = container.querySelector('[data-dc-signal-btn]');
    if (btn) btn.classList.toggle('is-signal', signalLit);
  }

  container.querySelectorAll('[data-dc-field]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setField(btn.getAttribute('data-dc-field'));
      if (cmdOpen) renderCmdContent();
    });
  });

  container.querySelectorAll('[data-dc-pane]').forEach((p) => {
    p.addEventListener('click', (e) => {
      if (e.target.closest('button, input')) return;
      setActivePane(p.getAttribute('data-dc-pane'));
    });
  });

  container.querySelectorAll('[data-dc-float]').forEach((b) => b.addEventListener('click', toggleFloat));
  container.querySelector('[data-dc-signal-btn]')?.addEventListener('click', toggleSignal);

  // Cycle months
  const months = ['AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN'];
  let mIdx = 0;
  container.querySelector('[data-dc-cycle-month]')?.addEventListener('click', (e) => {
    mIdx = (mIdx + 1) % months.length;
    e.currentTarget.textContent = months[mIdx];
  });

  // Cycle weather pill
  const weathers = ['SUNNY', 'CLOUDY', 'BREEZY', 'RAIN', 'STORM'];
  let wIdx = 0;
  container.querySelector('[data-dc-weather]')?.addEventListener('click', (e) => {
    wIdx = (wIdx + 1) % weathers.length;
    weather = weathers[wIdx];
    e.currentTarget.textContent = weather;
  });

  // Unit circle toggle
  container.querySelector('[data-dc-unit]')?.addEventListener('click', () => {
    unit = unit === 'F' ? 'C' : unit === 'C' ? 'K' : 'F';
    const ut = container.querySelector('[data-dc-unit-text]');
    const tv = container.querySelector('[data-dc-temp-val]');
    if (ut) ut.textContent = unit;
    if (tv) {
      const f = Math.round(50 + tempLevel * 42);
      const val = unit === 'F' ? `${f}°` : unit === 'C' ? `${Math.round(((f - 32) * 5) / 9)}°` : `${Math.round(((f - 32) * 5) / 9 + 273)}`;
      tv.textContent = val;
    }
  });

  // Inline I◀ gauge click step
  container.querySelector('[data-dc-gauge]')?.addEventListener('click', () => {
    tempLevel = tempLevel >= 0.9 ? 0.15 : +(tempLevel + 0.25).toFixed(2);
    const ptr = container.querySelector('[data-dc-gauge-ptr]');
    const tv = container.querySelector('[data-dc-temp-val]');
    if (ptr) ptr.style.top = `${Math.round((1 - tempLevel) * 10)}px`;
    if (tv) {
      const f = Math.round(50 + tempLevel * 42);
      tv.textContent = unit === 'F' ? `${f}°` : unit === 'C' ? `${Math.round(((f - 32) * 5) / 9)}°` : `${Math.round(((f - 32) * 5) / 9 + 273)}`;
    }
  });

  // Morphing command bar triggers
  container.querySelector('[data-dc-cmd-trigger]')?.addEventListener('click', (e) => {
    if (e.target === cmdInput) {
      if (!cmdOpen) setCmdOpen(true);
    } else {
      setCmdOpen(!cmdOpen);
    }
  });
  container.querySelectorAll('[data-dc-open-cmd]').forEach((b) => b.addEventListener('click', () => setCmdOpen(!cmdOpen)));
  cmdInput?.addEventListener('focus', () => { if (!cmdOpen) setCmdOpen(true); });
  cmdInput?.addEventListener('input', () => {
    cmdQuery = cmdInput.value;
    selectedCmdIdx = 0;
    renderCmdContent();
  });
  cmdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setCmdOpen(false);
      cmdInput.blur();
    }
  });
}
