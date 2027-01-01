/**
 * Teenage Engineering / Braun Dieter Rams Hardware UI Specification & Interactive Primitives
 * Author: teenage-eng-artisan
 */

export const spec = {
  id: 'teenage-engineering',
  order: 2,
  name: 'Teenage Engineering',
  shortName: 'TE / OP',
  era: '2011–2026 · Stockholm',
  lineage: 'Dieter Rams & Braun (1955–1995) → OP-1, OP-1 Field, TX-6, Pocket Operators',
  tagline:
    'Functionalism with a wink — warm molded bone or graphite enclosures, one confident #FF5A00 accent, honest rotary mechanics, and deadpan industrial telemetry.',
  authorAgent: 'teenage-eng-artisan',
  defaultMode: 'light',

  manifesto: [
    {
      title: 'Less, but better',
      body: 'Strip every decorative flourish until only functional controls and honest physical structure remain. Every seam, screw, and vent must earn its place as real device architecture.',
    },
    {
      title: 'Be honest about function',
      body: 'Form reveals interaction at a glance: raised keys look pressable, recessed wells look inset, rotary encoders carry tick rings and indicator notches, and LEDs glow only when energized.',
    },
    {
      title: 'Label everything in uppercase mono',
      body: 'Real instruments speak in tight silkscreened nomenclature. Every module, encoder, unit, and channel carries a 10–11px uppercase monospace caption tracked at 0.12–0.18em.',
    },
    {
      title: 'One hero accent, used sparingly',
      body: 'Warm Bone or Graphite neutrals own 95% of the chassis. Electric TE Orange (#FF5A00) is reserved exclusively for the primary actuator, active latch, and key indicator—supplemented only by tiny coded function dots.',
    },
    {
      title: 'Build the device, not the page',
      body: 'Never float sterile cards in empty space. Frame the entire interface as a machined hardware unit with an outer bezel, four countersunk corner screws, product wordmark, serial number, and power LED.',
    },
    {
      title: 'Add a deadpan wink',
      body: 'Sprinkle dry, plausible technical chrome—SN 01-OP, 48.0 KHZ, 24-BIT, perforated speaker vents—keeping the personality crisp and tactile without ever tipping into novelty.',
    },
  ],

  forbidden: [
    'Mushy all-over neumorphism with wide blurry shadows and no crisp 1px hairline seams',
    'Rainbow gradients or multiple competing saturated accent fills across panels',
    'Literal skeuomorphic leather, wood grain, or glossy chrome mirror reflections',
    'Unlabeled mystery icon buttons lacking uppercase monospace silkscreen captions',
    'Floating borderless web cards stripped of enclosure bezel, screws, and status telemetry',
    'Sterile pure #FFFFFF or #000000 plastic instead of warm Bone (#E7E4DA) or Graphite (#232220)',
  ],

  colors: {
    light: [
      { name: 'Desk Backdrop', token: '--te-bg', hex: '#D9D6CB', role: 'Warm stone backdrop beneath the molded enclosure' },
      { name: 'Bone Enclosure', token: '--te-enclosure', hex: '#E7E4DA', role: 'Primary outer chassis shell' },
      { name: 'Raised Panel', token: '--te-panel', hex: '#EDEBE2', role: 'Elevated modular sub-panel & neutral keycap' },
      { name: 'Specular Highlight', token: '--te-panel-2', hex: '#F3F1EA', role: 'Top bevel surface & light edge sheen' },
      { name: 'Recessed Well', token: '--te-inset', hex: '#DAD7CC', role: 'Inset input fields, knob seats, and fader slots' },
      { name: 'Chassis Ink', token: '--te-text', hex: '#2B2A26', role: 'Primary silkscreened labels & display titles' },
      { name: 'Secondary Ink', token: '--te-text-2', hex: '#6F6C63', role: 'Control sub-labels & technical readouts' },
      { name: 'Sage LCD Glass', token: '--te-lcd-bg', hex: '#B6C29C', role: 'Reflective recessed LCD display substrate' },
      { name: 'LCD Ink', token: '--te-lcd-fg', hex: '#36402B', role: 'High-contrast pixel & waveform ink on sage glass' },
      { name: 'TE Signal Orange', token: '--te-accent', hex: '#FF5A00', role: 'Single hero accent for primary action & active latch' },
      { name: 'Encoder Blue', token: '--te-dot-blue', hex: '#2D6CDF', role: 'Coded function dot / Track encoder indicator' },
      { name: 'Encoder Ochre', token: '--te-dot-amber', hex: '#F5A623', role: 'Coded function dot / Filter cutoff indicator' },
    ],
    dark: [
      { name: 'Bench Matte', token: '--te-bg', hex: '#161614', role: 'Warm charcoal desk surface behind Graphite unit' },
      { name: 'Graphite Chassis', token: '--te-enclosure', hex: '#232220', role: 'Anodized dark enclosure body' },
      { name: 'Graphite Panel', token: '--te-panel', hex: '#2B2A28', role: 'Raised control module & mechanical key surface' },
      { name: 'Machined Well', token: '--te-inset', hex: '#1B1A18', role: 'Recessed input fields, tracks, and knob seats' },
      { name: 'Silkscreen Ivory', token: '--te-text', hex: '#ECE9E0', role: 'Primary hardware legend text on Graphite' },
      { name: 'Muted Legend', token: '--te-text-2', hex: '#A8A49B', role: 'Secondary parameter & status typography' },
      { name: 'Backlit Sage LCD', token: '--te-lcd-bg', hex: '#2A3326', role: 'Night-mode dark reflective LCD cavity' },
      { name: 'Sage Phosphor', token: '--te-lcd-fg', hex: '#9DBE7E', role: 'Illuminated sage LCD waveform & timer ink' },
      { name: 'CRT Glass', token: '--te-crt-bg', hex: '#0C140C', role: 'Recessed spectrum analyzer CRT cavity' },
      { name: 'CRT Phosphor Green', token: '--te-crt-green', hex: '#5BF870', role: 'Live FFT spectrum trace & nominal telemetry' },
      { name: 'CRT Peak Amber', token: '--te-crt-amber', hex: '#FFB000', role: 'Peak clip indicators & hardware alert state' },
      { name: 'TE Signal Orange', token: '--te-accent', hex: '#FF5A00', role: 'Single hero actuator & active indicator' },
    ],
  },

  typography: {
    primary: 'Space Grotesk',
    mono: 'Space Mono',
    display: 'VT323',
    notes:
      'Hardware instruments rely on 4–5 disciplined sizes rather than an editorial ladder. Space Grotesk handles uppercase tracked wordmarks and clean key legends; Space Mono stamps every control label, unit, and serial at 9–11px with 0.12–0.18em tracking; VT323 renders crisp recessed LCD timers and readouts; Inter provides clean secondary legibility.',
    scale: [
      {
        role: 'Display Readout (LCD)',
        family: 'VT323',
        size: '26px',
        weight: 400,
        tracking: '0.06em',
        transform: 'uppercase',
        sample: '01:04 / 04:18 · 48KHZ',
      },
      {
        role: 'Product Wordmark',
        family: 'Space Grotesk',
        size: '18px',
        weight: 700,
        tracking: '0.14em',
        transform: 'uppercase',
        sample: 'OP-AUDIO FIELD',
      },
      {
        role: 'Control & Body Legend',
        family: 'Inter',
        size: '13px',
        weight: 600,
        tracking: '0.02em',
        sample: 'Dessau Sine Study IV — Tactile Deck',
      },
      {
        role: 'Silkscreen Section Label',
        family: 'Space Mono',
        size: '11px',
        weight: 700,
        tracking: '0.14em',
        transform: 'uppercase',
        sample: 'CUTOFF · LPF 3.57 KHZ',
      },
      {
        role: 'Micro Serial / Chrome',
        family: 'Space Mono',
        size: '10px',
        weight: 700,
        tracking: '0.12em',
        transform: 'uppercase',
        sample: 'SN 01-OP · CH 01 · 24-BIT',
      },
    ],
  },

  textures: [
    {
      name: 'Anodized Bead-Blast',
      className: 'te-tex-aluminum',
      recipe: 'Directional micro-brushed 4px linear grain + 0.5px speckle + crisp 1px top specular highlight & bottom seam.',
      notes: 'Used on molded Bone and Graphite enclosures to deliver machined tactility without photographic metal gloss.',
    },
    {
      name: 'Recessed Sage LCD',
      className: 'te-tex-lcd',
      recipe: 'Vertical sage gradient (#B6C29C→#AEBB92 light / #2A3326→#232B20 dark) + 3px pixel scanlines + inset bezel shadow.',
      notes: 'Always seated inside a recessed bezel well; carries dark olive or backlit sage ink for tape waveforms and timers.',
    },
    {
      name: 'CRT Phosphor Scope',
      className: 'te-tex-crt',
      recipe: 'Deep #0C140C substrate + 3px horizontal scanlines + subtle green/amber radial phosphor vignette + deep inset shadow.',
      notes: 'Dedicated to the realtime FFT spectrum analyzer and signal telemetry console in Rendition 3.',
    },
    {
      name: 'Machined Speaker Vent',
      className: 'te-tex-speaker-vent',
      recipe: 'Orthogonal 6px×6px radial-gradient micro-perforations with recessed cavity shadow and opposite specular rim.',
      notes: 'Pure CSS perforated dot-matrix grille placed in the device chrome header as an authentic Braun/OP-1 signature.',
    },
  ],

  geometry: {
    grid: 'Strict 4px modular grid (4 / 8 / 12 / 16 / 24 / 32px) with crisp 1px hairline seams between panels.',
    radii: [
      { name: 'Enclosure Shell', value: '24px', usage: 'Outer physical device bezel with countersunk corner screws' },
      { name: 'Sub-Module', value: '14px', usage: 'Grouped control panels and encoder bays' },
      { name: 'Tactile Control', value: '10px', usage: 'Mechanical keys, recessed input wells, and display bezels' },
      { name: 'Pill / Circle', value: '999px / 50%', usage: 'Sliding toggle switches, rotary knobs, LEDs, and screws' },
    ],
    borders: '1px hairline structural seams: rgba(40,36,28,0.10) on Bone; rgba(0,0,0,0.45) on Graphite.',
    elevation:
      'Crisp top specular highlight (0 1px 0 var(--te-hi) inset) + tight bottom lip + directional drop shadow; recessed wells strictly invert into inset shadows.',
  },

  motion: {
    duration: '40ms mechanical key actuation · 120ms toggle throw',
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1) — tight physical detent, zero floaty bounce',
    pressFeedback: '1px vertical keycap travel (translateY(1px)) paired with inverted inset bevel shadow',
    signature: 'Direct mechanical actuation: crisp rotary encoder notch rotation and instant LED latch transitions',
  },

  dnaScores: {
    chromeMinimalism: 38,
    latentMateriality: 94,
    cornerSharpness: 35,
    typeAuthority: 68,
    accentRestraint: 90,
    infoDensity: 72,
    spatialStructure: 88,
    kineticMotion: 42,
  },

  atomic: {
    palette: ['#E7E4DA', '#2B2A26', '#B6C29C', '#FF5A00', '#232220'],
    typeFamily: 'Space Grotesk',
    typeWeight: 700,
    monoFamily: 'Space Mono',
    sampleHeading: 'OP-1 FIELD',
    textureClass: 'te-tex-lcd',
    textureLabel: 'Sage LCD + Scanlines',
  },
};

