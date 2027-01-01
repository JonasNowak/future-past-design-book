---
name: de-clarus-ui
description: Author interfaces in DE-CLARUS — a text-first, data-driven design language blending dwm hairline tiling, Edge-Truth corners, Semantic Vanity Gaps, 4-tier monochrome-inverted inline token streams, JetBrains Mono NF / Selawik / Jost typography, Dual-Register Latent Materiality, and a Continuous NOS-style morphing command bar.
---

# DE-CLARUS UI Authoring Skill (`--dc-*`)

Use this skill whenever designing or building UI in **DE-CLARUS**.

## Core Invariants (Never Violate)
1. **Content Is Chrome**: Present live data as crisp, sentence-like inline token streams (`SAT [15] (AUG) *EST* 10:53`) in idealized whitespace rather than boxing every widget in a card.
2. **Edge-Truth Corners**: Any pane side touching a screen edge or coupled pane MUST have `border-radius: 0px` on that side; interior free corners use `--dc-radius-inner` (`6px`).
3. **Semantic Vanity Gaps**:
   - Coupled / related panes: `gap: 0`, separated by `1px solid var(--dc-hairline)`.
   - Unrelated / distinct contexts: `gap: var(--dc-gap-unrelated)` (`10px`).
4. **Dual-Register Latent Materiality**:
   - Resting panes and text stay **completely flat** (zero shadows, zero bevels).
   - **Active window** lifts with `box-shadow: var(--dc-active-shadow)` + `var(--dc-pane-active)`.
   - **Hovered/focused inline tokens** reveal subtle tactile bevels (`--dc-bevel-raise`) or recessed wells (`--dc-bevel-inset`) on press.
5. **Dormant Contextual Chrome**: Keep window titlebars and traffic-light controls hidden on tiled panes until hovered on the top chrome edge or set to floating mode.
6. **Three-Font Stack**:
   - Main data stream & Nerd Font icons: `"JetBrains Mono NF", "JetBrains Mono", monospace` (`font-variant-numeric: tabular-nums`)
   - Normal interface / reading copy: `"Selawik", system-ui, sans-serif`
   - Architectural highlights / titles: `"Jost", sans-serif`
7. **Unified `1em` Glyph Stream**: Normalize all Nerd Font icons and inline SVG symbols (`I◀` gauges, starbursts, unit circles) to `1em` line-height so inline text streams never wobble vertically.
8. **Two-Speed Physics**: Macro focus/pane switches at `45ms`; micro bevels, shadows, and Continuous Command Bar expansions at `140ms cubic-bezier(0.2, 0, 0, 1)`.
9. **Continuous Command Bar**: Build search/actions as one single continuous element that expands rapidly rightward (contextual detail) and vertically (multiline telemetry) rather than spawning detached popups.

## Forbidden Anti-Patterns
- Never use hamburger menus or bottom tab bars.
- Never place unlabelled icon-only controls without inline text or keybind syntax.
- Never cast drop shadows on inactive panes or passive containers.
- Never nest rounded cards inside rounded cards.
- Never rely on multi-color gradients or arbitrary brand accents—keep 95% pure monochrome field-vs-ink inversion + 1 adaptive `--dc-signal` accent.

## Token Reference
Load `tokens.css` (scoped under `[data-lang="de-clarus"]`) or `tokens.json`. Switch adaptive background fields via `data-field="slate" | "obsidian" | "paper" | "sage"`.
