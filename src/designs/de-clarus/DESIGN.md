# DE-CLARUS — Design System Specification (`v0.1 Prototype`)

> *"Minimalism with latent material complexity — using the future to augment the design of the past."*

**DE-CLARUS** is a text-first, data-driven interface design language that merges `dwm`'s structural tiling discipline, Metro's *content-before-chrome* typographic clarity, Bauhaus geometric emphasis, Teenage Engineering's tactile micro-depth, and Nothing OS's continuous expressive telemetry—without copying any single ecosystem's branding.

---

## 1. Constitution & Anti-Convention Laws
1. **Content Is Chrome**: Information streams, live values, and inline tokens *are* the interface structure. Never wrap text in decorative boxes, cards, or frames merely because UI convention expects them.
2. **Dense Aspects in Idealized Whitespace**: Pack related metadata tightly into readable, sentence-like typographic streams (`SAT [15] (AUG) *EST* 10:53`), then give those clusters generous calibrated negative space to breathe.
3. **Nothing Exists by Convention**: Every border, gap, corner radius, shadow, or control must encode a live semantic distinction.
4. **Earned, Contextual Chrome**: Window titlebars, traffic-light controls, and elevation shadows are **not banned**—they are **earned**. Inactive tiled panes stay flat and chromeless; the active window earns a directional emphasis shadow, and window controls awaken strictly when context demands (floating, stacked, dragged, or hovering the top chrome edge).
5. **Banned Outright**:
   - Hamburger menus and hidden drawer navigation
   - Bottom tab bars
   - Unlabelled icon-only mystery buttons
   - Uniform decorative drop shadows on resting elements
   - Nested rounded cards inside rounded cards

---

## 2. Spatial & Edge-Truth Geometry
### Edge-Truth Corners
Corners reflect physical spatial reality rather than a single global radius:
- **Screen-edge or coupled seam**: Strict **`0px`** corner radius. Zero dead corner slivers against screen bezels or sibling panes.
- **Interior / free-standing corner**: Light calibrated rounding (`--dc-radius-inner: 6px`) creating quiet physical harmony with inline pill tokens.

### Semantic Vanity Gaps
Whitespace encodes relatedness directly:
- **Coupled / Related Contexts** (e.g., Now Playing deck + its track metadata, editor + its live output): **`0px` gap**, separated only by a `1px` hairline seam (`--dc-hairline`).
- **Distinct / Unrelated Contexts** (e.g., audio player vs. calendar telemetry): Deliberate **vanity gap (`--dc-gap-unrelated: 10px`)** revealing the underlying field.

### Reference-Faithful 4-Tier Inline Token Grammar
Hierarchy inside dense monospace sentences relies on **inline enclosure inversion** rather than boxed containers:
1. **Bare Text** (`SAT`, `WEEKLY DESIGN SYNC`, `10:53`) — ambient context and labels.
2. **Hairline Outlined Pill** (`(AUG)`, `(FLAC)`, `Ⓕ`) — secondary categorical metadata, units, and selectable filters.
3. **Solid Inverted Pill** (`[15]`, `[SUNNY]`, `[→]`, `[PLAY]`) — live active values, status assertions, and primary triggers.
4. **Underlined / Bracketed Live Readout** (`|_6MIN_`, `|_01:05/04:18_`) — ticking timers, counters, and mutable readouts.

---

## 3. Dual-Register Latent Material Complexity
At rest, `DE-CLARUS` appears completely flat, serene, and typographic—like ink printed onto a mineral field. Physical materiality is **latent**, awakening in two distinct registers only when engaged:
- **Macro Register (Active Window / Pane)**: The focused pane lifts off the field via a **crisp directional elevation shadow** (`--dc-active-shadow`) and a subtle surface luminance step (`--dc-pane-active`), while every inactive pane stays flush and shadowless.
- **Micro Register (Engaged Inline Tokens)**: On hover, keyboard focus, or press, inline pills and triggers awaken a subtle **machined tactile bevel** (top specular hairline + crisp bottom drop shadow, inverting to a **recessed well** on active press).

---

## 4. Adaptive Chromatic Fields & Accent Restraint
`DE-CLARUS` is engineered to adapt cleanly to varied background fields because resting hierarchy is carried by **monochrome field-vs-ink inversion**:
- **Mineral Slate *(Canonical Daylight Baseline)***: `#A6B7C6` field, `#FFFFFF` ink, `#FF5A00` adaptive signal.
- **Obsidian Night**: `#0F141A` field, `#EDF2F7` ink, `#38BDF8` adaptive signal.
- **Warm Paper**: `#E7E2D8` field, `#161412` ink, `#C8321E` adaptive signal.
- **Sage Mineral**: `#263532` field, `#F0F4F1` ink, `#F2B632` adaptive signal.

**Accent Law**: 95% monochrome inversion at rest; **one adaptive signal color (`--dc-signal`)** enters strictly for keyboard focus rings, active recording/playback state, or urgent alerts.

---

## 5. Three-Font Stack & Unified `1em` Glyph Stream
| Role | Typeface | Usage |
|---|---|---|
| **Main Spine (Monospace)** | `JetBrains Mono NF` | Primary text/data streams, inline token sentences, tabular numerals (`tabular-nums`), and Nerd Font glyphs |
| **Normal Interface** | `Selawik` | Calm humanist reading body, track/artist metadata, secondary UI prose |
| **Architectural Highlight** | `Jost` | Geometric Bauhaus headlines, monumental titles, structural section punctuation |

**Unified `1em` Glyph Stream**: Both Nerd Font glyphs (`JetBrains Mono NF`) and modern inline vector pictograms (starburst badges `*EST*`, inline `I◀` gauges, unit circles `Ⓕ`, directional arrows `→`) are strictly normalized to `1em` height and matching stroke weight so inline sentences never shift vertically.

---

## 6. Two-Speed Motion Physics
- **Macro Structure & Focus (`0–60ms`)**: Near-instant `dwm`-grade focus transfers, tag switches, and pane selection (`--dc-fast: 45ms`).
- **Micro Tactility & Expansion (`120–160ms`)**: Critically damped curve (`cubic-bezier(0.2, 0, 0, 1)`) for active-window elevation shadows, TE tactile token bevels, and continuous command-bar morphing.

---

## 7. Signature Navigation & Continuous Command Bar
- **Persistent Top Edge-Flush Telemetry Bar**: Docked `0px` flush to the top screen boundary, carrying `dwm`-style workspace tags and live ambient sentence telemetry.
- **Dormant Inline Context Strip**: Pane headers show only inline context text by default; window titlebars and traffic-light controls awaken only on chrome-edge hover, dragging, or floating state.
- **Continuous NOS-Style Morphing Command Bar**: A single continuous element that expands rapidly (`140ms`) **rightward** into contextual actions/details (like macOS 26 Spotlight's rightward expansion) **and vertically** into multiline telemetry (like the Nothing OS clock)—eliminating fragmented modal popups.