/**
 * Interactive TE Hardware Primitives Kit
 * Mounts a framed OP-LAB 01 test rig demonstrating every atomic TE control.
 */
export function mountPrimitives(container, { mode } = {}) {
  if (!container) return null;

  container.dataset.lang = 'teenage-engineering';
  if (mode === 'dark' || mode === 'light') {
    container.dataset.mode = mode;
  } else if (!container.dataset.mode) {
    container.dataset.mode = spec.defaultMode;
  }

  let knobVal = 64;
  let progressVal = 68;
  let phantomOn = true;
  let activeMode = 'SYNTH';
  let pulseCount = 0;

  container.innerHTML = `
    <div class="te-stage">
      <section class="te-device" aria-label="Teenage Engineering Hardware Primitives">
        <i class="te-screw te-screw--tl" aria-hidden="true"></i>
        <i class="te-screw te-screw--tr" aria-hidden="true"></i>
        <i class="te-screw te-screw--bl" aria-hidden="true"></i>
        <i class="te-screw te-screw--br" aria-hidden="true"></i>

        <header class="te-header">
          <div class="te-wordmark">
            OP-LAB 01 <span class="te-wordmark-sub">PRIMITIVES</span>
          </div>
          <div class="te-header-right">
            <span class="te-micro">SN 01-OP</span>
            <span class="te-led-label"><i class="te-led is-on" data-ref="pwr-led"></i> PWR</span>
            <span class="te-speaker-vent te-tex-speaker-vent" aria-hidden="true"></span>
          </div>
        </header>

        <div class="te-stack">
          <div class="te-prim-grid">
            <!-- Tactile Buttons Module -->
            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--orange"></i> ACTUATORS</span>
                <span class="te-micro" data-ref="btn-status">READY</span>
              </div>
              <div class="te-btn-row">
                <button type="button" class="te-btn" data-action="sample">SAMPLE</button>
                <button type="button" class="te-btn te-btn--primary" data-action="transmit">TRANSMIT</button>
                <button type="button" class="te-btn te-btn--danger" data-action="erase">ERASE</button>
              </div>
            </div>

            <!-- Rotary Encoder Module -->
            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--blue"></i> ROTARY ENCODER</span>
                <span class="te-micro">DRAG / CLICK</span>
              </div>
              <div class="te-knob-inline">
                <div class="te-knob-seat te-knob-seat--lg">
                  <div
                    class="te-knob te-knob--lg"
                    data-ref="knob"
                    role="slider"
                    tabindex="0"
                    aria-label="Master gain encoder"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow="${knobVal}"
                    style="--knob-color: var(--te-accent); --angle: ${-135 + (knobVal / 100) * 270}deg;"
                  >
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <div class="te-readout-box te-tex-lcd" data-ref="knob-readout">GAIN ${String(knobVal).padStart(2, '0')}%</div>
              </div>
            </div>

            <!-- Switch + Recessed Input Module -->
            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--green"></i> PHANTOM +48V &amp; PATCH</span>
                <span class="te-led-label">
                  <i class="te-led is-on" data-ref="switch-led"></i>
                  <span data-ref="switch-text">ON</span>
                </span>
              </div>
              <div class="te-stack" style="gap: 8px;">
                <div class="te-switch-wrap">
                  <button
                    type="button"
                    class="te-switch is-on"
                    data-ref="switch"
                    role="switch"
                    aria-checked="true"
                    aria-label="Toggle +48V phantom power"
                  ></button>
                  <span class="te-micro">PREAMP BUS ACTIVE</span>
                </div>
                <input
                  type="text"
                  class="te-field"
                  data-ref="patch-input"
                  value="TAPE-LOOP-04"
                  placeholder="PATCH NAME..."
                  aria-label="Patch name"
                />
              </div>
            </div>

            <!-- Segmented Mode Chips + LCD Meter Module -->
            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--teal"></i> ENGINE MODE</span>
                <span class="te-micro" data-ref="mode-readout">MODE: SYNTH</span>
              </div>
              <div class="te-stack" style="gap: 10px;">
                <div class="te-modes" data-ref="modes">
                  <button type="button" class="te-chip is-active" data-mode-chip="SYNTH">SYNTH<i class="te-chip-dot"></i></button>
                  <button type="button" class="te-chip" data-mode-chip="DRUM">DRUM<i class="te-chip-dot"></i></button>
                  <button type="button" class="te-chip" data-mode-chip="TAPE">TAPE<i class="te-chip-dot"></i></button>
                </div>
                <div class="te-screen te-screen--lcd te-tex-lcd" style="padding: 8px 10px;">
                  <div class="te-lcd-top" style="margin-bottom: 4px;">
                    <span>BUFFER LOAD</span>
                    <span data-ref="meter-pct">${progressVal}%</span>
                  </div>
                  <div class="te-lcd-progress" data-ref="meter-bar" title="Click to set buffer level">
                    <div class="te-lcd-progress-fill" data-ref="meter-fill" style="width: ${progressVal}%;"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Deadpan Status Alert Banner -->
          <div class="te-alert-bar" role="status" data-ref="alert-bar">
            <span class="te-led-label">
              <i class="te-led is-accent" data-ref="status-led"></i>
              <span data-ref="alert-msg">SN 01-OP · 48 KHZ · 24-BIT · SYNC LOCKED</span>
            </span>
            <span class="te-micro">v2.4.1</span>
          </div>
        </div>
      </section>
    </div>
  `;

  const knobEl = container.querySelector('[data-ref="knob"]');
  const knobReadout = container.querySelector('[data-ref="knob-readout"]');
  const switchEl = container.querySelector('[data-ref="switch"]');
  const switchLed = container.querySelector('[data-ref="switch-led"]');
  const switchText = container.querySelector('[data-ref="switch-text"]');
  const modesWrap = container.querySelector('[data-ref="modes"]');
  const modeReadout = container.querySelector('[data-ref="mode-readout"]');
  const btnStatus = container.querySelector('[data-ref="btn-status"]');
  const alertMsg = container.querySelector('[data-ref="alert-msg"]');
  const statusLed = container.querySelector('[data-ref="status-led"]');
  const meterBar = container.querySelector('[data-ref="meter-bar"]');
  const meterFill = container.querySelector('[data-ref="meter-fill"]');
  const meterPct = container.querySelector('[data-ref="meter-pct"]');

  function updateKnob(val) {
    knobVal = Math.max(0, Math.min(100, Math.round(val)));
    const angle = -135 + (knobVal / 100) * 270;
    knobEl.style.setProperty('--angle', `${angle}deg`);
    knobEl.setAttribute('aria-valuenow', String(knobVal));
    knobReadout.textContent = `GAIN ${String(knobVal).padStart(2, '0')}%`;
  }

  function updateMeter(pct) {
    progressVal = Math.max(0, Math.min(100, Math.round(pct)));
    meterFill.style.width = `${progressVal}%`;
    meterPct.textContent = `${progressVal}%`;
  }

  // Pointer drag + click step on knob
  let dragging = false;
  let moved = false;
  let startY = 0;
  let startVal = knobVal;

  knobEl.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = false;
    startY = e.clientY;
    startVal = knobVal;
    knobEl.setPointerCapture(e.pointerId);
  });

  knobEl.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dy = startY - e.clientY;
    if (Math.abs(dy) > 3) moved = true;
    updateKnob(startVal + dy * 0.8);
  });

  knobEl.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    try { knobEl.releasePointerCapture(e.pointerId); } catch (_) {}
    if (!moved) {
      updateKnob(knobVal >= 95 ? 10 : knobVal + 10);
    }
  });

  knobEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      updateKnob(knobVal + 5);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      updateKnob(knobVal - 5);
    }
  });

  // Switch toggle
  switchEl.addEventListener('click', () => {
    phantomOn = !phantomOn;
    switchEl.classList.toggle('is-on', phantomOn);
    switchEl.setAttribute('aria-checked', String(phantomOn));
    switchLed.classList.toggle('is-on', phantomOn);
    switchText.textContent = phantomOn ? 'ON' : 'OFF';
    alertMsg.textContent = phantomOn
      ? 'SN 01-OP · +48V BUS ENGAGED · 48 KHZ'
      : 'SN 01-OP · +48V BYPASS · LINE LEVEL';
  });

  // Mode chips
  modesWrap.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-mode-chip]');
    if (!chip) return;
    activeMode = chip.dataset.modeChip;
    modesWrap.querySelectorAll('.te-chip').forEach((el) => {
      el.classList.toggle('is-active', el === chip);
    });
    modeReadout.textContent = `MODE: ${activeMode}`;
    alertMsg.textContent = `SN 01-OP · ENGINE ${activeMode} · 48 KHZ`;
  });

  // Buttons
  container.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.action;
      if (act === 'sample') {
        pulseCount += 1;
        btnStatus.textContent = `CAP #${String(pulseCount).padStart(2, '0')}`;
        updateMeter(Math.min(100, progressVal + 12));
        statusLed.className = 'te-led is-on';
        alertMsg.textContent = `SN 01-OP · SAMPLE BUFFERED (#${pulseCount}) · 48 KHZ`;
      } else if (act === 'transmit') {
        btnStatus.textContent = 'TX OK';
        statusLed.className = 'te-led is-accent';
        alertMsg.textContent = `SN 01-OP · TX ${activeMode} @ ${knobVal}% · 48 KHZ`;
      } else if (act === 'erase') {
        btnStatus.textContent = 'CLEARED';
        updateMeter(12);
        statusLed.className = 'te-led is-warn';
        alertMsg.textContent = 'SN 01-OP · REEL BUFFER CLEARED · STANDBY';
      }
    });
  });

  // Interactive LCD progress bar
  meterBar.addEventListener('click', (e) => {
    const rect = meterBar.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
    updateMeter(ratio * 100);
  });

  return {
    setMode(nextMode) {
      if (nextMode === 'dark' || nextMode === 'light') {
        container.dataset.mode = nextMode;
      }
    },
    destroy() {
      container.innerHTML = '';
    },
  };
}
