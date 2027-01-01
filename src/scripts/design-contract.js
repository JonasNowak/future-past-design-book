/**
 * DESIGN SUBAGENT CONTRACT
 * ========================
 * Every specialist subagent exclusively owns `/home/antigravity/design-book/src/designs/<id>/`
 * and MUST export the following 3 files:
 *
 * 1) `tokens.css`
 *    - Pure Vanilla CSS.
 *    - EVERY selector MUST be strictly scoped under `[data-lang="<id>"]` so none of the 6
 *      design languages ever bleed styles into the book shell or sibling columns!
 *    - Support both `[data-lang="<id>"][data-mode="dark"]` (default) and
 *      `[data-lang="<id>"][data-mode="light"]`.
 *    - Support simulated state classes/attributes on the root wrapper:
 *      `[data-sim="rest" | "focus" | "active" | "alert"]`.
 *
 * 2) `spec.js`
 *    - Named export `spec` object:
 *      {
 *        id: string,                  // 'nothing' | 'teenage-engineering' | 'bauhaus' | 'suckless' | 'metro' | 'antigravity'
 *        order: number,               // 1..6
 *        name: string,                // Display title
 *        shortName: string,           // Compact column label
 *        era: string,                 // e.g. '2022–2026 · London'
 *        lineage: string,             // Influences & origin
 *        tagline: string,             // 1-sentence core thesis
 *        authorAgent: string,         // Subagent name (e.g. 'nothing-os-artisan')
 *        defaultMode: 'dark'|'light',
 *        manifesto: Array<{ title: string, body: string }>, // 4-6 core rules
 *        forbidden: string[],         // 4-6 banned anti-patterns
 *        colors: {
 *          dark: Array<{ name: string, token: string, hex: string, role: string }>,
 *          light: Array<{ name: string, token: string, hex: string, role: string }>,
 *        },
 *        typography: {
 *          primary: string,
 *          mono: string,
 *          display: string,
 *          notes: string,
 *          scale: Array<{ role: string, family: string, size: string, weight: number, tracking: string, transform?: string, sample: string }>
 *        },
 *        textures: Array<{ name: string, className: string, recipe: string, notes: string }>,
 *        geometry: {
 *          grid: string,
 *          radii: Array<{ name: string, value: string, usage: string }>,
 *          borders: string,
 *          elevation: string,
 *        },
 *        motion: {
 *          duration: string,
 *          easing: string,
 *          pressFeedback: string,
 *          signature: string,
 *        },
 *        dnaScores: {
 *          chromeMinimalism: number,    // 0..100 (100 = zero chrome)
 *          latentMateriality: number,   // 0..100 (100 = tactile physical/micro-depth)
 *          cornerSharpness: number,     // 0..100 (100 = strict 0px)
 *          typeAuthority: number,       // 0..100 (100 = typography IS the UI)
 *          accentRestraint: number,     // 0..100 (100 = strict mono + 1 accent)
 *          infoDensity: number,         // 0..100 (100 = maximal resolution)
 *          spatialStructure: number,    // 0..100 (100 = rigid mathematical grid/tiling)
 *          kineticMotion: number,       // 0..100 (100 = expressive fluid motion; 0 = 0ms snap)
 *        },
 *        atomic: {
 *          palette: string[],           // 5 key hexes for compare strip
 *          typeFamily: string,          // Primary display font family name
 *          typeWeight: number,
 *          monoFamily: string,
 *          sampleHeading: string,
 *          textureClass: string,
 *          textureLabel: string,
 *        }
 *      }
 *    - Named export `mountPrimitives(container, { mode })`:
 *      Renders interactive buttons (primary/secondary/destructive), toggle switch,
 *      range/knob control, text input, tabs/pivot, status badge/LED, progress meter,
 *      and alert banner authentically styled in this language inside `container`
 *      (which already has `data-lang="<id>"` and `data-mode`).
 *
 * 3) `music-mockup.js`
 *    - Named export `mountMusicMockup(container, engine, options = {})`
 *      `options`: { rendition?: 1|2|3, mode?: 'dark'|'light', compact?: boolean, showRenditionTabs?: boolean }
 *      Mounts inside `container` (which should receive `data-lang="<id>"` and `data-mode`),
 *      subscribes to `engine` (MusicEngine singleton), renders authentic DOM + SVG/Canvas
 *      visualizers for ALL THREE RENDITIONS:
 *        1 = Now Playing / Transport Deck
 *        2 = Library, Queue & Search
 *        3 = Signal, EQ & Hardware Telemetry Console
 *      Returns controller:
 *        {
 *          setRendition(1|2|3),
 *          setMode('dark'|'light'),
 *          setSimulatedState('rest'|'focus'|'active'|'alert'),
 *          destroy()
 *        }
 */

export const DNA_AXES = [
  { key: 'chromeMinimalism', label: 'Chrome Minimalism' },
  { key: 'latentMateriality', label: 'Material Depth' },
  { key: 'cornerSharpness', label: 'Corner Sharpness' },
  { key: 'typeAuthority', label: 'Type Authority' },
  { key: 'accentRestraint', label: 'Accent Restraint' },
  { key: 'infoDensity', label: 'Info Density' },
  { key: 'spatialStructure', label: 'Grid Rigor' },
  { key: 'kineticMotion', label: 'Motion Fluidity' },
];
