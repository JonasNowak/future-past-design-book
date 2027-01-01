/**
 * suckless (dwm / st / dmenu / surf / sent) — Design Language Specification
 * Grounded directly in dwm/config.def.h, st/config.def.h, dmenu/config.def.h,
 * and suckless.org/philosophy.
 */

export const spec = {
  id: 'suckless',
  order: 4,
  name: 'suckless',
  shortName: 'suckless',
  era: '2006–2026 · X11 / Unix',
  lineage: 'Unix Philosophy · Plan 9 (rio / acme) · dwm · st · dmenu · surf · sent',
  tagline:
    'Simplicity, clarity, and frugality: zero chrome, 1px borders, 0ms latency, and compile-time control.',
  authorAgent: 'suckless-artisan',
  defaultMode: 'dark',

  manifesto: [
    {
      title: 'Simplicity, Clarity, Frugality',
      body: 'As suckless.org/philosophy states: "The more code lines you have removed, the more progress you have made." Every rendered pixel, border, and glyph must transmit state—never ornament.',
    },
    {
      title: 'Configuration Is config.h',
      body: 'No runtime settings dialogs, no theme marketplaces, no bloated JSON/Lua parsers. Palette, borderpx = 1, mfact = 0.55, and keybindings live as static C constants compiled straight into the binary.',
    },
    {
      title: 'Dynamic Master-Stack Tiling',
      body: 'dwm replaces overlapping window chrome with deterministic master-stack splits ([]=, [M], ><>). Focus is declared by a single 1px col_cyan (#005577) border and inverted status highlight.',
    },
    {
      title: 'Zero-Latency Keyboard Primacy',
      body: 'Every state transition executes in 0ms with zero easing or fade. Actions are explicitly bound and legible inline: [spc], [j/k], [h/l], [/], and Mod1+1..9 tag switches.',
    },
    {
      title: 'Maximal Information Resolution',
      body: 'Fixed-width monospace cell grids (st), single-row [1][2][3] tag bars, dmenu stdin/stdout filter prompts, and Unicode/ASCII block meters deliver full telemetry with zero wasted pixels.',
    },
  ],

  forbidden: [
    'Rounded corners (border-radius > 0px) — all X11 geometry is strictly orthogonal rectangles',
    'CSS transitions, easing curves, or decorative animations — every state snap is 0ms',
    'Drop shadows, blurs, gradients, or translucency — flat solid X11 fills only',
    'Decorative icons, avatars, or cover-art chrome — bracketed text and block glyphs only',
    'Proportional display typography or ornamental whitespace — strict monospace grid throughout',
    'Nested preference drawers or modal bloat — state and controls stay inline and immediate',
  ],

  colors: {
    dark: [
      {
        name: 'col_gray1 (SchemeNorm bg)',
        token: '--sl-gray1',
        hex: '#222222',
        role: 'Primary dwm bar, unfocused client surface, and default canvas',
      },
      {
        name: 'col_gray2 (SchemeNorm border)',
        token: '--sl-gray2',
        hex: '#444444',
        role: 'Unfocused 1px window border (borderpx = 1) and table hairlines',
      },
      {
        name: 'col_gray3 (SchemeNorm fg)',
        token: '--sl-gray3',
        hex: '#bbbbbb',
        role: 'Primary monospace body text, inactive tags, and tabular values',
      },
      {
        name: 'col_gray4 (SchemeSel fg)',
        token: '--sl-gray4',
        hex: '#eeeeee',
        role: 'Focused / selected foreground text over col_cyan',
      },
      {
        name: 'col_cyan (SchemeSel bg/border)',
        token: '--sl-cyan',
        hex: '#005577',
        role: 'Active tag, selected dmenu row, and focused 1px window border',
      },
      {
        name: 'col_urgent (UrgentHint)',
        token: '--sl-alert',
        hex: '#cc3333',
        role: 'Urgent xrun alert banner, clip indicator, and destructive [!kill]',
      },
    ],
    light: [
      {
        name: 'paper_bg (sent canvas)',
        token: '--sl-gray1',
        hex: '#ffffff',
        role: 'Stark sent black-on-white daylight canvas for maximum contrast',
      },
      {
        name: 'rule_gray (1px border)',
        token: '--sl-gray2',
        hex: '#cccccc',
        role: 'Unfocused 1px pane border and dense tabular cell divider',
      },
      {
        name: 'ink_fg (SchemeNorm fg)',
        token: '--sl-gray3',
        hex: '#222222',
        role: 'High-contrast monospace ink for body rows and status text',
      },
      {
        name: 'sel_fg (SchemeSel fg)',
        token: '--sl-gray4',
        hex: '#ffffff',
        role: 'Inverted foreground glyph ink inside active col_cyan bands',
      },
      {
        name: 'col_cyan (SchemeSel bg/border)',
        token: '--sl-cyan',
        hex: '#005577',
        role: 'Invariant dwm cyan selection fill and focused 1px border',
      },
      {
        name: 'col_urgent (UrgentHint)',
        token: '--sl-alert',
        hex: '#cc3333',
        role: 'Stark inverted alert bar and destructive command highlight',
      },
    ],
  },

  typography: {
    primary: '"JetBrains Mono", "Space Mono", monospace',
    mono: '"JetBrains Mono", "Space Mono", monospace',
    display: '"JetBrains Mono", "Space Mono", monospace',
    notes:
      'dwm, dmenu, and st enforce a single fixed-width monospace font ("monospace:size=10" / pixelsize=12) with cwscale = 1.0, chscale = 1.0, and tabular numerals. Hierarchy is communicated via SchemeSel color inversion, uppercase key columns, and 1px rules—never decorative font pairings.',
    scale: [
      {
        role: 'Keybind / Telemetry Strip',
        family: 'JetBrains Mono',
        size: '9.5px',
        weight: 400,
        tracking: '0em',
        sample: '[spc]toggle [p/n]trk [h/l]vol [/]dmenu [1-3]tag',
      },
      {
        role: 'dwm Tag Bar & Status',
        family: 'JetBrains Mono',
        size: '10.5px',
        weight: 700,
        tracking: '0em',
        sample: '[1:play][2:queue][3:dsp] | >=< | 48kHz 24b',
      },
      {
        role: 'st Table Row / Metadata',
        family: 'JetBrains Mono',
        size: '11px',
        weight: 400,
        tracking: '0em',
        sample: '03  Zero Chrome Protocol    tty0 / dwm   132  03:16',
      },
      {
        role: 'dmenu Filter Prompt',
        family: 'JetBrains Mono',
        size: '12px',
        weight: 700,
        tracking: '0em',
        sample: 'filter> suckless_terminal [1/6]',
      },
      {
        role: 'sent Plaintext Headline',
        family: 'Space Mono',
        size: '18px',
        weight: 700,
        tracking: '-0.02em',
        sample: 'software that sucks less',
      },
    ],
  },

  textures: [
    {
      name: 'st Cell Raster',
      className: 'sl-tex-cellgrid',
      recipe: '12×18px orthogonal 1px cell lattice (cwscale=1.0, chscale=1.0) + block cursor fill',
      notes: 'Every character in st occupies an exact integer bounding box with zero subpixel drift.',
    },
    {
      name: 'dwm 1px Master-Stack',
      className: 'sl-tex-1px-tiling',
      recipe: 'borderpx=1; mfact=0.55 cyan-framed master pane + stacked #444444 client panes',
      notes: 'Tiling geometry consumes 100% of viewport resolution with zero desktop wallpaper waste.',
    },
    {
      name: 'dwm Status Bar Strip',
      className: 'sl-tex-status-bar',
      recipe: 'Single-row topbar=1 with occupied-tag 3px corner box, SchemeSel tag, and root status',
      notes: 'Status text is read directly from the X11 root window WM_NAME property.',
    },
    {
      name: 'dmenu SchemeSel Band',
      className: 'sl-tex-inverted-sel',
      recipe: 'Flat #005577 cyan inversion band + #eeeeee foreground glyph + 1px row hairlines',
      notes: 'Zero gradients or hover glows; active selection is a binary foreground/background swap.',
    },
  ],

  geometry: {
    grid: 'Dynamic master-stack tiling (mfact = 0.55, nmaster = 1) over strict 1ch monospace cell columns',
    radii: [
      { name: 'Windows & Panes', value: '0px', usage: 'All dwm clients, st buffers, and split frames' },
      { name: 'Buttons & Tags', value: '0px', usage: 'dmenu bracket actions, dwm [1]..[9] tags, inputs' },
      { name: 'Meters & Alerts', value: '0px', usage: 'ASCII/block progress bars, spectrum cells, urgent strips' },
    ],
    borders: 'Strict 1px solid (borderpx = 1): #444444 SchemeNorm, #005577 SchemeSel, #cc3333 UrgentHint',
    elevation: '0dp flat X11 framebuffer — zero drop shadows, zero blur, zero overlapping z-layers',
  },

  motion: {
    duration: '0ms (instantaneous X11 redraw)',
    easing: 'none (discrete binary snap)',
    pressFeedback: 'Immediate SchemeNorm ↔ SchemeSel inversion (#005577 bg / #eeeeee fg)',
    signature: 'Zero-latency focus and tag switch: state updates commit on the exact input frame.',
  },

  dnaScores: {
    chromeMinimalism: 100,
    latentMateriality: 5,
    cornerSharpness: 100,
    typeAuthority: 95,
    accentRestraint: 96,
    infoDensity: 100,
    spatialStructure: 98,
    kineticMotion: 0,
  },

  atomic: {
    palette: ['#222222', '#444444', '#bbbbbb', '#eeeeee', '#005577'],
    typeFamily: 'JetBrains Mono',
    typeWeight: 700,
    monoFamily: 'JetBrains Mono',
    sampleHeading: '[1] []= zero chrome',
    textureClass: 'sl-tex-1px-tiling',
    textureLabel: '1px Master-Stack',
  },
};

function buildAsciiRange(pct, width = 10) {
  const filled = Math.round((pct / 100) * width);
  const left = '='.repeat(Math.max(0, Math.min(width, filled)));
  const right = '-'.repeat(Math.max(0, width - filled));
  return `[${left}|${right}]`;
}

function buildBlockProgress(pct, width = 16) {
  const filled = Math.round((pct / 100) * width);
  return {
    filled: '█'.repeat(Math.max(0, Math.min(width, filled))),
    empty: '░'.repeat(Math.max(0, width - filled)),
  };
}

/**
 * Renders interactive suckless UI primitives inside `container`.
 */
export function mountPrimitives(container, { mode } = {}) {
  if (!container) return;
  container.setAttribute('data-lang', 'suckless');
  if (mode === 'dark' || mode === 'light') {
    container.setAttribute('data-mode', mode);
  } else if (!container.getAttribute('data-mode')) {
    container.setAttribute('data-mode', spec.defaultMode);
  }

  let toggleOn = true;
  let rangePct = 60;
  let progressPct = 75;
  let activeTag = 1;
  let alertAcked = false;
  const tagLabels = {
    1: '1:term (st)',
    2: '2:web (surf)',
    3: '3:dsp (mpc)',
    4: '4:src (config.h)',
  };

  container.innerHTML = `
    <div class="sl-prim-root">
      <div class="sl-prim-bar">
        <span>suckless/primitives · borderpx=1 · 0ms</span>
        <span class="sl-prim-echo">&gt; ready</span>
      </div>
      <div class="sl-prim-grid">
        <!-- 1. dmenu-style bracketed buttons -->
        <div class="sl-prim-cell">
          <div class="sl-prim-label">
            <span>01 / dmenu Actions</span>
            <span>SchemeSel | SchemeNorm | Urgent</span>
          </div>
          <div class="sl-prim-row">
            <button type="button" class="sl-btn sl-btn-primary" data-act="play">[play]</button>
            <button type="button" class="sl-btn" data-act="stop">[stop]</button>
            <button type="button" class="sl-btn sl-btn-danger" data-act="kill">[!kill]</button>
          </div>
        </div>

        <!-- 2. Boolean toggle + Plain text status tag -->
        <div class="sl-prim-cell">
          <div class="sl-prim-label">
            <span>02 / Toggle &amp; Status Tag</span>
            <span>binary [x]/[ ]</span>
          </div>
          <div class="sl-prim-row" style="justify-content: space-between;">
            <button type="button" class="sl-btn is-active" data-toggle>[x] lockfullscreen</button>
            <span class="sl-status-tag" data-status>[OK] tty0 · 48kHz · 0ms</span>
          </div>
        </div>

        <!-- 3. ASCII range bar -->
        <div class="sl-prim-cell">
          <div class="sl-prim-label">
            <span>03 / ASCII Range Control</span>
            <span>step ±10%</span>
          </div>
          <div class="sl-prim-row">
            <button type="button" class="sl-step-btn" data-rstep="-10">[-]</button>
            <span class="sl-ascii-bar-track" data-range-track title="Click to set level"></span>
            <button type="button" class="sl-step-btn" data-rstep="10">[+]</button>
            <span data-range-val>60%</span>
          </div>
        </div>

        <!-- 4. Single-line prompt input -->
        <div class="sl-prim-cell">
          <div class="sl-prim-label">
            <span>04 / dmenu Single-Line Prompt</span>
            <span>stdin filter</span>
          </div>
          <div class="sl-prompt-wrap">
            <span class="sl-prompt-prefix">&gt;</span>
            <input type="text" class="sl-prompt-input" data-prompt-in value="dwm -v" aria-label="dmenu prompt" />
            <span class="sl-prompt-meta" data-prompt-len>len:6</span>
          </div>
        </div>

        <!-- 5. dwm tag bar -->
        <div class="sl-prim-cell">
          <div class="sl-prim-label">
            <span>05 / dwm Tag Bar</span>
            <span data-tag-readout>1:term (st)</span>
          </div>
          <div class="sl-prim-row">
            <div class="sl-tagbar" role="tablist" aria-label="dwm tags">
              <button type="button" class="sl-tag is-occupied is-active" data-tag="1">[1]</button>
              <button type="button" class="sl-tag is-occupied" data-tag="2">[2]</button>
              <button type="button" class="sl-tag is-occupied" data-tag="3">[3]</button>
              <button type="button" class="sl-tag" data-tag="4">[4]</button>
            </div>
            <span class="sl-status-tag">[]= mfact:0.55</span>
          </div>
        </div>

        <!-- 6. ASCII block progress bar -->
        <div class="sl-prim-cell">
          <div class="sl-prim-label">
            <span>06 / Block Progress Meter</span>
            <span>click to seek</span>
          </div>
          <div class="sl-prim-row">
            <span class="sl-ascii-bar-track" data-prog-track title="Click to seek progress"></span>
            <span data-prog-val>75%</span>
          </div>
        </div>

        <!-- 7. Stark inverted alert bar -->
        <div class="sl-prim-cell">
          <div class="sl-prim-label">
            <span>07 / Stark Urgent Alert</span>
            <span>UrgentHint #cc3333</span>
          </div>
          <div class="sl-alert-bar" data-alert-bar>
            <span data-alert-msg>[!WARN] hw:0,0 buffer xrun (2ms)</span>
            <button type="button" class="sl-btn" data-alert-ack>[ack]</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const echoEl = container.querySelector('.sl-prim-echo');
  const toggleBtn = container.querySelector('[data-toggle]');
  const statusEl = container.querySelector('[data-status]');
  const rangeTrack = container.querySelector('[data-range-track]');
  const rangeVal = container.querySelector('[data-range-val]');
  const promptIn = container.querySelector('[data-prompt-in]');
  const promptLen = container.querySelector('[data-prompt-len]');
  const tagReadout = container.querySelector('[data-tag-readout]');
  const tagBtns = container.querySelectorAll('[data-tag]');
  const progTrack = container.querySelector('[data-prog-track]');
  const progVal = container.querySelector('[data-prog-val]');
  const alertBar = container.querySelector('[data-alert-bar]');
  const alertMsg = container.querySelector('[data-alert-msg]');
  const alertAck = container.querySelector('[data-alert-ack]');

  function renderRange() {
    rangeTrack.textContent = buildAsciiRange(rangePct, 10);
    rangeVal.textContent = `${String(rangePct).padStart(3, ' ')}%`;
  }

  function renderProgress() {
    const b = buildBlockProgress(progressPct, 16);
    progTrack.innerHTML = `[<span class="sl-ascii-bar-fill">${b.filled}</span>${b.empty}]`;
    progVal.textContent = `${String(progressPct).padStart(3, ' ')}%`;
  }

  function setEcho(msg) {
    echoEl.textContent = `> ${msg}`;
  }

  renderRange();
  renderProgress();

  container.querySelectorAll('[data-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-act');
      if (act === 'play') {
        statusEl.textContent = '[RUN] tty0 · 48kHz · 0ms';
        setEcho('exec: play (exit 0)');
      } else if (act === 'stop') {
        statusEl.textContent = '[STOP] tty0 · idle';
        setEcho('exec: stop (exit 0)');
      } else if (act === 'kill') {
        statusEl.textContent = '[KILL] SIGKILL sent';
        setEcho('exec: kill -9 (exit 137)');
      }
    });
  });

  toggleBtn.addEventListener('click', () => {
    toggleOn = !toggleOn;
    toggleBtn.textContent = `${toggleOn ? '[x]' : '[ ]'} lockfullscreen`;
    toggleBtn.classList.toggle('is-active', toggleOn);
    setEcho(`lockfullscreen=${toggleOn ? 1 : 0}`);
  });

  container.querySelectorAll('[data-rstep]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const delta = Number(btn.getAttribute('data-rstep'));
      rangePct = Math.max(0, Math.min(100, rangePct + delta));
      renderRange();
      setEcho(`level=${rangePct}%`);
    });
  });

  rangeTrack.addEventListener('click', (e) => {
    const rect = rangeTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    rangePct = Math.round(ratio * 10) * 10;
    renderRange();
    setEcho(`level=${rangePct}%`);
  });

  promptIn.addEventListener('input', () => {
    promptLen.textContent = `len:${promptIn.value.length}`;
  });

  promptIn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      setEcho(`spawn: ${promptIn.value || '(empty)'}`);
    }
  });

  tagBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTag = Number(btn.getAttribute('data-tag'));
      tagBtns.forEach((b) => {
        b.classList.toggle('is-active', Number(b.getAttribute('data-tag')) === activeTag);
      });
      tagReadout.textContent = tagLabels[activeTag] || `tag:${activeTag}`;
      setEcho(`view(1 << ${activeTag - 1})`);
    });
  });

  progTrack.addEventListener('click', (e) => {
    const rect = progTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    progressPct = Math.round(ratio * 100);
    renderProgress();
    setEcho(`seek=${progressPct}%`);
  });

  alertAck.addEventListener('click', () => {
    alertAcked = !alertAcked;
    alertBar.classList.toggle('is-acked', alertAcked);
    alertMsg.textContent = alertAcked
      ? '[ACK] hw:0,0 xrun cleared'
      : '[!WARN] hw:0,0 buffer xrun (2ms)';
    alertAck.textContent = alertAcked ? '[rst]' : '[ack]';
    setEcho(alertAcked ? 'urgent: cleared' : 'urgent: raised');
  });
}
