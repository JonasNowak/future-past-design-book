/* empty css                        */var e={id:`nothing`,order:1,name:`Nothing OS 5`,shortName:`Nothing`,era:`2022–2026 · London`,lineage:`Braun industrial honesty · Teenage Engineering hardware discipline · Industrial dot-matrix printers · Olivetti Lexikon 82 · OLED Android 17 minimalism`,tagline:`Technical warmth on true OLED black: monochrome hardware inversion, frosted OS 5 glass, dot-matrix numerals, and surgical #D71921 signal red.`,authorAgent:`nothing-os-artisan`,defaultMode:`dark`,manifesto:[{title:`True OLED Void & Monochrome Inversion`,body:`Dark mode starts at true #000000—never muddy near-black. Active controls do not colorize; they invert cleanly (white track with black knob in dark mode; #0A0A0A fill with white ink in light mode).`},{title:`Signal Red Budget: 0–2 Focal Points`,body:`Canonical device-measured #D71921 is a hardware recording LED, destructive confirm, alert threshold, or companion primary CTA—never navigation chrome, body copy, or routine switches. On press, red darkens to #B21319.`},{title:`OS 5 Frosted Surfaces & Single Hairline`,body:`Translucent cards use rgba(20, 20, 20, 0.66) + blur(24px) saturate(1.4) over a subtle 16px micro-dot substrate with exactly ONE 1px hairline border. Modals and alerts fall back to solid #141414 / #FFFFFF—never double-frosted.`},{title:`Three-Tier Type Discipline`,body:`Geist carries functional UI, Geist Mono drives tabular telemetry and OS 5 metrics, and Doto (kept at weight 400–500 with high roundness) is reserved exclusively for hero dot-matrix numerals and logotype moments.`},{title:`Complete Circles & Zero Emoji Icons`,body:`Every dot-matrix glyph is built from complete, unclipped circular LED cells (9×9 status or 25×25 hero Glyph Matrix). Functional icons are 1.5–2px monochrome inline SVG outlines—never platform emoji characters.`},{title:`Mechanical Motion & Sliding Selection`,body:`Selection physically moves: segmented pills slide an inverted thumb across slots (280ms cubic-bezier(0.4,0,0.2,1)), presses depress to scale(0.97) in 140ms, and LEDs pulse in discrete steps(4) ticks with zero bouncy springs.`}],forbidden:[`Drop shadows or colored neon glows anywhere on cards, headers, or marks (only monochrome white Glyph optical bloom is allowed).`,`Near-black dark canvas backgrounds (#0D0D0D, #121212) instead of true OLED #000000.`,`Using #D71921 signal red on navigation tabs, standard switches, dividers, body text, or more than 2 regions per screen.`,`Rendering Doto at heavy weights (700–900) where adjacent dots smear together, or setting body paragraphs in dot-matrix type.`,`Unicode symbol characters (⏮ ⏭ ✕ ◎ ❚❚) in place of geometric inline SVG strokes or dot matrices.`,`Instant fill-swaps on segmented controls instead of a physically sliding thumb, or lightening signal red on press.`],colors:{dark:[{name:`OLED Black`,token:`--nt-bg`,hex:`#000000`,role:`True OLED canvas background`},{name:`OS 5 Frost Base`,token:`--nt-surface-fallback`,hex:`#141414`,role:`Solid overlay fallback; rgba(20,20,20,0.66) + 24px blur for cards`},{name:`System Surface`,token:`--nt-surface-solid`,hex:`#1B1B1B`,role:`Settings cards, Quick Settings tiles, pill search bars`},{name:`Elevated Surface`,token:`--nt-surface-elevated`,hex:`#242424`,role:`Pressed cards, inactive switch tracks, raised chips`},{name:`Pure Ink`,token:`--nt-text`,hex:`#FFFFFF`,role:`Primary text, inverted ON switches, active QS fills`},{name:`Dim Ink (55%)`,token:`--nt-text-dim`,hex:`#8C8C8C`,role:`Secondary labels, uppercase kickers, timestamps (AA 5.3:1+)`},{name:`Signal Red`,token:`--nt-accent`,hex:`#D71921`,role:`Canonical device-measured red: live LED, destructive, primary audio CTA`},{name:`Signal Red Press`,token:`--nt-accent-press`,hex:`#B21319`,role:`Tactile pressed state (~12% darker, never lightened)`}],light:[{name:`Light Canvas`,token:`--nt-bg`,hex:`#EBEBEB`,role:`Primary light page background (OS 5 shade #E2E2E2)`},{name:`Pure Card`,token:`--nt-surface-solid`,hex:`#FFFFFF`,role:`Cards & overlays; rgba(255,255,255,0.72) + blur for OS 5 frost`},{name:`Elevated Light`,token:`--nt-surface-elevated`,hex:`#E2E2E2`,role:`Pressed surfaces, circle icon chips, QS shade`},{name:`Recessed Tile`,token:`--nt-tile`,hex:`#D1D1D1`,role:`Inactive Quick Settings tile & recessed track contrast`},{name:`Primary Ink`,token:`--nt-text`,hex:`#0A0A0A`,role:`Primary text, inverted ON switches, active control fills`},{name:`Dim Ink (54%)`,token:`--nt-text-dim`,hex:`#757575`,role:`Kickers, metadata, placeholders, inactive labels`},{name:`Signal Red`,token:`--nt-accent`,hex:`#D71921`,role:`Unchanged canonical signal red across dark & light modes`},{name:`Signal Red Press`,token:`--nt-accent-press`,hex:`#B21319`,role:`Pressed state darkening rule holds invariant across modes`}]},typography:{primary:`Geist`,mono:`Geist Mono`,display:`Doto`,notes:`Open SIL OFL 1.1 stand-ins for Nothing’s proprietary NType82, NDot 55, and Lettera Mono LL. OS 5 uses Geist for functional UI and Geist Mono for tabular telemetry (Classic pairs Space Grotesk + Space Mono). Doto is reserved strictly for hero dot-matrix numerals at weight 400–500 (ROND 100) so dots remain circular and un-smeared. Numerals never render in body sans.`,scale:[{role:`Hero Dot-Matrix Numeral`,family:`Doto`,size:`2.75rem`,weight:500,tracking:`0.02em`,sample:`01:04`},{role:`Page Headline`,family:`Geist`,size:`1.625rem`,weight:600,tracking:`-0.02em`,sample:`Technical warmth.`},{role:`Card Title`,family:`Geist`,size:`1.05rem`,weight:600,tracking:`-0.01em`,sample:`Glyph Matrix Nocturne`},{role:`Section Kicker`,family:`Geist`,size:`0.6875rem`,weight:500,tracking:`0.16em`,transform:`uppercase`,sample:`AUDIO TELEMETRY · OS 5`},{role:`Functional Body`,family:`Geist`,size:`0.875rem`,weight:400,tracking:`0em`,sample:`Essential tools built for clarity, restraint, and immediate tactile response.`},{role:`Tabular Telemetry`,family:`Geist Mono`,size:`0.78rem`,weight:500,tracking:`0.06em`,sample:`FLAC 24/48 · 118 BPM · -0.5 dB`}]},textures:[{name:`16px Micro-Dot Matrix`,className:`nt-tex-dotgrid`,recipe:`radial-gradient(circle, 1px dot at 16px pitch) over #000000 / #EBEBEB`,notes:`Subtle mechanical depth grid resting behind OS 5 translucent cards.`},{name:`OS 5 Translucent Frost`,className:`nt-tex-frost`,recipe:`rgba(20,20,20,0.66) + backdrop-filter: blur(24px) saturate(1.4) + 1px hairline`,notes:`Single hairline border, top specular micro-sheen, zero drop shadow.`},{name:`Glyph LED Halo Bloom`,className:`nt-tex-glyph-halo`,recipe:`Monochrome radial white diffusion (0 0 24px rgba(ink,0.18)) over 12px dot lattice`,notes:`Pure white optical LED bloom from rear Glyph hardware—never colored neon.`},{name:`OLED Anodized Tile`,className:`nt-tex-oled-tile`,recipe:`#1B1B1B solid container + micro-grain lattice + 1px 10% hairline`,notes:`Opaque hardware surface used in system settings, Quick Settings, and solid overlay sheets.`}],geometry:{grid:`4px base unit · 16px micro-dot matrix · 2-column control grid · 44dp min touch rows · 2.3% brand canvas margin`,radii:[{name:`Small (Controls)`,value:`12px`,usage:`List rows, inset tiles, compact sliders (8px Classic)`},{name:`Medium (Panels)`,value:`20px`,usage:`Telemetry cards, Quick Settings tiles, alert banners (16px Classic)`},{name:`Large (Containers)`,value:`28px`,usage:`Hero deck frames, widget panels, sheets (24px Classic)`},{name:`Stadium / Pill`,value:`999px`,usage:`Capsules, search bars, toggle switches, segmented controls, floating nav`}],borders:`Classic panels are borderless. OS 5 cards carry strictly ONE 1px hairline (rgba(255,255,255,0.10) dark / rgba(0,0,0,0.08) light) — never nested double borders.`,elevation:`Zero box-shadow drop shadows anywhere. Elevation is communicated strictly by luminance steps (#000000 → #1B1B1B → #242424), OS 5 backdrop frost, and monochrome white Glyph bloom.`},motion:{duration:`140ms micro · 280ms standard · 400ms emphatic`,easing:`Entrances: cubic-bezier(0.2, 0, 0, 1) · Standard: cubic-bezier(0.4, 0, 0.2, 1)`,pressFeedback:`transform: scale(0.97) + opacity: 0.85 (140ms); signal red darkens #D71921 → #B21319`,signature:`Physically sliding monochrome thumbs in segmented controls and pill nav; stepped steps(4) mechanical LED cadence; transform + opacity only with zero spring overshoot.`},dnaScores:{chromeMinimalism:84,latentMateriality:78,cornerSharpness:16,typeAuthority:82,accentRestraint:94,infoDensity:54,spatialStructure:76,kineticMotion:66},atomic:{palette:[`#000000`,`#1B1B1B`,`#FFFFFF`,`#8C8C8C`,`#D71921`],typeFamily:`Doto`,typeWeight:500,monoFamily:`Geist Mono`,sampleHeading:`GLYPH 05`,textureClass:`nt-tex-dotgrid`,textureLabel:`16px Micro-Dot`}},t=[`001111100`,`010000010`,`100111001`,`101000101`,`1010S0101`,`101000101`,`100111001`,`010000010`,`001111100`],n=[{id:`trk-01`,number:`01`,title:`Dessau Sine Study IV`,artist:`Klangwerk 26`,album:`Atelier Geometrie`,durationSec:258,bpm:118,key:`A min`,format:`FLAC 24/48`,bitrate:`1411 kbps`,baseFreq:110,chord:[110,164.81,220,261.63],tags:[`minimal`,`modular`,`bauhaus`]},{id:`trk-02`,number:`02`,title:`Tape Loop 07 (Field)`,artist:`Nordic Encoder`,album:`Pocket Signal`,durationSec:214,bpm:124,key:`D min`,format:`WAV 24/96`,bitrate:`2304 kbps`,baseFreq:146.83,chord:[146.83,220,293.66,349.23],tags:[`tape`,`op-1`,`hardware`]},{id:`trk-03`,number:`03`,title:`Zero Chrome Protocol`,artist:`tty0 / dwm`,album:`Compile-Time`,durationSec:196,bpm:132,key:`F# min`,format:`OPUS 320`,bitrate:`320 kbps`,baseFreq:92.5,chord:[92.5,138.59,185,220],tags:[`suckless`,`terminal`,`pulse`]},{id:`trk-04`,number:`04`,title:`Glyph Matrix Nocturne`,artist:`London Dot Array`,album:`Sub-Surface 5.0`,durationSec:289,bpm:110,key:`C min`,format:`FLAC 24/48`,bitrate:`1620 kbps`,baseFreq:130.81,chord:[130.81,196,261.63,311.13],tags:[`ambient`,`glyph`,`oled`]},{id:`trk-05`,number:`05`,title:`Zune Transit Panorama`,artist:`King County Light`,album:`Wayfinding 2011`,durationSec:242,bpm:104,key:`E maj`,format:`ALAC 16/44`,bitrate:`980 kbps`,baseFreq:164.81,chord:[164.81,207.65,246.94,329.63],tags:[`metro`,`panorama`,`swiss`]},{id:`trk-06`,number:`06`,title:`Latent Specular Drift`,artist:`Antigravity Lab`,album:`Future Past v1`,durationSec:305,bpm:120,key:`G min`,format:`FLAC 32/96`,bitrate:`2840 kbps`,baseFreq:98,chord:[98,146.83,196,233.08],tags:[`synthesis`,`latent`,`master`]}],r=[{id:`60hz`,label:`60 Hz`,short:`SUB`},{id:`230hz`,label:`230 Hz`,short:`LOW`},{id:`910hz`,label:`910 Hz`,short:`MID`},{id:`3.6khz`,label:`3.6 kHz`,short:`PRS`},{id:`14khz`,label:`14 kHz`,short:`AIR`}],i=[{id:`dac-usb`,label:`USB-C DAC · 48kHz`,short:`USB-DAC`},{id:`line-out`,label:`3.5mm Balanced Out`,short:`LINE-OUT`},{id:`bt-ldac`,label:`Wireless LDAC 990`,short:`LDAC`}];function a(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}var o=`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>`,s=`<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/></svg>`;function c(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}var l={id:`teenage-engineering`,order:2,name:`Teenage Engineering`,shortName:`TE / OP`,era:`2011–2026 · Stockholm`,lineage:`Dieter Rams & Braun (1955–1995) → OP-1, OP-1 Field, TX-6, Pocket Operators`,tagline:`Functionalism with a wink — warm molded bone or graphite enclosures, one confident #FF5A00 accent, honest rotary mechanics, and deadpan industrial telemetry.`,authorAgent:`teenage-eng-artisan`,defaultMode:`light`,manifesto:[{title:`Less, but better`,body:`Strip every decorative flourish until only functional controls and honest physical structure remain. Every seam, screw, and vent must earn its place as real device architecture.`},{title:`Be honest about function`,body:`Form reveals interaction at a glance: raised keys look pressable, recessed wells look inset, rotary encoders carry tick rings and indicator notches, and LEDs glow only when energized.`},{title:`Label everything in uppercase mono`,body:`Real instruments speak in tight silkscreened nomenclature. Every module, encoder, unit, and channel carries a 10–11px uppercase monospace caption tracked at 0.12–0.18em.`},{title:`One hero accent, used sparingly`,body:`Warm Bone or Graphite neutrals own 95% of the chassis. Electric TE Orange (#FF5A00) is reserved exclusively for the primary actuator, active latch, and key indicator—supplemented only by tiny coded function dots.`},{title:`Build the device, not the page`,body:`Never float sterile cards in empty space. Frame the entire interface as a machined hardware unit with an outer bezel, four countersunk corner screws, product wordmark, serial number, and power LED.`},{title:`Add a deadpan wink`,body:`Sprinkle dry, plausible technical chrome—SN 01-OP, 48.0 KHZ, 24-BIT, perforated speaker vents—keeping the personality crisp and tactile without ever tipping into novelty.`}],forbidden:[`Mushy all-over neumorphism with wide blurry shadows and no crisp 1px hairline seams`,`Rainbow gradients or multiple competing saturated accent fills across panels`,`Literal skeuomorphic leather, wood grain, or glossy chrome mirror reflections`,`Unlabeled mystery icon buttons lacking uppercase monospace silkscreen captions`,`Floating borderless web cards stripped of enclosure bezel, screws, and status telemetry`,`Sterile pure #FFFFFF or #000000 plastic instead of warm Bone (#E7E4DA) or Graphite (#232220)`],colors:{light:[{name:`Desk Backdrop`,token:`--te-bg`,hex:`#D9D6CB`,role:`Warm stone backdrop beneath the molded enclosure`},{name:`Bone Enclosure`,token:`--te-enclosure`,hex:`#E7E4DA`,role:`Primary outer chassis shell`},{name:`Raised Panel`,token:`--te-panel`,hex:`#EDEBE2`,role:`Elevated modular sub-panel & neutral keycap`},{name:`Specular Highlight`,token:`--te-panel-2`,hex:`#F3F1EA`,role:`Top bevel surface & light edge sheen`},{name:`Recessed Well`,token:`--te-inset`,hex:`#DAD7CC`,role:`Inset input fields, knob seats, and fader slots`},{name:`Chassis Ink`,token:`--te-text`,hex:`#2B2A26`,role:`Primary silkscreened labels & display titles`},{name:`Secondary Ink`,token:`--te-text-2`,hex:`#6F6C63`,role:`Control sub-labels & technical readouts`},{name:`Sage LCD Glass`,token:`--te-lcd-bg`,hex:`#B6C29C`,role:`Reflective recessed LCD display substrate`},{name:`LCD Ink`,token:`--te-lcd-fg`,hex:`#36402B`,role:`High-contrast pixel & waveform ink on sage glass`},{name:`TE Signal Orange`,token:`--te-accent`,hex:`#FF5A00`,role:`Single hero accent for primary action & active latch`},{name:`Encoder Blue`,token:`--te-dot-blue`,hex:`#2D6CDF`,role:`Coded function dot / Track encoder indicator`},{name:`Encoder Ochre`,token:`--te-dot-amber`,hex:`#F5A623`,role:`Coded function dot / Filter cutoff indicator`}],dark:[{name:`Bench Matte`,token:`--te-bg`,hex:`#161614`,role:`Warm charcoal desk surface behind Graphite unit`},{name:`Graphite Chassis`,token:`--te-enclosure`,hex:`#232220`,role:`Anodized dark enclosure body`},{name:`Graphite Panel`,token:`--te-panel`,hex:`#2B2A28`,role:`Raised control module & mechanical key surface`},{name:`Machined Well`,token:`--te-inset`,hex:`#1B1A18`,role:`Recessed input fields, tracks, and knob seats`},{name:`Silkscreen Ivory`,token:`--te-text`,hex:`#ECE9E0`,role:`Primary hardware legend text on Graphite`},{name:`Muted Legend`,token:`--te-text-2`,hex:`#A8A49B`,role:`Secondary parameter & status typography`},{name:`Backlit Sage LCD`,token:`--te-lcd-bg`,hex:`#2A3326`,role:`Night-mode dark reflective LCD cavity`},{name:`Sage Phosphor`,token:`--te-lcd-fg`,hex:`#9DBE7E`,role:`Illuminated sage LCD waveform & timer ink`},{name:`CRT Glass`,token:`--te-crt-bg`,hex:`#0C140C`,role:`Recessed spectrum analyzer CRT cavity`},{name:`CRT Phosphor Green`,token:`--te-crt-green`,hex:`#5BF870`,role:`Live FFT spectrum trace & nominal telemetry`},{name:`CRT Peak Amber`,token:`--te-crt-amber`,hex:`#FFB000`,role:`Peak clip indicators & hardware alert state`},{name:`TE Signal Orange`,token:`--te-accent`,hex:`#FF5A00`,role:`Single hero actuator & active indicator`}]},typography:{primary:`Space Grotesk`,mono:`Space Mono`,display:`VT323`,notes:`Hardware instruments rely on 4–5 disciplined sizes rather than an editorial ladder. Space Grotesk handles uppercase tracked wordmarks and clean key legends; Space Mono stamps every control label, unit, and serial at 9–11px with 0.12–0.18em tracking; VT323 renders crisp recessed LCD timers and readouts; Inter provides clean secondary legibility.`,scale:[{role:`Display Readout (LCD)`,family:`VT323`,size:`26px`,weight:400,tracking:`0.06em`,transform:`uppercase`,sample:`01:04 / 04:18 · 48KHZ`},{role:`Product Wordmark`,family:`Space Grotesk`,size:`18px`,weight:700,tracking:`0.14em`,transform:`uppercase`,sample:`OP-AUDIO FIELD`},{role:`Control & Body Legend`,family:`Inter`,size:`13px`,weight:600,tracking:`0.02em`,sample:`Dessau Sine Study IV — Tactile Deck`},{role:`Silkscreen Section Label`,family:`Space Mono`,size:`11px`,weight:700,tracking:`0.14em`,transform:`uppercase`,sample:`CUTOFF · LPF 3.57 KHZ`},{role:`Micro Serial / Chrome`,family:`Space Mono`,size:`10px`,weight:700,tracking:`0.12em`,transform:`uppercase`,sample:`SN 01-OP · CH 01 · 24-BIT`}]},textures:[{name:`Anodized Bead-Blast`,className:`te-tex-aluminum`,recipe:`Directional micro-brushed 4px linear grain + 0.5px speckle + crisp 1px top specular highlight & bottom seam.`,notes:`Used on molded Bone and Graphite enclosures to deliver machined tactility without photographic metal gloss.`},{name:`Recessed Sage LCD`,className:`te-tex-lcd`,recipe:`Vertical sage gradient (#B6C29C→#AEBB92 light / #2A3326→#232B20 dark) + 3px pixel scanlines + inset bezel shadow.`,notes:`Always seated inside a recessed bezel well; carries dark olive or backlit sage ink for tape waveforms and timers.`},{name:`CRT Phosphor Scope`,className:`te-tex-crt`,recipe:`Deep #0C140C substrate + 3px horizontal scanlines + subtle green/amber radial phosphor vignette + deep inset shadow.`,notes:`Dedicated to the realtime FFT spectrum analyzer and signal telemetry console in Rendition 3.`},{name:`Machined Speaker Vent`,className:`te-tex-speaker-vent`,recipe:`Orthogonal 6px×6px radial-gradient micro-perforations with recessed cavity shadow and opposite specular rim.`,notes:`Pure CSS perforated dot-matrix grille placed in the device chrome header as an authentic Braun/OP-1 signature.`}],geometry:{grid:`Strict 4px modular grid (4 / 8 / 12 / 16 / 24 / 32px) with crisp 1px hairline seams between panels.`,radii:[{name:`Enclosure Shell`,value:`24px`,usage:`Outer physical device bezel with countersunk corner screws`},{name:`Sub-Module`,value:`14px`,usage:`Grouped control panels and encoder bays`},{name:`Tactile Control`,value:`10px`,usage:`Mechanical keys, recessed input wells, and display bezels`},{name:`Pill / Circle`,value:`999px / 50%`,usage:`Sliding toggle switches, rotary knobs, LEDs, and screws`}],borders:`1px hairline structural seams: rgba(40,36,28,0.10) on Bone; rgba(0,0,0,0.45) on Graphite.`,elevation:`Crisp top specular highlight (0 1px 0 var(--te-hi) inset) + tight bottom lip + directional drop shadow; recessed wells strictly invert into inset shadows.`},motion:{duration:`40ms mechanical key actuation · 120ms toggle throw`,easing:`cubic-bezier(0.2, 0.8, 0.2, 1) — tight physical detent, zero floaty bounce`,pressFeedback:`1px vertical keycap travel (translateY(1px)) paired with inverted inset bevel shadow`,signature:`Direct mechanical actuation: crisp rotary encoder notch rotation and instant LED latch transitions`},dnaScores:{chromeMinimalism:38,latentMateriality:94,cornerSharpness:35,typeAuthority:68,accentRestraint:90,infoDensity:72,spatialStructure:88,kineticMotion:42},atomic:{palette:[`#E7E4DA`,`#2B2A26`,`#B6C29C`,`#FF5A00`,`#232220`],typeFamily:`Space Grotesk`,typeWeight:700,monoFamily:`Space Mono`,sampleHeading:`OP-1 FIELD`,textureClass:`te-tex-lcd`,textureLabel:`Sage LCD + Scanlines`}};function u(e){return Math.round(220+Math.max(.05,Math.min(1,e))**2*5800)}function d(e){return e>=1e3?`${(e/1e3).toFixed(2)}K`:`${e}HZ`}function f(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}var p={id:`bauhaus`,order:3,name:`Bauhaus · Swiss International`,shortName:`Bauhaus`,era:`1919–1933 Dessau · 1950s Zurich`,lineage:`Walter Gropius · Wassily Kandinsky · Herbert Bayer · Josef Müller-Brockmann`,tagline:`Form follows function: three primary shapes, three primary colours, strict 0px geometry, and an asymmetric 8px architectural grid.`,authorAgent:`bauhaus-artisan`,defaultMode:`light`,manifesto:[{title:`Form Follows Function`,body:`Every visual element must justify its existence through communication, never ornament. Unnecessary chrome is a form of visual noise that disrespects the user.`},{title:`Kandinsky Shape–Colour Correspondence`,body:`Meaning is encoded redundantly through primary form and hue: the Red Square commands primary action and danger; the Yellow Triangle marks caution and Night focus (fill only, never yellow text); the Blue Circle signals information, progress, and active state.`},{title:`Strict 0px Architectural Geometry`,body:`There are no rounded rectangles in the workshop. Every frame, button, input, and bar terminates at crisp 90-degree corners (radius-0); true circles (50%) appear solely for semantic discs and the active Blue Circle switch knob.`},{title:`The Asymmetric 8px Grid`,body:`Reject classical centered symmetry. Content snaps to an 8px baseline module and asymmetric 7/5 or 8/4 proportions divided by decisive 2px–4px solid ink structural rules, making negative space an active structural element.`},{title:`Typography Is Architecture`,body:`Flush-left, ragged-right geometric sans-serifs (Jost, Firmament Sans) and tabular monospace numerals (DM Mono) build the layout hierarchy through drastic scale and weight contrast rather than decorative borders.`}],forbidden:[`Rounded rectangles (border-radius > 0px on buttons, cards, inputs, or bars)`,`Soft blurred drop shadows or glassmorphic backdrop blur`,`Smooth multi-stop colour gradients — flat solid pigment fields only`,`Yellow text on Paper or raised surfaces (Yellow is strictly a fill colour)`,`Centered prose paragraphs or symmetrical classical card grids`,`Decorative flourishes, organic icons, or spring/elastic bounce animations`],colors:{light:[{name:`Paper Stock`,token:`--bh-surface`,hex:`#EBE3D3`,role:`Uncoated warm cream poster ground`},{name:`Raised Plate`,token:`--bh-surface-raised`,hex:`#F6F1E6`,role:`Cards, control decks, and elevated sheets`},{name:`Sunk Well`,token:`--bh-surface-sunk`,hex:`#DDD3BF`,role:`Input fields, meter tracks, analyzer wells`},{name:`Dessau Ink`,token:`--bh-ink`,hex:`#141210`,role:`Primary text, 2px–4px structural rules, block shadows`},{name:`Muted Ink`,token:`--bh-ink-muted`,hex:`#5A5248`,role:`Metadata, captions, inactive tabs (≥5:1 contrast)`},{name:`Drafting Line`,token:`--bh-line`,hex:`#C4B9A3`,role:`Non-semantic 1px hairlines and table dividers`},{name:`Red Square`,token:`--bh-red`,hex:`#B8231A`,role:`Primary action, active tab bar, danger, active row`},{name:`Yellow Triangle`,token:`--bh-yellow`,hex:`#E3A51A`,role:`Caution fills, highlights, constructivist mid-band`},{name:`Blue Circle`,token:`--bh-blue`,hex:`#1F4A9E`,role:`Information, progress, active toggle, Paper focus ring`}],dark:[{name:`Night Ground`,token:`--bh-surface`,hex:`#121110`,role:`Warm charcoal ink canvas`},{name:`Night Plate`,token:`--bh-surface-raised`,hex:`#1C1A18`,role:`Elevated decks, cards, and console modules`},{name:`Night Well`,token:`--bh-surface-sunk`,hex:`#0A0908`,role:`Recessed input fields, fader wells, spectrum canvas`},{name:`Paper Ink`,token:`--bh-ink`,hex:`#EFE7D6`,role:`Primary typography, crisp rules, offset shadows`},{name:`Muted Paper`,token:`--bh-ink-muted`,hex:`#A39A8A`,role:`Secondary metadata and inactive controls (≥5:1)`},{name:`Night Hairline`,token:`--bh-line`,hex:`#3A3631`,role:`Subtle horizontal rules and drafting gridlines`},{name:`Night Red Square`,token:`--bh-red`,hex:`#EC4A36`,role:`Primary action, active indicators, alert state`},{name:`Night Yellow Triangle`,token:`--bh-yellow`,hex:`#F2B632`,role:`Warning fills and high-contrast Night focus ring`},{name:`Night Blue Circle`,token:`--bh-blue`,hex:`#5582E0`,role:`Active switch disc, signal progress, route selection`}]},typography:{primary:`"Jost", "Firmament Sans", sans-serif`,mono:`"DM Mono", monospace`,display:`"Jost", "Baumans", sans-serif`,notes:`Constructed geometric sans-serifs honouring Renner’s Futura (Jost) and Swiss grotesque precision (Firmament Sans), paired with DM Mono tabular numerals for workshop indices and Baumans for geometric stencil accents. Flush-left alignment; uppercase 0.08em tracking for all labels.`,scale:[{role:`Poster`,family:`Jost`,size:`96px`,weight:800,tracking:`-0.02em`,sample:`BAUHAUS`},{role:`Display`,family:`Jost`,size:`64px`,weight:700,tracking:`-0.015em`,sample:`Form follows function`},{role:`Headline`,family:`Jost`,size:`40px`,weight:700,tracking:`-0.01em`,sample:`Dessau Sine Study IV`},{role:`Construct Accent`,family:`Baumans`,size:`28px`,weight:400,tracking:`0.02em`,sample:`KLANGWERK 1926`},{role:`Panel Title`,family:`Firmament Sans`,size:`24px`,weight:700,tracking:`-0.01em`,sample:`Workshop Schedule`},{role:`Body`,family:`Jost`,size:`15px`,weight:400,tracking:`0em`,sample:`Three shapes and three colours carry every meaning in this system.`},{role:`Label`,family:`Jost`,size:`13px`,weight:600,tracking:`0.08em`,transform:`uppercase`,sample:`PLAYBACK DECK · 01`},{role:`Numeral`,family:`DM Mono`,size:`32px`,weight:500,tracking:`-0.02em`,sample:`01:04 / 04:18`},{role:`Data Mono`,family:`DM Mono`,size:`13px`,weight:400,tracking:`0.04em`,sample:`FLAC 24/48 · 118 BPM`}]},textures:[{name:`Uncoated Poster Stock`,className:`bh-tex-paper`,recipe:`Inline SVG fractalNoise paper fiber (0.14 opacity) + 4px micro-laid horizontal screen on #EBE3D3 / #121110`,notes:`Evokes 1926 Dessau letterpress print stock without distracting from crisp geometric typography.`},{name:`Misregistered Print Block`,className:`bh-tex-hard-shadow`,recipe:`2px solid ink perimeter + hard 4px 4px 0 0 solid ink offset block shadow (0px blur)`,notes:`Mechanical print-register elevation used exclusively for interactive hover lift and alert emphasis.`},{name:`Kandinsky Triad Band`,className:`bh-tex-triad-stripe`,recipe:`Hard-stop 12px repeating bands of Red, Yellow, Blue, 4px Ink rule, and 8px ground breath`,notes:`Zero smooth gradients — flat pigment fields locked to the 4px/8px mathematical pitch.`},{name:`Dessau 8px Drafting Grid`,className:`bh-tex-constructivist-grid`,recipe:`Perpendicular 8px hairline subdivision in --bh-line overlaid by 32px structural ink axes`,notes:`Exposes the Müller-Brockmann proportional module system behind every asymmetric layout.`}],geometry:{grid:`8px base module · Asymmetric 12-column (7/5 & 8/4 splits) · 24px/32px architectural gutters`,radii:[{name:`radius-0`,value:`0px`,usage:`Every rectangle: buttons, cards, inputs, tabs, meters, track rows`},{name:`radius-disc`,value:`50%`,usage:`Semantic circles only: active Blue Circle switch knob, status discs, rule terminals`}],borders:`2px solid ink control frames; 3px–4px vertical poster dividers and Red active tab bars; 1px non-semantic hairlines`,elevation:`Flat plane by default; single hard-offset 4px 4px 0 ink shadow on hover/lift — never blurred`},motion:{duration:`120ms linear (controls & tactile register) · 180ms ease-out (panel reveal)`,easing:`linear / cubic-bezier(0.2, 0, 0, 1) — zero bounce, zero overshoot`,pressFeedback:`Hover lifts translate(-2px, -2px) casting a hard 4px 4px 0 ink shadow; active snaps flat into register`,signature:`Architectural poise: geometric switch knob slides across 24px and morphs Square → Blue Circle on activation`},dnaScores:{chromeMinimalism:78,latentMateriality:48,cornerSharpness:100,typeAuthority:96,accentRestraint:68,infoDensity:66,spatialStructure:98,kineticMotion:28},atomic:{palette:[`#EBE3D3`,`#141210`,`#B8231A`,`#E3A51A`,`#1F4A9E`],typeFamily:`Jost`,typeWeight:800,monoFamily:`DM Mono`,sampleHeading:`FORM FOLGT FUNKTION`,textureClass:`bh-tex-paper`,textureLabel:`Dessau Paper Stock`}};function m(e,t=10){let n=`http://www.w3.org/2000/svg`,r=document.createElementNS(n,`svg`);if(r.setAttribute(`width`,String(t)),r.setAttribute(`height`,String(t)),r.setAttribute(`viewBox`,`0 0 12 12`),r.setAttribute(`aria-hidden`,`true`),r.style.display=`block`,r.style.flex=`none`,e===`square`){let e=document.createElementNS(n,`rect`);e.setAttribute(`x`,`1`),e.setAttribute(`y`,`1`),e.setAttribute(`width`,`10`),e.setAttribute(`height`,`10`),e.setAttribute(`fill`,`currentColor`),r.appendChild(e)}else if(e===`triangle`){let e=document.createElementNS(n,`polygon`);e.setAttribute(`points`,`6,1 11.5,11 0.5,11`),e.setAttribute(`fill`,`currentColor`),r.appendChild(e)}else{let e=document.createElementNS(n,`circle`);e.setAttribute(`cx`,`6`),e.setAttribute(`cy`,`6`),e.setAttribute(`r`,`5`),e.setAttribute(`fill`,`currentColor`),r.appendChild(e)}return r}var h=[{cx:242,cy:108,r:84,sqX:92,sqY:36,sqS:92,triBaseX:186,triPeakX:294,triPeakY:78,slabX:332,slabY:-6,rulePts:`20,218 98,218 98,156`,dotX:98,dotY:152},{cx:146,cy:124,r:80,sqX:224,sqY:42,sqS:88,triBaseX:170,triPeakX:268,triPeakY:88,slabX:0,slabY:0,rulePts:`380,216 300,216 300,152`,dotX:300,dotY:148},{cx:274,cy:132,r:78,sqX:68,sqY:54,sqS:100,triBaseX:144,triPeakX:246,triPeakY:66,slabX:336,slabY:0,rulePts:`24,36 144,36 144,74`,dotX:144,dotY:78},{cx:204,cy:112,r:88,sqX:256,sqY:28,sqS:82,triBaseX:44,triPeakX:148,triPeakY:72,slabX:336,slabY:188,rulePts:`36,226 248,226 248,184`,dotX:248,dotY:180},{cx:122,cy:102,r:76,sqX:172,sqY:48,sqS:94,triBaseX:206,triPeakX:310,triPeakY:76,slabX:0,slabY:196,rulePts:`28,196 154,196 154,158`,dotX:154,dotY:154},{cx:258,cy:96,r:86,sqX:108,sqY:64,sqS:90,triBaseX:174,triPeakX:284,triPeakY:86,slabX:340,slabY:-8,rulePts:`24,228 118,228 118,176`,dotX:118,dotY:172}],g={id:`suckless`,order:4,name:`suckless`,shortName:`suckless`,era:`2006–2026 · X11 / Unix`,lineage:`Unix Philosophy · Plan 9 (rio / acme) · dwm · st · dmenu · surf · sent`,tagline:`Simplicity, clarity, and frugality: zero chrome, 1px borders, 0ms latency, and compile-time control.`,authorAgent:`suckless-artisan`,defaultMode:`dark`,manifesto:[{title:`Simplicity, Clarity, Frugality`,body:`As suckless.org/philosophy states: "The more code lines you have removed, the more progress you have made." Every rendered pixel, border, and glyph must transmit state—never ornament.`},{title:`Configuration Is config.h`,body:`No runtime settings dialogs, no theme marketplaces, no bloated JSON/Lua parsers. Palette, borderpx = 1, mfact = 0.55, and keybindings live as static C constants compiled straight into the binary.`},{title:`Dynamic Master-Stack Tiling`,body:`dwm replaces overlapping window chrome with deterministic master-stack splits ([]=, [M], ><>). Focus is declared by a single 1px col_cyan (#005577) border and inverted status highlight.`},{title:`Zero-Latency Keyboard Primacy`,body:`Every state transition executes in 0ms with zero easing or fade. Actions are explicitly bound and legible inline: [spc], [j/k], [h/l], [/], and Mod1+1..9 tag switches.`},{title:`Maximal Information Resolution`,body:`Fixed-width monospace cell grids (st), single-row [1][2][3] tag bars, dmenu stdin/stdout filter prompts, and Unicode/ASCII block meters deliver full telemetry with zero wasted pixels.`}],forbidden:[`Rounded corners (border-radius > 0px) — all X11 geometry is strictly orthogonal rectangles`,`CSS transitions, easing curves, or decorative animations — every state snap is 0ms`,`Drop shadows, blurs, gradients, or translucency — flat solid X11 fills only`,`Decorative icons, avatars, or cover-art chrome — bracketed text and block glyphs only`,`Proportional display typography or ornamental whitespace — strict monospace grid throughout`,`Nested preference drawers or modal bloat — state and controls stay inline and immediate`],colors:{dark:[{name:`col_gray1 (SchemeNorm bg)`,token:`--sl-gray1`,hex:`#222222`,role:`Primary dwm bar, unfocused client surface, and default canvas`},{name:`col_gray2 (SchemeNorm border)`,token:`--sl-gray2`,hex:`#444444`,role:`Unfocused 1px window border (borderpx = 1) and table hairlines`},{name:`col_gray3 (SchemeNorm fg)`,token:`--sl-gray3`,hex:`#bbbbbb`,role:`Primary monospace body text, inactive tags, and tabular values`},{name:`col_gray4 (SchemeSel fg)`,token:`--sl-gray4`,hex:`#eeeeee`,role:`Focused / selected foreground text over col_cyan`},{name:`col_cyan (SchemeSel bg/border)`,token:`--sl-cyan`,hex:`#005577`,role:`Active tag, selected dmenu row, and focused 1px window border`},{name:`col_urgent (UrgentHint)`,token:`--sl-alert`,hex:`#cc3333`,role:`Urgent xrun alert banner, clip indicator, and destructive [!kill]`}],light:[{name:`paper_bg (sent canvas)`,token:`--sl-gray1`,hex:`#ffffff`,role:`Stark sent black-on-white daylight canvas for maximum contrast`},{name:`rule_gray (1px border)`,token:`--sl-gray2`,hex:`#cccccc`,role:`Unfocused 1px pane border and dense tabular cell divider`},{name:`ink_fg (SchemeNorm fg)`,token:`--sl-gray3`,hex:`#222222`,role:`High-contrast monospace ink for body rows and status text`},{name:`sel_fg (SchemeSel fg)`,token:`--sl-gray4`,hex:`#ffffff`,role:`Inverted foreground glyph ink inside active col_cyan bands`},{name:`col_cyan (SchemeSel bg/border)`,token:`--sl-cyan`,hex:`#005577`,role:`Invariant dwm cyan selection fill and focused 1px border`},{name:`col_urgent (UrgentHint)`,token:`--sl-alert`,hex:`#cc3333`,role:`Stark inverted alert bar and destructive command highlight`}]},typography:{primary:`"JetBrains Mono", "Space Mono", monospace`,mono:`"JetBrains Mono", "Space Mono", monospace`,display:`"JetBrains Mono", "Space Mono", monospace`,notes:`dwm, dmenu, and st enforce a single fixed-width monospace font ("monospace:size=10" / pixelsize=12) with cwscale = 1.0, chscale = 1.0, and tabular numerals. Hierarchy is communicated via SchemeSel color inversion, uppercase key columns, and 1px rules—never decorative font pairings.`,scale:[{role:`Keybind / Telemetry Strip`,family:`JetBrains Mono`,size:`9.5px`,weight:400,tracking:`0em`,sample:`[spc]toggle [p/n]trk [h/l]vol [/]dmenu [1-3]tag`},{role:`dwm Tag Bar & Status`,family:`JetBrains Mono`,size:`10.5px`,weight:700,tracking:`0em`,sample:`[1:play][2:queue][3:dsp] | >=< | 48kHz 24b`},{role:`st Table Row / Metadata`,family:`JetBrains Mono`,size:`11px`,weight:400,tracking:`0em`,sample:`03  Zero Chrome Protocol    tty0 / dwm   132  03:16`},{role:`dmenu Filter Prompt`,family:`JetBrains Mono`,size:`12px`,weight:700,tracking:`0em`,sample:`filter> suckless_terminal [1/6]`},{role:`sent Plaintext Headline`,family:`Space Mono`,size:`18px`,weight:700,tracking:`-0.02em`,sample:`software that sucks less`}]},textures:[{name:`st Cell Raster`,className:`sl-tex-cellgrid`,recipe:`12×18px orthogonal 1px cell lattice (cwscale=1.0, chscale=1.0) + block cursor fill`,notes:`Every character in st occupies an exact integer bounding box with zero subpixel drift.`},{name:`dwm 1px Master-Stack`,className:`sl-tex-1px-tiling`,recipe:`borderpx=1; mfact=0.55 cyan-framed master pane + stacked #444444 client panes`,notes:`Tiling geometry consumes 100% of viewport resolution with zero desktop wallpaper waste.`},{name:`dwm Status Bar Strip`,className:`sl-tex-status-bar`,recipe:`Single-row topbar=1 with occupied-tag 3px corner box, SchemeSel tag, and root status`,notes:`Status text is read directly from the X11 root window WM_NAME property.`},{name:`dmenu SchemeSel Band`,className:`sl-tex-inverted-sel`,recipe:`Flat #005577 cyan inversion band + #eeeeee foreground glyph + 1px row hairlines`,notes:`Zero gradients or hover glows; active selection is a binary foreground/background swap.`}],geometry:{grid:`Dynamic master-stack tiling (mfact = 0.55, nmaster = 1) over strict 1ch monospace cell columns`,radii:[{name:`Windows & Panes`,value:`0px`,usage:`All dwm clients, st buffers, and split frames`},{name:`Buttons & Tags`,value:`0px`,usage:`dmenu bracket actions, dwm [1]..[9] tags, inputs`},{name:`Meters & Alerts`,value:`0px`,usage:`ASCII/block progress bars, spectrum cells, urgent strips`}],borders:`Strict 1px solid (borderpx = 1): #444444 SchemeNorm, #005577 SchemeSel, #cc3333 UrgentHint`,elevation:`0dp flat X11 framebuffer — zero drop shadows, zero blur, zero overlapping z-layers`},motion:{duration:`0ms (instantaneous X11 redraw)`,easing:`none (discrete binary snap)`,pressFeedback:`Immediate SchemeNorm ↔ SchemeSel inversion (#005577 bg / #eeeeee fg)`,signature:`Zero-latency focus and tag switch: state updates commit on the exact input frame.`},dnaScores:{chromeMinimalism:100,latentMateriality:5,cornerSharpness:100,typeAuthority:95,accentRestraint:96,infoDensity:100,spatialStructure:98,kineticMotion:0},atomic:{palette:[`#222222`,`#444444`,`#bbbbbb`,`#eeeeee`,`#005577`],typeFamily:`JetBrains Mono`,typeWeight:700,monoFamily:`JetBrains Mono`,sampleHeading:`[1] []= zero chrome`,textureClass:`sl-tex-1px-tiling`,textureLabel:`1px Master-Stack`}};function _(e,t=10){let n=Math.round(e/100*t);return`[${`=`.repeat(Math.max(0,Math.min(t,n)))}|${`-`.repeat(Math.max(0,t-n))}]`}function v(e,t=16){let n=Math.round(e/100*t);return{filled:`█`.repeat(Math.max(0,Math.min(t,n))),empty:`░`.repeat(Math.max(0,t-n))}}var y=[`▁`,`▂`,`▃`,`▄`,`▅`,`▆`,`▇`,`█`],b=[`>=<`,`[]=`,`[M]`];function x(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function S(e,t=8){let n=Math.round(Math.max(0,Math.min(1,e))*t);return`[${`█`.repeat(n)}${`░`.repeat(t-n)}]`}var C=[{id:`cobalt`,name:`cobalt`,hex:`#1BA1E2`},{id:`crimson`,name:`crimson`,hex:`#A20025`},{id:`emerald`,name:`emerald`,hex:`#008A00`},{id:`amber`,name:`amber`,hex:`#F0A30A`}],w={id:`metro`,order:5,name:`Metro UI`,shortName:`Metro`,era:`2010–2015 · Redmond`,lineage:`Zune HD · Windows Phone 7–8.1 · Swiss International Typographic Style · Airport Wayfinding`,tagline:`Authentically digital Swiss transit typography where sharp squares, oversized lowercase headers, and fluid motion replace ornamental chrome.`,authorAgent:`metro-ui-artisan`,defaultMode:`dark`,manifesto:[{title:`Content Before Chrome`,body:`Eliminate ornamental borders, card boxes, and glossy bevels. Full-bleed typography, photography, and Live Tiles are the interface itself; system chrome retreats to a single bottom Application Bar.`},{title:`Typography Is the Interface`,body:`Oversized lowercase Selawik Light (Segoe WP metric-equivalent) panoramic headers establish place and scale. Hierarchy comes from size, weight contrast (max 2 weights per screen), and generous negative space.`},{title:`Authentically Digital`,body:`Zero faux leather, zero drop shadows, zero skeuomorphic depth. True #000000 OLED dark canvases and #FFFFFF (87% black ink) light planes let pure color and crisp 90-degree edges speak directly.`},{title:`Squares & Lines — Circles Reserved`,body:`Every tile, border button, toggle track, slider thumb, text box, and dialog obeys strict 0px sharp corners. Circular geometry is reserved exclusively for 42px Application Bar icon rings and radio dots.`},{title:`One User-Chosen System Accent`,body:`A single user-selected WP8 system accent (Cobalt #1BA1E2 default, or Crimson, Emerald, Amber) marks active selection, pivot underlines, progress fill, and live state—never arbitrary multi-hue decoration.`},{title:`Alive in Motion`,body:`Motion explains spatial hierarchy: WinJS cubic-bezier(0.1, 0.9, 0.2, 1) ease-out, 3D perspective tilt-on-press on Live Tiles, down-left press nudge on list rows, turnstile page flips, and 5-dot traveling loaders.`}],forbidden:[`Material Design Floating Action Buttons (FABs), elevated cards, drop shadows, or snackbars`,`Rounded corners (border-radius > 0) on buttons, Live Tiles, inputs, toggles, photos, or dialogs`,`Dark-filled TextBoxes or floating labels — WP8 TextBoxes are always light-fill rectangles with dark ink`,`Top navigation toolbars, hamburger drawers, or bottom pill tab bars — use Pivot, Panorama & bottom App Bar`,`Material ink ripples or circular spinning loaders — use press nudge, 3D tilt & 5-dot traveling progress`,`Truncating panoramic or pivot headers with ellipses — single-line headers intentionally clip off the right edge`],colors:{dark:[{name:`Phone Background`,token:`--mt-bg`,hex:`#000000`,role:`True OLED black digital canvas`},{name:`Phone Chrome`,token:`--mt-chrome`,hex:`#1F1F1F`,role:`Bottom App Bar, MessageBox & inactive tiles`},{name:`Phone Foreground`,token:`--mt-fg`,hex:`#FFFFFF`,role:`Primary typography, 2px borders & monochrome glyphs`},{name:`Phone Subtle`,token:`--mt-fg-subtle`,hex:`#999999`,role:`60% white (#99FFFFFF) subtitles & unselected pivots`},{name:`WP8 Cobalt Accent`,token:`--mt-accent`,hex:`#1BA1E2`,role:`Default system accent: selection, progress & 3px rail`},{name:`WP8 Crimson`,token:`--mt-accent-crimson`,hex:`#A20025`,role:`Selectable user accent swatch (high contrast)`},{name:`WP8 Emerald`,token:`--mt-accent-emerald`,hex:`#008A00`,role:`Selectable user accent swatch`},{name:`WP8 Amber`,token:`--mt-accent-amber`,hex:`#F0A30A`,role:`Selectable user accent swatch`}],light:[{name:`Phone Background`,token:`--mt-bg`,hex:`#FFFFFF`,role:`Pure white Swiss transit sheet`},{name:`Phone Chrome`,token:`--mt-chrome`,hex:`#DDDDDD`,role:`Light App Bar & secondary chrome plane`},{name:`Phone Foreground`,token:`--mt-fg`,hex:`#212121`,role:`87% black ink (#DE000000) — never harsh inversion`},{name:`Phone Subtle`,token:`--mt-fg-subtle`,hex:`#999999`,role:`40% black (#66000000) metadata & hints`},{name:`WP8 Cobalt Accent`,token:`--mt-accent`,hex:`#1BA1E2`,role:`Default system accent across both themes`},{name:`WP8 Red Error`,token:`--mt-danger`,hex:`#E51400`,role:`Destructive verbs & validation borders`}]},typography:{primary:`Selawik`,mono:`JetBrains Mono`,display:`Selawik`,notes:`Selawik is Microsoft’s SIL OFL metric-compatible sibling to Segoe WP / Segoe UI. Panoramic titles and Pivot headers use Selawik Light (300) in lowercase, flush-left, single-line without ellipsis so glyphs bleed past the right edge as a spatial cue. JetBrains Mono is reserved strictly for tabular timecodes and audio telemetry.`,scale:[{role:`Panorama / Page Title`,family:`Selawik`,size:`56px`,weight:300,tracking:`-0.03em`,transform:`lowercase`,sample:`now playing`},{role:`Pivot Header`,family:`Selawik`,size:`28px`,weight:300,tracking:`-0.02em`,transform:`lowercase`,sample:`songs  artists  queue`},{role:`List Item Title`,family:`Selawik`,size:`20px`,weight:400,tracking:`-0.01em`,sample:`Zune Transit Panorama`},{role:`Section / Button Verb`,family:`Selawik`,size:`15px`,weight:600,tracking:`0.01em`,transform:`lowercase`,sample:`save  connect`},{role:`App Title Overline`,family:`Selawik`,size:`11px`,weight:700,tracking:`0.14em`,transform:`uppercase`,sample:`MUSIC + VIDEOS`},{role:`Signal Telemetry`,family:`JetBrains Mono`,size:`11px`,weight:500,tracking:`0.04em`,sample:`01:04 / 04:18 · FLAC 24/48`}]},textures:[{name:`Flat Digital Plane`,className:`mt-tex-flat-plane`,recipe:`Pure #000000/#FFFFFF plane + 24px architectural grid hairline + 3px top accent edge`,notes:`Zero grain, zero noise, zero gradients. True OLED canvas that disappears behind typography.`},{name:`Live Tile Mosaic`,className:`mt-tex-live-tile`,recipe:`0px razor-sharp modular tiles in system accent & #1F1F1F separated by 4px Start gutters`,notes:`Each tile is a flat luminance block that responds to touch with 3D perspective tilt.`},{name:`Panorama Bleed`,className:`mt-tex-panorama-bleed`,recipe:`6px left accent beacon + right-clipped oversized Selawik Light lowercase headline`,notes:`Horizontal edge bleed invites swiping across panoramic hubs without needing visible scrollbars.`},{name:`Chrome & Accent Rail`,className:`mt-tex-accent-rail`,recipe:`WP8 #1F1F1F / #DDDDDD chrome slab anchored by a 4px vertical system accent rail`,notes:`Used for top-anchored MessageDialogs, active list rows, and bottom Application Bar chrome.`}],geometry:{grid:`12dp base spacing unit · 12dp page margins · 4dp Live Tile gutter · 6-column Start grid`,radii:[{name:`Square Family (Default)`,value:`0px`,usage:`Live Tiles, border buttons, toggles, sliders, text boxes, list rows, dialogs`},{name:`App Bar Icon Ring`,value:`50% (42px)`,usage:`Strictly reserved for bottom Application Bar monochrome circular action rings`},{name:`Radio Control`,value:`50% (20px / 10px)`,usage:`Strictly reserved for mutually exclusive radio rings and inner accent dots`}],borders:`2px sharp solid strokes on BorderButtons, ToggleSwitches & CheckBoxes; 3px solid borders on light-fill TextBoxes and Pivot accent underlines.`,elevation:`Zero drop shadows. Depth is communicated via 3D turnstile z-axis motion, tilt-on-press, flat #1F1F1F chrome slabs, and typographic scale.`},motion:{duration:`90ms press nudge · 120ms 3D tile tilt · 250ms pivot & toggle snap · 300ms turnstile flip`,easing:`WinJS Primary cubic-bezier(0.1, 0.9, 0.2, 1) & Silverlight ExponentialOut(6 / 15)`,pressFeedback:`3D perspective tilt-on-press on Live Tiles; 6dp down-left nudge on text rows; circular monochrome inversion on App Bar icons.`,signature:`5-dot traveling indeterminate progress bar (4px accent squares accelerating in, drifting across center, accelerating out).`},dnaScores:{chromeMinimalism:92,latentMateriality:14,cornerSharpness:96,typeAuthority:98,accentRestraint:90,infoDensity:62,spatialStructure:92,kineticMotion:88},atomic:{palette:[`#000000`,`#1F1F1F`,`#FFFFFF`,`#1BA1E2`,`#A20025`],typeFamily:`Selawik`,typeWeight:300,monoFamily:`JetBrains Mono`,sampleHeading:`now playing`,textureClass:`mt-tex-live-tile`,textureLabel:`Live Tile 0px Plane`}};function T(e){let t=t=>{let n=e.getBoundingClientRect();if(!n.width||!n.height)return;let r=(t.clientX-n.left)/n.width*2-1,i=(t.clientY-n.top)/n.height*2-1;e.style.setProperty(`--mt-tilt-x`,`${(-i*9).toFixed(2)}deg`),e.style.setProperty(`--mt-tilt-y`,`${(r*9).toFixed(2)}deg`),e.classList.add(`is-tilting`)},n=()=>{e.classList.remove(`is-tilting`)};e.addEventListener(`pointerdown`,t),e.addEventListener(`pointerup`,n),e.addEventListener(`pointerleave`,n),e.addEventListener(`pointercancel`,n)}var E=[{id:`cobalt`,name:`cobalt`,hex:`#1BA1E2`},{id:`crimson`,name:`crimson`,hex:`#A20025`},{id:`emerald`,name:`emerald`,hex:`#008A00`},{id:`amber`,name:`amber`,hex:`#F0A30A`}];function D(){return`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="6" y="5" width="4" height="14"/>
    <rect x="14" y="5" width="4" height="14"/>
  </svg>`}function O(e){let t=t=>{let n=e.getBoundingClientRect();if(!n.width||!n.height)return;let r=(t.clientX-n.left)/n.width*2-1,i=(t.clientY-n.top)/n.height*2-1;e.style.setProperty(`--mt-tilt-x`,`${(-i*9).toFixed(2)}deg`),e.style.setProperty(`--mt-tilt-y`,`${(r*9).toFixed(2)}deg`),e.classList.add(`is-tilting`)},n=()=>e.classList.remove(`is-tilting`);e.addEventListener(`pointerdown`,t),e.addEventListener(`pointerup`,n),e.addEventListener(`pointerleave`,n),e.addEventListener(`pointercancel`,n)}var k={id:`antigravity`,order:6,name:`Antigravity IDE`,shortName:`Antigravity`,era:`2026–Present · Agentic Synthesis`,lineage:`Bauhaus Grid × suckless Discipline × Teenage Engineering Tactility × Nothing Telemetry × Metro Typography`,tagline:`Minimalism with latent material complexity — using the future to augment the design of the past.`,authorAgent:`antigravity-ide-artisan`,defaultMode:`dark`,manifesto:[{title:`01 · Stillness at Rest, Materiality on Engagement`,body:`At rest, surfaces remain razor-flat, hairline-bounded, and quiet—honoring suckless and Bauhaus clarity. Hover, focus, or active telemetry wakes latent optical complexity: 1px top specular chamfers, recessed instrument wells, and sub-surface micro-dot matrices.`},{title:`02 · Hairline Architecture Over Decorative Chrome`,body:`Every workspace pane is separated by crisp 1px translucent hairlines rather than drop shadows or floating cards. Depth is communicated through value steps (#0D0F12 → #14171C → #1B1F27) and precision inset contours.`},{title:`03 · Tabular Telemetry & Hybrid Type Hierarchy`,body:`Inter anchors calm interface prose, Geist Mono governs code, paths, and tabular instrumentation, and Doto surfaces live hardware-grade readouts only where signal telemetry demands immediate visual separation.`},{title:`04 · Single-Signal Cobalt Discipline`,body:`Color is reserved for state, focus, and live signal—never mood lighting. Electric cobalt-cyan (#38BDF8 dark / #0284C7 light) marks active execution rails, while amber and crimson are strictly gated to diagnostics.`},{title:`05 · Parametric Future-Past Synthesis`,body:`Design tokens are live, inspectable, and remixable at runtime. Corner geometry, density, materiality depth, font stacks, and motion damping can continuously interpolate across five historical design ancestors.`}],forbidden:[`Purple-on-dark AI gradient backdrops or ambient radial wash blobs`,`Glowing neon borders, blurred outer box-shadow halos, or cyberpunk bloom`,`Icon-stuffed bento dashboard grids with gratuitous decorative badges`,`Heavy frosted glassmorphism blur stacks that degrade monospace legibility`,`Overshooting elastic springs or sluggish theatrics that delay tool input`],colors:{dark:[{name:`Obsidian Ground`,token:`--ag-bg`,hex:`#0D0F12`,role:`Primary IDE canvas & workbench recess`},{name:`Slate Pane`,token:`--ag-surface`,hex:`#14171C`,role:`Docked panels, tabs, and toolbars`},{name:`Elevated Surface`,token:`--ag-surface-raised`,hex:`#1B1F27`,role:`Hovered controls & active rows`},{name:`Telemetry Well`,token:`--ag-well`,hex:`#090B0E`,role:`Recessed scope, command input, code editor`},{name:`Primary Ink`,token:`--ag-ink`,hex:`#EDF1F7`,role:`High-contrast body copy & symbols`},{name:`Muted Ink`,token:`--ag-ink-muted`,hex:`#8C95A6`,role:`Metadata, secondary labels, timestamps`},{name:`Cobalt Signal`,token:`--ag-accent`,hex:`#38BDF8`,role:`Active rail, focus caret, live signal peak`},{name:`Caution Amber`,token:`--ag-warn`,hex:`#F59E0B`,role:`Non-blocking diagnostic warning`},{name:`Alert Crimson`,token:`--ag-alert`,hex:`#EF4444`,role:`Clip fault, error rail, destructive action`}],light:[{name:`Daylight Ground`,token:`--ag-bg`,hex:`#F7F8FA`,role:`Primary daylight IDE canvas`},{name:`Studio Pane`,token:`--ag-surface`,hex:`#FFFFFF`,role:`Clean workspace planes & panels`},{name:`Raised Surface`,token:`--ag-surface-raised`,hex:`#EEF1F5`,role:`Hovered rows & active tabs`},{name:`Recessed Well`,token:`--ag-well`,hex:`#E9EDF3`,role:`Scope cavity, search bar, editor field`},{name:`Primary Ink`,token:`--ag-ink`,hex:`#111418`,role:`Crisp editorial & code ink`},{name:`Secondary Ink`,token:`--ag-ink-muted`,hex:`#5A6577`,role:`Metadata & quiet chrome labels`},{name:`Daylight Cobalt`,token:`--ag-accent`,hex:`#0284C7`,role:`Active signal & focus indicator`},{name:`Caution Amber`,token:`--ag-warn`,hex:`#D97706`,role:`Diagnostic warning rail`},{name:`Alert Crimson`,token:`--ag-alert`,hex:`#DC2626`,role:`Critical fault & destructive state`}]},typography:{primary:`Inter`,mono:`Geist Mono`,display:`Doto`,notes:`Engineered for dual legibility: calm humanist-grotesque Inter for hierarchy, Geist Mono with strict tabular-nums for IDE rows and live CSS tokens, and Doto dot-matrix numerals for hardware-inspired signal telemetry.`,scale:[{role:`Workbench Heading`,family:`Inter`,size:`20px`,weight:600,tracking:`-0.025em`,sample:`Latent Materiality`},{role:`Track / Pane Title`,family:`Inter`,size:`15px`,weight:600,tracking:`-0.02em`,sample:`Latent Specular Drift`},{role:`Telemetry Readout`,family:`Doto`,size:`13px`,weight:700,tracking:`0.06em`,transform:`uppercase`,sample:`120 BPM · 48KHZ · MAT 65%`},{role:`IDE File Tab / Token`,family:`Geist Mono`,size:`11px`,weight:500,tracking:`0.02em`,sample:`--ag-materiality: 0.65;`},{role:`Micro Kicker`,family:`Geist Mono`,size:`10px`,weight:500,tracking:`0.08em`,transform:`uppercase`,sample:`SIGNAL LOCK · USB-DAC`}]},textures:[{name:`Obsidian Architectural Pane`,className:`ag-tex-obsidian-pane`,recipe:`24px 1px hairline coordinate mesh + 2.5% top luminance falloff`,notes:`Baseline quiet IDE canvas plane; establishes geometric alignment without visual noise.`},{name:`Latent Specular Edge`,className:`ag-tex-latent-specular`,recipe:`1px top chamfer glint + 6px micro-dot matrix scaled by --ag-materiality`,notes:`Dormant at rest; illuminates when hovering or focusing precision controls.`},{name:`Micro-Dot Telemetry Well`,className:`ag-tex-micro-dot-telemetry`,recipe:`Recessed #090B0E cavity + 5px optical dot array + 7% cobalt horizon tint`,notes:`Used inside oscilloscopes, phase wells, and live token editors.`},{name:`IDE Hairline Rail`,className:`ag-tex-ide-hairline`,recipe:`12px horizontal ledger lines + 2px left cobalt execution accent rail`,notes:`Echoes suckless efficiency and code-editor gutters for dense list scanning.`}],geometry:{grid:`4px micro-unit · 1px structural hairline splits · parametric --ag-density scaling`,radii:[{name:`Micro Crisp`,value:`var(--ag-radius-sm) · 1px`,usage:`Meter fills, slider thumbs, inline tags`},{name:`Native IDE`,value:`var(--ag-radius) · 2px`,usage:`Buttons, tabs, panes, inputs (live 0–24px)`},{name:`Outer Shell`,value:`var(--ag-radius-lg) · 3px`,usage:`Workbench frame & dialog enclosures`}],borders:`1px solid rgba(255,255,255,0.09) dark / rgba(15,23,42,0.10) light; 2px solid accent rails for active state`,elevation:`Zero ambient drop shadows; depth via luminance steps + latent 1px top specular chamfer + inset well shadow`},motion:{duration:`140ms default (live parametric 0ms / 140ms / 280ms)`,easing:`cubic-bezier(0.2, 0.8, 0.2, 1) — critically damped precision deceleration`,pressFeedback:`1px mechanical vertical travel + inset recessed shadow on active trigger`,signature:`Latent optical wake: specular chamfer & micro-dot telemetry crossfade silently on engagement`},dnaScores:{chromeMinimalism:90,latentMateriality:78,cornerSharpness:88,typeAuthority:82,accentRestraint:92,infoDensity:84,spatialStructure:92,kineticMotion:46},atomic:{palette:[`#0D0F12`,`#14171C`,`#1B1F27`,`#EDF1F7`,`#38BDF8`],typeFamily:`Inter`,typeWeight:500,monoFamily:`Geist Mono`,sampleHeading:`Latent Materiality`,textureClass:`ag-tex-latent-specular`,textureLabel:`Latent Specular Edge`}},A={"inter-geist":{label:`Inter + Geist Mono`,ui:`"Inter", "Geist", system-ui, -apple-system, sans-serif`,mono:`"Geist Mono", "JetBrains Mono", ui-monospace, monospace`,display:`"Doto", "Geist Mono", monospace`},"doto-geist":{label:`Doto + Geist`,ui:`"Geist", "Inter", system-ui, sans-serif`,mono:`"Geist Mono", ui-monospace, monospace`,display:`"Doto", "Geist Mono", monospace`},"jost-dm":{label:`Jost + DM Mono`,ui:`"Jost", "Inter", system-ui, sans-serif`,mono:`"DM Mono", "Geist Mono", monospace`,display:`"Jost", "Space Grotesk", sans-serif`},"selawik-mono":{label:`Selawik + Mono`,ui:`"Selawik", "Inter", system-ui, sans-serif`,mono:`"Geist Mono", "Space Mono", monospace`,display:`"Selawik", "Inter", sans-serif`},"jetbrains-pure":{label:`JetBrains Mono Pure`,ui:`"JetBrains Mono", "Geist Mono", monospace`,mono:`"JetBrains Mono", ui-monospace, monospace`,display:`"JetBrains Mono", monospace`}},j=[{hex:`#38BDF8`,name:`Antigravity Cobalt`},{hex:`#FF5A00`,name:`TE Signal Orange`},{hex:`#D71921`,name:`Nothing Red`},{hex:`#005577`,name:`suckless Cyan`},{hex:`#1BA1E2`,name:`Metro Cyan`},{hex:`#F2B632`,name:`Bauhaus Ochre`}],M={native:{id:`native`,label:`Antigravity Native`,radius:2,density:.45,materiality:.65,accent:null,fontStack:`inter-geist`,motionMs:140},"future-past":{id:`future-past`,label:`Future-Past (Balanced)`,radius:4,density:.5,materiality:.85,accent:`#38BDF8`,fontStack:`doto-geist`,motionMs:140},"suckless-te":{id:`suckless-te`,label:`suckless × TE`,radius:0,density:.15,materiality:.78,accent:`#FF5A00`,fontStack:`jetbrains-pure`,motionMs:0},"bauhaus-nothing":{id:`bauhaus-nothing`,label:`Bauhaus × Nothing`,radius:12,density:.65,materiality:.92,accent:`#D71921`,fontStack:`doto-geist`,motionMs:140},"metro-ag":{id:`metro-ag`,label:`Metro × Antigravity`,radius:0,density:.85,materiality:.35,accent:`#1BA1E2`,fontStack:`selawik-mono`,motionMs:280}};function N(e){return e===`light`?`#0284C7`:`#38BDF8`}var P={id:`de-clarus`,order:7,name:`DE-CLARUS`,shortName:`DE-CLARUS`,era:`2027 · Future-Past Synthesis`,lineage:`dwm tiling × Metro content-as-chrome × Bauhaus Jost geometry × TE tactile micro-bevels × Nothing continuous telemetry`,tagline:`Highly text-driven tiled typographic streams with Edge-Truth corners, Semantic Vanity Gaps, adaptive fields, and dual-register latent materiality.`,authorAgent:`de-clarus-core`,defaultMode:`light`,manifesto:[{title:`Content Is Chrome`,body:`Live data streams, Nerd Font icons, and 4-tier inverted inline tokens form the UI structure directly. No element exists merely out of convention.`},{title:`Edge-Truth Corners`,body:`Any pane edge flush against a screen boundary or coupled sibling stays strictly 0px sharp; interior free-standing corners take light 6px rounding.`},{title:`Semantic Vanity Gaps`,body:`Zero gap + 1px hairline seam binds coupled contexts together; a deliberate 10px vanity gap separates unrelated contexts so whitespace carries meaning.`},{title:`Dual-Register Latent Materiality`,body:`Completely flat ink-on-field typography at rest. Active windows earn a crisp directional shadow; hovered/pressed inline tokens awaken TE-style tactile bevels and recessed wells.`},{title:`Unified 1em Glyph Stream`,body:`JetBrains Mono Nerd Font glyphs and modern sculptural vector symbols share an identical 1em vertical rhythm so inline data sentences never wobble.`},{title:`Continuous Morphing Command Bar`,body:`One continuous NOS-style element expands rapidly rightward (contextual detail) and vertically (multiline telemetry) instead of spawning detached popups.`}],forbidden:[`Hamburger menus and hidden drawer navigation.`,`Bottom tab bars.`,`Unlabelled icon-only controls without inline text or keybind syntax.`,`Drop shadows on inactive panes or resting passive containers.`,`Nested rounded cards inside rounded cards.`,`Decorative multi-color gradients or arbitrary brand accents that break monochrome field-vs-ink inversion.`],colors:{light:[{name:`Mineral Slate Field`,token:`--dc-field (slate)`,hex:`#A6B7C6`,role:`Canonical baseline resting field inspired by architectural mineral stock.`},{name:`Resting Pane`,token:`--dc-pane`,hex:`#9EB0C0`,role:`Flush inactive tiled pane surface—zero shadow.`},{name:`Active Pane`,token:`--dc-pane-active`,hex:`#AEC0CF`,role:`Focused window luminance step paired with directional elevation shadow.`},{name:`Recessed Well`,token:`--dc-well`,hex:`#92A6B8`,role:`Command bar, spectrum scopes, and pressed tactile wells.`},{name:`Primary Ink`,token:`--dc-ink`,hex:`#FFFFFF`,role:`Single crisp foreground ink + solid inverted pill fill.`},{name:`Inverse Ink`,token:`--dc-ink-inv`,hex:`#4C6378`,role:`Legible text inside solid inverted pills and starburst badges.`},{name:`Adaptive Signal`,token:`--dc-signal`,hex:`#FF5A00`,role:`Reserved strictly for keyboard focus, live playback, or urgent alerts.`},{name:`Warm Paper Alt`,token:`--dc-field (paper)`,hex:`#E7E2D8`,role:`Alternative light adaptive field paired with #161412 ink.`}],dark:[{name:`Obsidian Night Field`,token:`--dc-field (obsidian)`,hex:`#0E1318`,role:`Deep mineral night canvas.`},{name:`Resting Pane`,token:`--dc-pane`,hex:`#131A21`,role:`Flat inactive tiled pane surface.`},{name:`Active Pane`,token:`--dc-pane-active`,hex:`#1A232D`,role:`Focused window surface lifted with crisp directional shadow.`},{name:`Recessed Well`,token:`--dc-well`,hex:`#0A0E12`,role:`Command bar well and signal scope backdrop.`},{name:`Primary Ink`,token:`--dc-ink`,hex:`#EDF2F7`,role:`High-contrast foreground text and inverted token fill.`},{name:`Adaptive Signal`,token:`--dc-signal`,hex:`#38BDF8`,role:`Electric cobalt focus, active playback, and live telemetry indicator.`},{name:`Sage Mineral Alt`,token:`--dc-field (sage)`,hex:`#263532`,role:`Alternative dark mineral field paired with #F2B632 signal.`}]},typography:{display:`Jost`,primary:`Selawik`,mono:`JetBrains Mono NF`,notes:`Three-voice hierarchy: JetBrains Mono Nerd Font anchors the live text stream, tabular numerals, and inline 1em Nerd Font glyphs; Selawik delivers calm humanist UI reading; Jost supplies Bauhaus geometric emphasis for titles and structural highlights.`,scale:[{role:`Highlight / Title`,family:`"Jost", sans-serif`,size:`34px`,weight:600,tracking:`-0.02em`,sample:`DE-CLARUS · Tiled Typographic Stream`},{role:`Section Heading`,family:`"Jost", sans-serif`,size:`22px`,weight:600,tracking:`-0.015em`,sample:`Content Is Chrome · Latent Depth`},{role:`Normal Interface`,family:`"Selawik", sans-serif`,size:`15px`,weight:400,tracking:`0em`,sample:`Dense information aspects balanced with idealized whitespace.`},{role:`Inline Token Stream`,family:`"JetBrains Mono NF", monospace`,size:`13.5px`,weight:400,tracking:`0.04em`,sample:` SAT [15] (AUG) *EST* 10:53 ·  80°F [SUNNY]`},{role:`Tabular Telemetry`,family:`"JetBrains Mono NF", monospace`,size:`13px`,weight:700,tracking:`0.08em`,sample:` 01:05 / 04:18 · 48.0 KHZ · -6.0 DB · 118 BPM`},{role:`Dormant Chrome Micro`,family:`"JetBrains Mono NF", monospace`,size:`10.5px`,weight:700,tracking:`0.12em`,transform:`uppercase`,sample:`PANE 01 · COUPLED SEAM 0PX · ACTIVE SHADOW ON`}]},textures:[{name:`Mineral Adaptive Field`,className:`dc-tex-mineral-field`,recipe:`background: var(--dc-field) + subtle hairline rhythm`,notes:`Serene low-glare architectural field that adapts effortlessly across Slate, Obsidian, Paper, and Sage.`},{name:`Positive / Negative Token Inversion`,className:`dc-tex-token-inversion`,recipe:`bare text · 1px outline pill · solid var(--dc-ink) fill`,notes:`Primary resting hierarchy achieved purely through ink polarity inversion rather than multi-color clutter.`},{name:`Latent Tactile Micro-Bevel`,className:`dc-tex-latent-bevel`,recipe:`inset 0 1px 0 var(--dc-hi), 0 2px 5px var(--dc-sh)`,notes:`Completely dormant at rest; awakens on hover, focus, or press to give text tokens machined physicality.`},{name:`Edge-Truth Seam & Vanity Gap`,className:`dc-tex-edge-seam`,recipe:`coupled 0px + 1px seam · distinct 10px vanity gap`,notes:`Spatial separation encodes semantic coupling: zero gap between related panes, open field between distinct contexts.`}],geometry:{grid:`4px micro rhythm · 0px coupled seams · 10px semantic vanity gaps`,borders:`1px solid var(--dc-hairline) between coupled panes; elevated hairline-strong on active window`,elevation:`Flat at rest; crisp directional shadow exclusively on the active pane + tactile bevels on engaged inline tokens`,radii:[{name:`Edge-Flush`,value:`0px`,usage:`Any pane edge touching screen boundary or coupled sibling`},{name:`Interior Pane`,value:`6px`,usage:`Free-standing interior pane corners`},{name:`Inline Pill`,value:`999px`,usage:`Outlined & solid inverted inline data tokens`},{name:`Morphing Bar`,value:`12px`,usage:`Continuous command bar in expanded multiline state`}]},motion:{duration:`45ms macro · 140ms micro`,easing:`cubic-bezier(0.2, 0, 0, 1)`,pressFeedback:`Macro pane focus snaps in 45ms; engaged inline tokens lift with tactile bevel on hover and sink into recessed well on press.`,signature:`Single-element Continuous Command Bar rapidly morphs rightward (contextual detail) and vertically (multiline telemetry) in 140ms.`},dnaScores:{chromeMinimalism:94,latentMateriality:82,cornerSharpness:74,typeAuthority:96,accentRestraint:92,infoDensity:88,spatialStructure:91,kineticMotion:72},atomic:{palette:[`#A6B7C6`,`#9EB0C0`,`#0E1318`,`#FFFFFF`,`#FF5A00`],typeFamily:`"Jost", sans-serif`,typeWeight:600,monoFamily:`"JetBrains Mono NF", monospace`,sampleHeading:`DE-CLARUS`,textureClass:`dc-tex-mineral-field`,textureLabel:`Mineral Field + 4-Tier Tokens`}},F=[{id:`slate`,label:`SLATE`,desc:`#A6B7C6 Mineral`},{id:`obsidian`,label:`OBSIDIAN`,desc:`#0E1318 Night`},{id:`paper`,label:`PAPER`,desc:`#E7E2D8 Warm`},{id:`sage`,label:`SAGE`,desc:`#263532 Mineral`}],I=[{cmd:`field slate`,icon:``,cat:`FIELD`,detail:`Switch canvas to #A6B7C6 Mineral Slate + #FFFFFF ink inversion`,action:`slate`},{cmd:`field obsidian`,icon:``,cat:`FIELD`,detail:`Switch canvas to #0E1318 Obsidian Night + #38BDF8 cobalt signal`,action:`obsidian`},{cmd:`field paper`,icon:``,cat:`FIELD`,detail:`Switch canvas to #E7E2D8 Warm Paper + #161412 architectural ink`,action:`paper`},{cmd:`field sage`,icon:``,cat:`FIELD`,detail:`Switch canvas to #263532 Sage Mineral + #F2B632 amber signal`,action:`sage`},{cmd:`toggle float chrome`,icon:``,cat:`CHROME`,detail:`Reveal dormant traffic-light window controls on the active pane`,action:`float`},{cmd:`pulse signal alert`,icon:``,cat:`STATE`,detail:`Inject adaptive signal highlight across live inline telemetry`,action:`signal`}],L=[{...e,mountPrimitives:function(e,{mode:n}={}){if(!e)return{destroy(){}};e.dataset.lang=`nothing`,n===`dark`||n===`light`?e.dataset.mode=n:e.dataset.mode||(e.dataset.mode=`dark`);let r=0,i=!0,a=1,o=68,s=!1,c=``;for(let e=0;e<20;e++)c+=`<span class="nt-dot-progress__cell" data-dot-idx="${e}" role="button" tabindex="0" aria-label="Set progress to ${Math.round((e+1)/20*100)}%"></span>`;e.innerHTML=`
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
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><circle cx="6" cy="6" r="4"/></svg>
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
            ${c}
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
            <span class="nt-input-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>
            <input
              type="text"
              class="nt-input"
              placeholder="Filter devices, glyphs, routes..."
              aria-label="Filter devices or routes"
              data-nt-prim-input
            />
            <button type="button" class="nt-input-clear" aria-label="Clear input" data-nt-prim-clear hidden>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div class="nt-prim-row" style="justify-content: space-between;">
            <span class="nt-chip">
              ${function(){let e=``;for(let n of t)for(let t of n)e+=t===`1`?`<i class="on"></i>`:t===`S`?`<i class="sig"></i>`:`<i></i>`;return`<span class="nt-glyph-9x9" aria-hidden="true">${e}</span>`}()}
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
  `;let l=e.querySelector(`[data-nt-press-readout]`),u=e.querySelector(`[data-nt-switch]`),d=e.querySelector(`[data-nt-switch-sub]`),f=e.querySelector(`[data-nt-seg]`),p=Array.from(e.querySelectorAll(`[data-seg-idx]`)),m=e.querySelector(`[data-nt-mode-readout]`),h=e.querySelector(`[data-nt-range]`),g=e.querySelector(`[data-nt-slider-track]`),_=e.querySelector(`[data-nt-slider-val]`),v=Array.from(e.querySelectorAll(`[data-dot-idx]`)),y=e.querySelector(`[data-nt-prim-input]`),b=e.querySelector(`[data-nt-prim-clear]`),x=e.querySelector(`[data-nt-input-echo]`),S=e.querySelector(`[data-nt-alert-title]`),C=e.querySelector(`[data-nt-alert-body]`),w=e.querySelector(`[data-nt-alert-btn]`),T=[`CLASSIC`,`OS 5`,`GLYPH`];function E(e){o=Math.max(0,Math.min(100,Math.round(Number(e)||0))),h.value=String(o),g.style.setProperty(`--nt-pct`,`${o}%`),_.textContent=`${o}%`;let t=Math.round(o/100*20);v.forEach((e,n)=>{let r=n<t,i=t>0&&n===t-1;e.classList.toggle(`is-lit`,r&&!i),e.classList.toggle(`is-head`,i)})}function D(e){a=e,f.style.setProperty(`--nt-seg-index`,String(e)),m.textContent=T[e]||`OS 5`,p.forEach((t,n)=>{t.setAttribute(`aria-selected`,String(n===e))})}return e.querySelectorAll(`[data-nt-action]`).forEach(e=>{e.addEventListener(`click`,()=>{r+=1;let t=e.getAttribute(`data-nt-action`).toUpperCase();l.textContent=`${String(r).padStart(2,`0`)} ${t}`})}),u.addEventListener(`click`,()=>{i=!i,u.setAttribute(`aria-checked`,String(i)),d.textContent=i?`Rear LED matrix active · Invert ON`:`Rear LED matrix standby · OFF`}),p.forEach(e=>{e.addEventListener(`click`,()=>{D(Number(e.getAttribute(`data-seg-idx`)))})}),h.addEventListener(`input`,e=>{E(e.target.value)}),v.forEach((e,t)=>{let n=()=>E(Math.round((t+1)/20*100));e.addEventListener(`click`,n),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n())})}),y.addEventListener(`input`,()=>{let e=y.value.trim();b.hidden=e.length===0,x.textContent=e?`QUERY: ${e.slice(0,12).toUpperCase()}`:`READY`}),b.addEventListener(`click`,()=>{y.value=``,b.hidden=!0,x.textContent=`READY`,y.focus()}),w.addEventListener(`click`,()=>{(s=!s)?(S.textContent=`Signal Sync Restored (0.0ms)`,C.textContent=`Clock locked to USB-C DAC master oscillator. Click restore to inspect alert state.`,w.textContent=`Simulate Alert`):(S.textContent=`DAC Clock Drift Detected (+1.2ms)`,C.textContent=`Overlays never frost over dimmed backdrops. Signal red #D71921 is reserved strictly for status confirmation.`,w.textContent=`Acknowledge`)}),E(o),D(a),{destroy(){e.innerHTML=``}}},mountMusicMockup:function(i,l,e={}){if(!i||!l)return{setRendition(){},setMode(){},setSimulatedState(){},destroy(){}};let t=l.getState(),n=!!e.compact,r=e.showRenditionTabs!==!1,u=[1,2,3].includes(Number(e.rendition))?Number(e.rendition):t.rendition||1,d=e.mode===`light`||e.mode===`dark`?e.mode:t.themeMode||`dark`,f=t.simulatedState||`rest`;i.dataset.lang=`nothing`,i.dataset.mode=d,i.dataset.sim=f;let p=t.eqBands||[],m=t.outputRoutes||[],h=p.map((e,t)=>`
      <div class="nt-eq-band" data-eq-col="${t}">
        <span class="nt-eq-db" data-eq-val="${t}">0.0</span>
        <div
          class="nt-eq-fader"
          role="slider"
          tabindex="0"
          aria-label="${c(e.label)} EQ band"
          aria-valuemin="-12"
          aria-valuemax="12"
          aria-valuenow="0"
          data-eq-fader="${t}"
        >
          <div class="nt-eq-track">
            <span class="nt-eq-zero" aria-hidden="true"></span>
            <span class="nt-eq-fill" data-eq-fill="${t}"></span>
            <span class="nt-eq-thumb" data-eq-thumb="${t}"></span>
          </div>
        </div>
        <span class="nt-eq-lbl">${c(e.short)}</span>
      </div>
    `).join(``),g=m.map((e,t)=>`
      <button
        type="button"
        class="nt-seg__btn"
        role="tab"
        aria-selected="${t===0?`true`:`false`}"
        data-route-id="${c(e.id)}"
        data-route-idx="${t}"
      >${c(e.short)}</button>
    `).join(``),_=r?`
      <div class="nt-seg" role="tablist" aria-label="Music deck rendition" style="--nt-seg-count: 3; --nt-seg-index: ${u-1};" data-nt-rend-seg>
        <span class="nt-seg__thumb" aria-hidden="true"></span>
        <button type="button" class="nt-seg__btn" role="tab" aria-selected="${u===1}" data-rend-btn="1">01 Play</button>
        <button type="button" class="nt-seg__btn" role="tab" aria-selected="${u===2}" data-rend-btn="2">02 Queue</button>
        <button type="button" class="nt-seg__btn" role="tab" aria-selected="${u===3}" data-rend-btn="3">03 EQ</button>
      </div>
    `:``;i.innerHTML=`
    <div class="nt-deck${n?` nt-deck--compact`:``}" data-nt-deck>
      <!-- Header -->
      <header class="nt-deck-top">
        <div class="nt-brand-lockup">
          <span class="nt-led-dot nt-led-dot--signal" data-nt-live-dot></span>
          <span class="nt-brand-word">AUDIO ( 5 )</span>
          <span class="nt-brand-sub" data-nt-header-fmt>FLAC</span>
        </div>
        <button type="button" class="nt-synth-pill" aria-pressed="false" data-nt-synth-btn>
          <span>SYNTH</span>
          <span data-nt-synth-state>OFF</span>
        </button>
      </header>

      <!-- Simulated Alert Strip (visible in data-sim="alert") -->
      <div class="nt-alert-strip" role="status" aria-live="polite">
        <span style="display:inline-flex;align-items:center;gap:7px;">
          <span class="nt-led-dot nt-led-dot--signal"></span>
          <span>SIGNAL CLIP · BUFFER UNDERRUN</span>
        </span>
        <span class="nt-mono">-0.0 dBFS</span>
      </div>

      ${_}

      <div class="nt-panels">
        <!-- ============================================================
             RENDITION 1: NOW PLAYING / GLYPH LED RING
             ============================================================ -->
        <section class="nt-panel${u===1?` is-active`:``}" data-nt-panel="1" aria-label="Now Playing">
          <div class="nt-r1-layout">
            <!-- Hero Circular Glyph LED Ring -->
            <div class="nt-glyph-stage">
              <div
                class="nt-glyph-ring-box"
                role="slider"
                tabindex="0"
                aria-label="Circular Glyph playback scrub ring"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow="25"
                data-nt-glyph-ring
              >
                ${function(){let e=[],t=[];for(let t=0;t<36;t++){let n=t/36*Math.PI*2-Math.PI/2,r=(100+Math.cos(n)*84).toFixed(2),i=(100+Math.sin(n)*84).toFixed(2);e.push(`<circle class="nt-glyph-dot" data-ring-idx="${t}" cx="${r}" cy="${i}" r="3.2"/>`)}for(let e=0;e<12;e++){let n=e/12*Math.PI*2-Math.PI/2,r=(100+Math.cos(n)*68).toFixed(2),i=(100+Math.sin(n)*68).toFixed(2);t.push(`<circle cx="${r}" cy="${i}" r="1.25" fill="currentColor" opacity="0.22"/>`)}return`
    <svg class="nt-glyph-svg" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="93" fill="none" stroke="currentColor" stroke-width="0.75" opacity="0.1"/>
      <g>${t.join(``)}</g>
      <g data-nt-ring-dots>${e.join(``)}</g>
      <circle data-nt-ring-signal cx="100" cy="6.5" r="3.2" fill="#D71921"/>
    </svg>
  `}()}
                <div class="nt-glyph-center">
                  <div class="nt-doto-timer" data-nt-doto-time>01:04</div>
                  <div class="nt-timer-sub">
                    <span class="nt-led-dot nt-led-dot--signal" style="width:5px;height:5px;" data-nt-center-dot></span>
                    <span data-nt-play-status>PLAYING</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Telemetry Card, Dot Rail, Transport & Volume -->
            <div class="nt-r1-col">
              <div class="nt-card nt-track-meta">
                <div class="nt-track-head">
                  <div style="min-width:0;">
                    <h3 class="nt-track-title" data-nt-title>—</h3>
                    <p class="nt-track-artist" data-nt-artist>—</p>
                  </div>
                  <span class="nt-track-num" data-nt-num>01</span>
                </div>
                <div class="nt-telemetry-strip">
                  <span class="nt-telem-tag" data-nt-bpm>118 BPM</span>
                  <span class="nt-telem-tag" data-nt-key>A MIN</span>
                  <span class="nt-telem-tag" data-nt-format>FLAC 24/48</span>
                </div>
              </div>

              <!-- Scrubbable Dot Progress Rail -->
              <div class="nt-scrub-box">
                <div class="nt-dot-rail-wrap">
                  <div class="nt-dot-rail" data-nt-rail-dots>${function(){let e=``;for(let t=0;t<28;t++)e+=`<span class="nt-dot-rail__dot" data-rail-idx="${t}"></span>`;return e}()}</div>
                  <input
                    type="range"
                    class="nt-dot-rail-input"
                    min="0"
                    max="1000"
                    value="0"
                    aria-label="Seek track position"
                    data-nt-seek-input
                  />
                </div>
                <div class="nt-time-row">
                  <span data-nt-elapsed>00:00</span>
                  <span data-nt-duration>00:00</span>
                </div>
              </div>

              <!-- Tactile Transport Controls -->
              <div class="nt-transport">
                <button type="button" class="nt-icon-btn nt-icon-btn--ghost" aria-label="Toggle shuffle" aria-pressed="false" data-nt-shuffle>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>
                </button>
                <button type="button" class="nt-icon-btn" aria-label="Previous track" data-nt-prev>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="5" x2="6" y2="19"/><polygon points="18,6 10,12 18,18" fill="currentColor" stroke="none"/></svg>
                </button>
                <button type="button" class="nt-play-capsule" aria-label="Play or pause" data-nt-play>
                  <span data-nt-play-icon style="display:inline-flex;">${s}</span>
                  <span data-nt-play-lbl>PAUSE</span>
                </button>
                <button type="button" class="nt-icon-btn" aria-label="Next track" data-nt-next>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="5" x2="18" y2="19"/><polygon points="6,6 14,12 6,18" fill="currentColor" stroke="none"/></svg>
                </button>
                <button type="button" class="nt-icon-btn nt-icon-btn--ghost" aria-label="Cycle repeat mode" aria-pressed="false" data-nt-repeat>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
                  <span class="nt-repeat-badge" data-nt-repeat-badge></span>
                </button>
              </div>

              <!-- Volume Bar -->
              <div class="nt-vol-row">
                <span class="nt-vol-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></span>
                <div class="nt-slider-track" style="--nt-pct: 78%;" data-nt-vol-track>
                  <div class="nt-slider-rail"><div class="nt-slider-fill"></div></div>
                  <input
                    type="range"
                    class="nt-range"
                    min="0"
                    max="100"
                    value="78"
                    aria-label="Output volume"
                    data-nt-vol-input
                  />
                </div>
                <span class="nt-vol-val" data-nt-vol-val>78%</span>
              </div>
            </div>
          </div>
        </section>

        <!-- ============================================================
             RENDITION 2: LIBRARY & QUEUE
             ============================================================ -->
        <section class="nt-panel${u===2?` is-active`:``}" data-nt-panel="2" aria-label="Library and Queue">
          <div class="nt-r2-bar">
            <div class="nt-input-wrap">
              <span class="nt-input-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>
              <input
                type="search"
                class="nt-input"
                placeholder="Search tracks, artists, tags..."
                aria-label="Search music library"
                data-nt-search-input
              />
              <button type="button" class="nt-input-clear" aria-label="Clear search" data-nt-search-clear hidden>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <span class="nt-r2-count" data-nt-track-count>06/06</span>
          </div>

          <div class="nt-track-list" role="list" data-nt-track-list></div>

          <div class="nt-r2-footer">
            <div class="nt-r2-now">
              <span class="nt-led-dot nt-led-dot--signal" data-nt-r2-dot></span>
              <span class="nt-r2-now-title" data-nt-r2-title>—</span>
            </div>
            <div style="display:inline-flex;align-items:center;gap:8px;flex-shrink:0;">
              <span class="nt-mono" style="font-size:0.6875rem;color:var(--nt-text-dim);" data-nt-r2-time>00:00</span>
              <button type="button" class="nt-icon-btn" style="width:30px;height:30px;" aria-label="Toggle playback" data-nt-r2-play>
                ${s}
              </button>
            </div>
          </div>
        </section>

        <!-- ============================================================
             RENDITION 3: SIGNAL & EQ CONSOLE
             ============================================================ -->
        <section class="nt-panel${u===3?` is-active`:``}" data-nt-panel="3" aria-label="Signal and EQ Console">
          <!-- Live 16-Band Dot-Matrix Canvas Spectrum -->
          <div class="nt-spec-card">
            <div class="nt-spec-head">
              <span class="nt-kicker">GLYPH FFT MATRIX · 16-CH</span>
              <span class="nt-mono nt-kicker" data-nt-spec-meta>118 BPM · 24/48</span>
            </div>
            <canvas class="nt-spec-canvas" data-nt-spec-canvas aria-label="Live dot-matrix audio spectrum visualizer"></canvas>
          </div>

          <div class="nt-r3-controls">
            <!-- 5-Band Tactile EQ Sliders -->
            <div class="nt-card nt-eq-card">
              <div class="nt-spec-head">
                <span class="nt-kicker">5-BAND EQUALIZER</span>
                <button type="button" class="nt-btn nt-btn--outline nt-btn--sm" style="min-height:24px;padding:2px 9px;font-size:0.6rem;" data-nt-eq-flat>
                  FLAT
                </button>
              </div>
              <div class="nt-eq-grid">
                ${h}
              </div>
            </div>

            <!-- Filter Cutoff & Output Route -->
            <div class="nt-r3-side">
              <div class="nt-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="nt-spec-head">
                  <span class="nt-kicker">LOWPASS FILTER</span>
                  <span class="nt-mono" style="font-size:0.75rem;" data-nt-cutoff-val>3.6 kHz</span>
                </div>
                <div class="nt-slider-track" style="--nt-pct: 76%;" data-nt-cutoff-track>
                  <div class="nt-slider-rail"><div class="nt-slider-fill"></div></div>
                  <div class="nt-slider-notches" aria-hidden="true">
                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                  </div>
                  <input
                    type="range"
                    class="nt-range"
                    min="5"
                    max="100"
                    value="76"
                    aria-label="Lowpass filter cutoff"
                    data-nt-cutoff-input
                  />
                </div>
              </div>

              <div class="nt-card" style="display:flex;flex-direction:column;gap:8px;">
                <div class="nt-spec-head">
                  <span class="nt-kicker">OUTPUT ROUTE</span>
                  <span class="nt-led-dot nt-led-dot--signal" style="width:6px;height:6px;"></span>
                </div>
                <div
                  class="nt-seg"
                  role="tablist"
                  aria-label="Audio output route"
                  style="--nt-seg-count: ${Math.max(1,m.length)}; --nt-seg-index: 0;"
                  data-nt-route-seg
                >
                  <span class="nt-seg__thumb" aria-hidden="true"></span>
                  ${g}
                </div>
                <div class="nt-route-detail">
                  <span data-nt-route-label>USB-C DAC · 48kHz</span>
                  <span data-nt-route-rate>LOCKED</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;let v=i.querySelector(`[data-nt-live-dot]`),y=i.querySelector(`[data-nt-header-fmt]`),b=i.querySelector(`[data-nt-synth-btn]`),x=i.querySelector(`[data-nt-synth-state]`),S=i.querySelector(`[data-nt-rend-seg]`),C=Array.from(i.querySelectorAll(`[data-rend-btn]`)),w=new Map([1,2,3].map(e=>[e,i.querySelector(`[data-nt-panel="${e}"]`)])),T=i.querySelector(`[data-nt-glyph-ring]`),E=Array.from(i.querySelectorAll(`[data-ring-idx]`)),D=i.querySelector(`[data-nt-ring-signal]`),O=i.querySelector(`[data-nt-doto-time]`),k=i.querySelector(`[data-nt-center-dot]`),A=i.querySelector(`[data-nt-play-status]`),j=i.querySelector(`[data-nt-title]`),M=i.querySelector(`[data-nt-artist]`),N=i.querySelector(`[data-nt-num]`),P=i.querySelector(`[data-nt-bpm]`),F=i.querySelector(`[data-nt-key]`),I=i.querySelector(`[data-nt-format]`),L=Array.from(i.querySelectorAll(`[data-rail-idx]`)),R=i.querySelector(`[data-nt-seek-input]`),z=i.querySelector(`[data-nt-elapsed]`),ee=i.querySelector(`[data-nt-duration]`),te=i.querySelector(`[data-nt-shuffle]`),ne=i.querySelector(`[data-nt-prev]`),re=i.querySelector(`[data-nt-play]`),B=i.querySelector(`[data-nt-play-icon]`),ie=i.querySelector(`[data-nt-play-lbl]`),ae=i.querySelector(`[data-nt-next]`),V=i.querySelector(`[data-nt-repeat]`),H=i.querySelector(`[data-nt-repeat-badge]`),oe=i.querySelector(`[data-nt-vol-track]`),U=i.querySelector(`[data-nt-vol-input]`),W=i.querySelector(`[data-nt-vol-val]`),se=i.querySelector(`[data-nt-search-input]`),ce=i.querySelector(`[data-nt-search-clear]`),le=i.querySelector(`[data-nt-track-count]`),ue=i.querySelector(`[data-nt-track-list]`),de=i.querySelector(`[data-nt-r2-dot]`),et=i.querySelector(`[data-nt-r2-title]`),G=i.querySelector(`[data-nt-r2-time]`),tt=i.querySelector(`[data-nt-r2-play]`),nt=i.querySelector(`[data-nt-spec-meta]`),rt=i.querySelector(`[data-nt-spec-canvas]`),it=i.querySelector(`[data-nt-eq-flat]`),at=p.map((e,t)=>({fader:i.querySelector(`[data-eq-fader="${t}"]`),fill:i.querySelector(`[data-eq-fill="${t}"]`),thumb:i.querySelector(`[data-eq-thumb="${t}"]`),val:i.querySelector(`[data-eq-val="${t}"]`)})),ot=i.querySelector(`[data-nt-cutoff-track]`),st=i.querySelector(`[data-nt-cutoff-input]`),ct=i.querySelector(`[data-nt-cutoff-val]`),lt=i.querySelector(`[data-nt-route-seg]`),K=Array.from(i.querySelectorAll(`[data-route-id]`)),ut=i.querySelector(`[data-nt-route-label]`),dt=!1,en=!1,q=0,J=t,Y=``,X=null,tn=new Float32Array(16),Z=0,Q=0;function nn(){if(!rt)return;let e=rt.getBoundingClientRect();if(e.width<=0||e.height<=0)return;let t=Math.min(window.devicePixelRatio||1,2),n=Math.round(e.width),r=Math.round(e.height);(n!==Z||r!==Q||rt.width!==Math.round(n*t))&&(Z=n,Q=r,rt.width=Math.round(n*t),rt.height=Math.round(r*t))}function rn(){if(dt)return;if(u!==3){X=null;return}nn();let e=rt.getContext(`2d`);if(e&&Z>0&&Q>0){let t=rt.width/Z;e.save(),e.scale(t,t),e.clearRect(0,0,Z,Q);let n=l.getSpectrumFrame(16),r=i.dataset.mode===`light`,a=r?`rgba(10, 10, 10, 0.11)`:`rgba(255, 255, 255, 0.11)`,o=r?`#0A0A0A`:`#FFFFFF`,s=`#D71921`,c=Z-16,u=Q-16,d=c/16,f=u/9,p=Math.max(1.8,Math.min(d,f)*.31);for(let t=0;t<16;t++){let r=Math.max(0,Math.min(1,n[t]||0));r>=tn[t]?tn[t]=r:tn[t]=Math.max(r,tn[t]-.015);let i=Math.round(r*9),c=Math.min(8,Math.max(0,Math.round(tn[t]*9)-1)),l=8+d*(t+.5);for(let n=0;n<9;n++){let r=8+u-f*(n+.5),d=n<i,m=tn[t]>.14&&n===c,h=n>=7;e.beginPath(),e.arc(l,r,p,0,Math.PI*2),e.fillStyle=m&&(h||tn[t]>.72)?s:d?h&&i===9?s:o:m?o:a,e.fill()}}e.restore()}X=window.requestAnimationFrame(rn)}let an=null;function on(e,t,n){let r=Math.max(0,Math.min(1,e||0)),i=r*(t||0),o=Math.round(r*36);E.forEach((e,t)=>{let n=t<o,r=o>0&&t===o-1;e.classList.toggle(`is-lit`,n),e.classList.toggle(`is-head`,r),e.setAttribute(`r`,r?`4.1`:n?`3.3`:`2.7`)}),D&&D.setAttribute(`opacity`,n?`1`:`0.35`),T&&T.setAttribute(`aria-valuenow`,String(Math.round(r*100)));let s=a(i);O.textContent!==s&&(O.textContent=s),z.textContent!==s&&(z.textContent=s),G.textContent!==s&&(G.textContent=s);let c=Math.round(r*28);L.forEach((e,t)=>{let n=t<c,r=c>0&&t===c-1;e.classList.toggle(`is-lit`,n&&!r),e.classList.toggle(`is-head`,r)}),en||(R.value=String(Math.round(r*1e3)))}function sn(e){let t=Number(e);(t===1||t===2||t===3)&&(u=t,w.forEach((e,t)=>{e&&e.classList.toggle(`is-active`,t===u)}),S&&(S.style.setProperty(`--nt-seg-index`,String(u-1)),C.forEach(e=>{e.setAttribute(`aria-selected`,String(Number(e.getAttribute(`data-rend-btn`))===u))})),dt||(u===3?X===null&&(X=window.requestAnimationFrame(rn)):X!==null&&(window.cancelAnimationFrame(X),X=null)))}typeof ResizeObserver<`u`&&(an=new ResizeObserver(()=>{u===3&&nn()})).observe(rt),C.forEach(e=>{e.addEventListener(`click`,()=>{sn(Number(e.getAttribute(`data-rend-btn`)))})}),b.addEventListener(`click`,()=>l.toggleAudioSynth()),re.addEventListener(`click`,()=>l.togglePlay()),tt.addEventListener(`click`,()=>l.togglePlay()),ne.addEventListener(`click`,()=>l.prev()),ae.addEventListener(`click`,()=>l.next()),te.addEventListener(`click`,()=>l.toggleShuffle()),V.addEventListener(`click`,()=>l.cycleRepeat()),R.addEventListener(`pointerdown`,()=>{en=!0,q=Number(R.value)/1e3}),R.addEventListener(`input`,()=>{en=!0,q=Number(R.value)/1e3,on(q,J.track?J.track.durationSec:0,J.isPlaying)});let cn=()=>{en&&(en=!1,l.seekRatio(Number(R.value)/1e3))};R.addEventListener(`change`,cn),R.addEventListener(`pointerup`,cn);let ln=!1,un=e=>{let t=T.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=Math.atan2(e.clientX-n,-(e.clientY-r)),a=(i<0?i+Math.PI*2:i)/(Math.PI*2);return Math.max(0,Math.min(1,a))};T.addEventListener(`pointerdown`,e=>{ln=!0,en=!0,T.setPointerCapture(e.pointerId),q=un(e),on(q,J.track?J.track.durationSec:0,J.isPlaying)}),T.addEventListener(`pointermove`,e=>{ln&&(q=un(e),on(q,J.track?J.track.durationSec:0,J.isPlaying))});let dn=e=>{ln&&(ln=!1,en=!1,T.hasPointerCapture(e.pointerId)&&T.releasePointerCapture(e.pointerId),l.seekRatio(q))};T.addEventListener(`pointerup`,dn),T.addEventListener(`pointercancel`,dn),T.addEventListener(`keydown`,e=>{e.key===`ArrowRight`||e.key===`ArrowUp`?(e.preventDefault(),l.seekRatio(Math.min(1,(J.progress||0)+.05))):(e.key===`ArrowLeft`||e.key===`ArrowDown`)&&(e.preventDefault(),l.seekRatio(Math.max(0,(J.progress||0)-.05)))}),U.addEventListener(`input`,()=>{l.setVolume(Number(U.value)/100)}),se.addEventListener(`input`,()=>{l.setSearch(se.value)}),ce.addEventListener(`click`,()=>{l.setSearch(``),se.focus()}),ue.addEventListener(`click`,e=>{let t=e.target.closest(`[data-track-real-idx]`);if(!t)return;let n=Number(t.getAttribute(`data-track-real-idx`));!Number.isNaN(n)&&n>=0&&l.selectTrack(n)}),at.forEach(({fader:e},t)=>{if(!e)return;let n=!1,r=n=>{let r=e.querySelector(`.nt-eq-track`).getBoundingClientRect(),i=1-Math.max(0,Math.min(1,(n-r.top)/r.height)),a=Math.round((i*24-12)*2)/2;l.setEqBand(t,a)};e.addEventListener(`pointerdown`,t=>{n=!0,e.setPointerCapture(t.pointerId),r(t.clientY)}),e.addEventListener(`pointermove`,e=>{n&&r(e.clientY)});let i=t=>{n&&(n=!1,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId))};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`dblclick`,()=>l.setEqBand(t,0)),e.addEventListener(`keydown`,e=>{let n=J.eq&&J.eq[t]||0;e.key===`ArrowUp`||e.key===`ArrowRight`?(e.preventDefault(),l.setEqBand(t,n+1)):e.key===`ArrowDown`||e.key===`ArrowLeft`?(e.preventDefault(),l.setEqBand(t,n-1)):(e.key===`0`||e.key===`Home`)&&(e.preventDefault(),l.setEqBand(t,0))})}),it.addEventListener(`click`,()=>{for(let e=0;e<p.length;e++)l.setEqBand(e,0)}),st.addEventListener(`input`,()=>{l.setFilterCutoff(Number(st.value)/100)}),K.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-route-id`);t&&l.setOutputRoute(t)})});let er=l.subscribe(function(e){if(dt)return;J=e;let t=e.track;if(v.className=`nt-led-dot ${e.isPlaying?`nt-led-dot--signal`:`nt-led-dot--dim`}`,t&&(y.textContent=t.format),b.setAttribute(`aria-pressed`,String(!!e.audioEnabled)),x.textContent=e.audioEnabled?`LIVE`:`OFF`,t){j.textContent!==t.title&&(j.textContent=t.title);let e=`${t.artist} · ${t.album}`;M.textContent!==e&&(M.textContent=e),N.textContent!==t.number&&(N.textContent=t.number),P.textContent=`${t.bpm} BPM`,F.textContent=t.key.toUpperCase(),I.textContent=t.format,ee.textContent=a(t.durationSec),et.textContent=t.title,nt.textContent=`${t.bpm} BPM · ${t.format}`}A.textContent=e.isPlaying?`PLAYING`:`PAUSED`,k.className=`nt-led-dot ${e.isPlaying?`nt-led-dot--signal`:`nt-led-dot--dim`}`,de.className=`nt-led-dot ${e.isPlaying?`nt-led-dot--signal`:`nt-led-dot--dim`}`,B.innerHTML=e.isPlaying?s:o,ie.textContent=e.isPlaying?`PAUSE`:`PLAY`,tt.innerHTML=e.isPlaying?s:o,on(en?q:e.progress,t?t.durationSec:0,e.isPlaying),te.setAttribute(`aria-pressed`,String(!!e.shuffle)),V.setAttribute(`aria-pressed`,String(e.repeat!==`off`)),H.textContent=e.repeat===`one`?`1`:``;let n=Math.round((e.volume??.78)*100);oe.style.setProperty(`--nt-pct`,`${n}%`),document.activeElement!==U&&(U.value=String(n)),W.textContent=`${n}%`,document.activeElement!==se&&se.value!==e.searchQuery&&(se.value=e.searchQuery),ce.hidden=!e.searchQuery,le.textContent=`${String(e.filteredTracks.length).padStart(2,`0`)}/${String(e.tracks.length).padStart(2,`0`)}`,function(e){let t=e.track?e.track.id:``,n=`${e.filteredTracks.map(e=>e.id).join(`,`)}|${t}|${e.isPlaying?`1`:`0`}`;if(n!==Y){if(Y=n,e.filteredTracks.length===0){ue.innerHTML=`
        <div class="nt-empty-state">
          <span>No matching tracks for "${c(e.searchQuery)}"</span>
          <button type="button" class="nt-btn nt-btn--outline nt-btn--sm" data-nt-reset-search>Reset Filter</button>
        </div>
      `;let t=ue.querySelector(`[data-nt-reset-search]`);t&&t.addEventListener(`click`,()=>{l.setSearch(``),se.focus()})}else ue.innerHTML=e.filteredTracks.map(n=>{let r=n.id===t,i=e.tracks.findIndex(e=>e.id===n.id),o=r?`<span class="nt-led-dot ${e.isPlaying?`nt-led-dot--signal`:`nt-led-dot--dim`}"></span>`:c(n.number);return`
          <button
            type="button"
            class="nt-track-row${r?` is-active`:``}"
            role="listitem"
            data-track-real-idx="${i}"
          >
            <span class="nt-track-row__idx">${o}</span>
            <span class="nt-track-row__info">
              <span class="nt-track-row__title">${c(n.title)}</span>
              <span class="nt-track-row__sub">${c(n.artist)} · ${c(n.album)}</span>
            </span>
            <span class="nt-track-row__stats">
              <span class="nt-track-row__bpm">${n.bpm} BPM</span>
              <span>${a(n.durationSec)}</span>
            </span>
          </button>
        `}).join(``)}}(e),(e.eq||[]).forEach((e,t)=>{let n=at[t];if(!n||!n.fader)return;n.val.textContent=function(e){let t=Number(e)||0;return`${t>0?`+`:``}${t.toFixed(1)}`}(e),n.fader.setAttribute(`aria-valuenow`,String(e));let r=(1-(e+12)/24)*100;n.thumb.style.top=`${r}%`,e>=0?(n.fill.style.top=`${r}%`,n.fill.style.height=`${50-r}%`):(n.fill.style.top=`50%`,n.fill.style.height=`${r-50}%`)});let r=Math.round((e.filterCutoff??.76)*100);ot.style.setProperty(`--nt-pct`,`${r}%`),document.activeElement!==st&&(st.value=String(r)),ct.textContent=function(e){let t=Math.round(220+e**2*5800);return t>=1e3?`${(t/1e3).toFixed(1)} kHz`:`${t} Hz`}(e.filterCutoff??.76);let i=Math.max(0,m.findIndex(t=>t.id===e.outputRoute));lt.style.setProperty(`--nt-seg-index`,String(i)),K.forEach((e,t)=>{e.setAttribute(`aria-selected`,String(t===i))}),m[i]&&(ut.textContent=m[i].label)});return sn(u),{setRendition(e){sn(e)},setMode(e){(e===`dark`||e===`light`)&&(d=e,i.dataset.mode=e)},setSimulatedState(e){[`rest`,`focus`,`active`,`alert`].includes(e)&&(f=e,i.dataset.sim=e)},destroy(){dt=!0,er(),X!==null&&(window.cancelAnimationFrame(X),X=null),an&&=(an.disconnect(),null),i.innerHTML=``}}}},{...l,mountPrimitives:function(e,{mode:t}={}){if(!e)return null;e.dataset.lang=`teenage-engineering`,t===`dark`||t===`light`?e.dataset.mode=t:e.dataset.mode||(e.dataset.mode=l.defaultMode);let n=64,r=68,i=!0,a=`SYNTH`,o=0;e.innerHTML=`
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
                    aria-valuenow="${n}"
                    style="--knob-color: var(--te-accent); --angle: ${-135+n/100*270}deg;"
                  >
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <div class="te-readout-box te-tex-lcd" data-ref="knob-readout">GAIN ${String(n).padStart(2,`0`)}%</div>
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
                    <span data-ref="meter-pct">${r}%</span>
                  </div>
                  <div class="te-lcd-progress" data-ref="meter-bar" title="Click to set buffer level">
                    <div class="te-lcd-progress-fill" data-ref="meter-fill" style="width: ${r}%;"></div>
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
  `;let s=e.querySelector(`[data-ref="knob"]`),c=e.querySelector(`[data-ref="knob-readout"]`),u=e.querySelector(`[data-ref="switch"]`),d=e.querySelector(`[data-ref="switch-led"]`),f=e.querySelector(`[data-ref="switch-text"]`),p=e.querySelector(`[data-ref="modes"]`),m=e.querySelector(`[data-ref="mode-readout"]`),h=e.querySelector(`[data-ref="btn-status"]`),g=e.querySelector(`[data-ref="alert-msg"]`),_=e.querySelector(`[data-ref="status-led"]`),v=e.querySelector(`[data-ref="meter-bar"]`),y=e.querySelector(`[data-ref="meter-fill"]`),b=e.querySelector(`[data-ref="meter-pct"]`);function x(e){n=Math.max(0,Math.min(100,Math.round(e)));let t=-135+n/100*270;s.style.setProperty(`--angle`,`${t}deg`),s.setAttribute(`aria-valuenow`,String(n)),c.textContent=`GAIN ${String(n).padStart(2,`0`)}%`}function S(e){r=Math.max(0,Math.min(100,Math.round(e))),y.style.width=`${r}%`,b.textContent=`${r}%`}let C=!1,w=!1,T=0,E=n;return s.addEventListener(`pointerdown`,e=>{C=!0,w=!1,T=e.clientY,E=n,s.setPointerCapture(e.pointerId)}),s.addEventListener(`pointermove`,e=>{if(!C)return;let t=T-e.clientY;Math.abs(t)>3&&(w=!0),x(E+t*.8)}),s.addEventListener(`pointerup`,e=>{if(C){C=!1;try{s.releasePointerCapture(e.pointerId)}catch{}w||x(n>=95?10:n+10)}}),s.addEventListener(`keydown`,e=>{e.key===`ArrowUp`||e.key===`ArrowRight`?(e.preventDefault(),x(n+5)):(e.key===`ArrowDown`||e.key===`ArrowLeft`)&&(e.preventDefault(),x(n-5))}),u.addEventListener(`click`,()=>{i=!i,u.classList.toggle(`is-on`,i),u.setAttribute(`aria-checked`,String(i)),d.classList.toggle(`is-on`,i),f.textContent=i?`ON`:`OFF`,g.textContent=i?`SN 01-OP · +48V BUS ENGAGED · 48 KHZ`:`SN 01-OP · +48V BYPASS · LINE LEVEL`}),p.addEventListener(`click`,e=>{let t=e.target.closest(`[data-mode-chip]`);t&&(a=t.dataset.modeChip,p.querySelectorAll(`.te-chip`).forEach(e=>{e.classList.toggle(`is-active`,e===t)}),m.textContent=`MODE: ${a}`,g.textContent=`SN 01-OP · ENGINE ${a} · 48 KHZ`)}),e.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.action;t===`sample`?(o+=1,h.textContent=`CAP #${String(o).padStart(2,`0`)}`,S(Math.min(100,r+12)),_.className=`te-led is-on`,g.textContent=`SN 01-OP · SAMPLE BUFFERED (#${o}) · 48 KHZ`):t===`transmit`?(h.textContent=`TX OK`,_.className=`te-led is-accent`,g.textContent=`SN 01-OP · TX ${a} @ ${n}% · 48 KHZ`):t===`erase`&&(h.textContent=`CLEARED`,S(12),_.className=`te-led is-warn`,g.textContent=`SN 01-OP · REEL BUFFER CLEARED · STANDBY`)})}),v.addEventListener(`click`,e=>{let t=v.getBoundingClientRect();S((e.clientX-t.left)/Math.max(1,t.width)*100)}),{setMode(t){(t===`dark`||t===`light`)&&(e.dataset.mode=t)},destroy(){e.innerHTML=``}}},mountMusicMockup:function(e,t,n={}){if(!e||!t)return null;let r=[1,2,3].includes(Number(n.rendition))?Number(n.rendition):1,i=n.showRenditionTabs!==!1;e.dataset.lang=`teenage-engineering`,n.mode===`dark`||n.mode===`light`?e.dataset.mode=n.mode:e.dataset.mode||(e.dataset.mode=`light`),e.dataset.sim||(e.dataset.sim=`rest`);let o=t.getState();e.innerHTML=`
    <div class="te-stage">
      <section class="te-device" aria-label="OP-AUDIO FIELD Hardware Player">
        <i class="te-screw te-screw--tl" aria-hidden="true"></i>
        <i class="te-screw te-screw--tr" aria-hidden="true"></i>
        <i class="te-screw te-screw--bl" aria-hidden="true"></i>
        <i class="te-screw te-screw--br" aria-hidden="true"></i>

        <header class="te-header">
          <div class="te-wordmark">
            OP-AUDIO <span class="te-wordmark-sub">FIELD</span>
          </div>
          <div class="te-header-right">
            <span class="te-micro">SN 01-OP</span>
            <span class="te-led-label">
              <i class="te-led is-on" data-ref="pwr-led"></i>
              <span>PWR</span>
            </span>
            <span class="te-speaker-vent te-tex-speaker-vent" aria-hidden="true"></span>
          </div>
        </header>

        <div class="te-stack">
          ${i?`
            <nav class="te-modes" aria-label="Device mode" data-ref="rendition-tabs">
              <button type="button" class="te-chip" data-rendition="1">01 DECK<i class="te-chip-dot"></i></button>
              <button type="button" class="te-chip" data-rendition="2">02 REEL<i class="te-chip-dot"></i></button>
              <button type="button" class="te-chip" data-rendition="3">03 MIX<i class="te-chip-dot"></i></button>
            </nav>
          `:``}

          <!-- ============================================================
               RENDITION 1: NOW PLAYING — FIELD DECK
               ============================================================ -->
          <div class="te-stack" data-panel="1">
            <div class="te-screen te-screen--lcd te-tex-lcd">
              <div class="te-lcd-top">
                <span data-ref="lcd-tape">TAPE 01/06</span>
                <span data-ref="lcd-spec">118 BPM · A MIN</span>
                <span data-ref="lcd-run">▶ RUN</span>
              </div>
              <canvas class="te-lcd-canvas" data-ref="lcd-canvas" aria-label="Live tape waveform display"></canvas>
              <div class="te-lcd-meta">
                <div class="te-lcd-track">
                  <div class="te-lcd-title" data-ref="lcd-title"></div>
                  <div class="te-lcd-artist" data-ref="lcd-artist"></div>
                </div>
                <div class="te-lcd-timer" data-ref="lcd-timer">00:00 / 00:00</div>
              </div>
              <div class="te-lcd-progress" data-ref="lcd-scrub" role="slider" tabindex="0" aria-label="Track progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="te-lcd-progress-fill" data-ref="lcd-progress-fill"></div>
              </div>
            </div>

            <!-- 4 Color-Coded Interactive Encoders -->
            <div class="te-encoders" aria-label="Color-coded rotary encoders">
              <div class="te-encoder-cell">
                <span class="te-encoder-name"><i class="te-dot te-dot--blue"></i> TRK</span>
                <div class="te-knob-seat">
                  <div class="te-knob" data-encoder="track" role="slider" tabindex="0" aria-label="Track selector encoder" aria-valuemin="1" aria-valuemax="6" aria-valuenow="1" style="--knob-color: var(--te-dot-blue);">
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <span class="te-encoder-val" data-enc-val="track">T01</span>
              </div>

              <div class="te-encoder-cell">
                <span class="te-encoder-name"><i class="te-dot te-dot--amber"></i> LPF</span>
                <div class="te-knob-seat">
                  <div class="te-knob" data-encoder="cutoff" role="slider" tabindex="0" aria-label="Filter cutoff encoder" aria-valuemin="5" aria-valuemax="100" aria-valuenow="76" style="--knob-color: var(--te-dot-amber);">
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <span class="te-encoder-val" data-enc-val="cutoff">3.57K</span>
              </div>

              <div class="te-encoder-cell">
                <span class="te-encoder-name"><i class="te-dot te-dot--gray"></i> VOL</span>
                <div class="te-knob-seat">
                  <div class="te-knob" data-encoder="volume" role="slider" tabindex="0" aria-label="Master volume encoder" aria-valuemin="0" aria-valuemax="100" aria-valuenow="78" style="--knob-color: var(--te-dot-gray);">
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <span class="te-encoder-val" data-enc-val="volume">78%</span>
              </div>

              <div class="te-encoder-cell">
                <span class="te-encoder-name"><i class="te-dot te-dot--orange"></i> SEEK</span>
                <div class="te-knob-seat">
                  <div class="te-knob" data-encoder="seek" role="slider" tabindex="0" aria-label="Tape position encoder" aria-valuemin="0" aria-valuemax="100" aria-valuenow="25" style="--knob-color: var(--te-accent);">
                    <span class="te-knob-dial"></span>
                  </div>
                </div>
                <span class="te-encoder-val" data-enc-val="seek">25%</span>
              </div>
            </div>

            <!-- Tactile Square Mechanical Transport Keys -->
            <div class="te-transport" aria-label="Transport controls">
              <button type="button" class="te-key" data-act="shuffle" aria-label="Toggle shuffle">
                <i class="te-key-dot"></i>
                <span class="te-key-glyph">⇄</span>
                <span class="te-key-cap">SHF</span>
              </button>
              <button type="button" class="te-key" data-act="prev" aria-label="Previous track">
                <span class="te-key-glyph">⏮</span>
                <span class="te-key-cap">PREV</span>
              </button>
              <button type="button" class="te-key te-key--primary" data-act="play" aria-label="Play or pause">
                <span class="te-key-glyph" data-ref="play-glyph">❚❚</span>
                <span class="te-key-cap" data-ref="play-cap">STOP</span>
              </button>
              <button type="button" class="te-key" data-act="next" aria-label="Next track">
                <span class="te-key-glyph">⏭</span>
                <span class="te-key-cap">NEXT</span>
              </button>
              <button type="button" class="te-key" data-act="repeat" aria-label="Cycle repeat mode">
                <i class="te-key-dot"></i>
                <span class="te-key-glyph">↻</span>
                <span class="te-key-cap" data-ref="rpt-cap">ALL</span>
              </button>
              <button type="button" class="te-key" data-act="synth" aria-label="Toggle Web Audio synth">
                <i class="te-key-dot"></i>
                <span class="te-key-glyph">∿</span>
                <span class="te-key-cap" data-ref="synth-cap">MUTE</span>
              </button>
            </div>
          </div>

          <!-- ============================================================
               RENDITION 2: LIBRARY & QUEUE — TAPE REEL INDEX
               ============================================================ -->
          <div class="te-stack te-hidden" data-panel="2">
            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--amber"></i> TAPE REEL INDEX</span>
                <span class="te-micro" data-ref="reel-count">06 / 06 REELS</span>
              </div>
              <div class="te-field-wrap">
                <input
                  type="search"
                  class="te-field"
                  data-ref="search-input"
                  placeholder="FILTER REEL..."
                  aria-label="Filter tape reel tracks"
                  autocomplete="off"
                />
                <button type="button" class="te-btn te-hidden" data-ref="search-clear" style="min-height: 36px; padding: 0 10px; font-size: 10px;">CLR</button>
              </div>
            </div>

            <div class="te-reel-list" data-ref="reel-list" role="list" aria-label="Tape reel tracks"></div>
          </div>

          <!-- ============================================================
               RENDITION 3: SIGNAL & EQ CONSOLE — MIXER MODULE
               ============================================================ -->
          <div class="te-stack te-hidden" data-panel="3">
            <div class="te-screen te-screen--crt te-tex-crt">
              <div class="te-crt-head">
                <span>FFT-16 PHOSPHOR</span>
                <span data-ref="crt-lpf">LPF 3.57KHZ</span>
                <span data-ref="crt-out">USB-DAC</span>
              </div>
              <canvas class="te-crt-canvas" data-ref="crt-canvas" aria-label="Realtime 16-band CRT spectrum analyzer"></canvas>
            </div>

            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--green"></i> 5-BAND PARAMETRIC EQ</span>
                <span class="te-micro">±12.0 DB</span>
              </div>
              <div class="te-fader-bank" data-ref="fader-bank">
                ${o.eqBands.map((e,t)=>`
                  <div class="te-fader-ch" data-band-idx="${t}">
                    <span class="te-fader-db" data-fader-db="${t}">+0.0</span>
                    <div
                      class="te-fader-track"
                      data-fader-track="${t}"
                      role="slider"
                      tabindex="0"
                      aria-label="${f(e.label)} EQ fader"
                      aria-valuemin="-12"
                      aria-valuemax="12"
                      aria-valuenow="${o.eq[t]??0}"
                    >
                      <div class="te-fader-slot"></div>
                      <div class="te-fader-thumb" data-fader-thumb="${t}"></div>
                    </div>
                    <span class="te-fader-lbl">${f(e.short)}</span>
                  </div>
                `).join(``)}
              </div>
            </div>

            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--amber"></i> LPF CUTOFF</span>
                <span class="te-micro" data-ref="mix-cutoff-readout">3.57 KHZ</span>
              </div>
              <div class="te-filter-row">
                <span class="te-micro">220HZ</span>
                <input
                  type="range"
                  class="te-range"
                  data-ref="mix-cutoff-slider"
                  min="0.05"
                  max="1"
                  step="0.01"
                  value="${o.filterCutoff}"
                  aria-label="Low-pass filter cutoff frequency"
                />
                <span class="te-micro">6.0K</span>
              </div>
            </div>

            <div class="te-module">
              <div class="te-label-row">
                <span class="te-label"><i class="te-dot te-dot--teal"></i> OUTPUT BUS</span>
                <span class="te-micro" data-ref="out-detail">USB-C DAC · 48KHZ</span>
              </div>
              <div class="te-modes" data-ref="output-chips">
                ${o.outputRoutes.map(e=>`
                  <button type="button" class="te-chip" data-route="${f(e.id)}">
                    ${f(e.short)}<i class="te-chip-dot"></i>
                  </button>
                `).join(``)}
              </div>
            </div>
          </div>
        </div>

        <footer class="te-status">
          <span data-ref="status-left">CH 01 · 48.0 KHZ · 24-BIT</span>
          <span data-ref="status-right">OP-AUDIO · SYNC OK</span>
        </footer>
      </section>
    </div>
  `;let s={1:e.querySelector(`[data-panel="1"]`),2:e.querySelector(`[data-panel="2"]`),3:e.querySelector(`[data-panel="3"]`)},c=Array.from(e.querySelectorAll(`[data-rendition]`)),l=e.querySelector(`[data-ref="lcd-tape"]`),p=e.querySelector(`[data-ref="lcd-spec"]`),m=e.querySelector(`[data-ref="lcd-run"]`),h=e.querySelector(`[data-ref="lcd-canvas"]`),g=e.querySelector(`[data-ref="lcd-title"]`),_=e.querySelector(`[data-ref="lcd-artist"]`),v=e.querySelector(`[data-ref="lcd-timer"]`),y=e.querySelector(`[data-ref="lcd-scrub"]`),b=e.querySelector(`[data-ref="lcd-progress-fill"]`),x={track:e.querySelector(`[data-encoder="track"]`),cutoff:e.querySelector(`[data-encoder="cutoff"]`),volume:e.querySelector(`[data-encoder="volume"]`),seek:e.querySelector(`[data-encoder="seek"]`)},S={track:e.querySelector(`[data-enc-val="track"]`),cutoff:e.querySelector(`[data-enc-val="cutoff"]`),volume:e.querySelector(`[data-enc-val="volume"]`),seek:e.querySelector(`[data-enc-val="seek"]`)},C=e.querySelector(`[data-ref="play-glyph"]`),w=e.querySelector(`[data-ref="play-cap"]`),T=e.querySelector(`[data-act="shuffle"]`),E=e.querySelector(`[data-act="repeat"]`),D=e.querySelector(`[data-ref="rpt-cap"]`),O=e.querySelector(`[data-act="synth"]`),k=e.querySelector(`[data-ref="synth-cap"]`),A=e.querySelector(`[data-ref="reel-count"]`),j=e.querySelector(`[data-ref="search-input"]`),M=e.querySelector(`[data-ref="search-clear"]`),N=e.querySelector(`[data-ref="reel-list"]`),P=e.querySelector(`[data-ref="crt-canvas"]`),F=e.querySelector(`[data-ref="crt-lpf"]`),I=e.querySelector(`[data-ref="crt-out"]`),L=Array.from(e.querySelectorAll(`[data-fader-track]`)),R=Array.from(e.querySelectorAll(`[data-fader-thumb]`)),z=Array.from(e.querySelectorAll(`[data-fader-db]`)),ee=e.querySelector(`[data-ref="mix-cutoff-slider"]`),te=e.querySelector(`[data-ref="mix-cutoff-readout"]`),ne=e.querySelector(`[data-ref="out-detail"]`),re=Array.from(e.querySelectorAll(`[data-route]`)),B=e.querySelector(`[data-ref="status-left"]`),ie=e.querySelector(`[data-ref="status-right"]`),ae=``,V=o,H=null,oe=!1,U=new Float32Array(16).fill(.1);function W(){for(let e of[1,2,3])s[e].classList.toggle(`te-hidden`,e!==r);c.forEach(e=>{e.classList.toggle(`is-active`,Number(e.dataset.rendition)===r)}),se(V),oe||(r===1||r===3?H===null&&(H=window.requestAnimationFrame(le)):H!==null&&(window.cancelAnimationFrame(H),H=null))}function se(t){let n=String((t.currentIndex??0)+1).padStart(2,`0`);(e.dataset.sim||`rest`)===`alert`?(B.textContent=`CH ${n} · CLIP WARN · OVERLOAD`,ie.textContent=`SYNC ERR · CHECK BUS`):r===1?(B.textContent=`CH ${n} · 48.0 KHZ · 24-BIT`,ie.textContent=t.isPlaying?`TAPE RUN · SYNC OK`:`TAPE HOLD · STANDBY`):r===2?(B.textContent=`QUEUE: ${t.shuffle?`SHUFFLE`:`LINEAR`} · RPT ${t.repeat.toUpperCase()}`,ie.textContent=`ACTIVE REEL ${n}`):(B.textContent=`DSP: 32-BIT FLOAT · THD 0.002%`,ie.textContent=`LPF ${d(u(t.filterCutoff))}`)}function ce(e){let t=e.getBoundingClientRect();if(t.width<2||t.height<2)return null;let n=Math.min(window.devicePixelRatio||1,2),r=Math.round(t.width*n),i=Math.round(t.height*n);return(e.width!==r||e.height!==i)&&(e.width=r,e.height=i),{width:t.width,height:t.height,dpr:n}}function le(){if(!oe){if(r===1)(function(){if(!h||r!==1)return;let n=ce(h);if(!n)return;let i=h.getContext(`2d`),{width:a,height:o,dpr:s}=n;i.save(),i.scale(s,s),i.clearRect(0,0,a,o);let c=e.dataset.mode===`dark`,l=c?`#9DBE7E`:`#36402B`,u=c?`rgba(157, 190, 126, 0.25)`:`rgba(54, 64, 43, 0.22)`,d=o*.5;i.strokeStyle=u,i.lineWidth=1,i.beginPath(),i.moveTo(0,d),i.lineTo(a,d),i.stroke();for(let e=16;e<a;e+=24)i.beginPath(),i.moveTo(e,d-3),i.lineTo(e,d+3),i.stroke();let f=t.getSpectrumFrame(28),p=Math.max(2,Math.min(a-2,V.progress*a)),m=a/28,g=Math.max(2,m-3);for(let e=0;e<28;e++){let t=e*m+1.5,n=Math.max(.08,f[e])*(o*.42);i.fillStyle=t<=p?l:u,i.fillRect(t,d-n,g,n*2)}i.fillStyle=e.dataset.sim===`alert`?`#FF5A00`:l,i.fillRect(p-1,2,2,o-4);let _=V.isPlaying?performance.now()/420:0,v=a-13;i.strokeStyle=l,i.lineWidth=1.25,i.beginPath(),i.arc(v,13,8,0,Math.PI*2),i.stroke();for(let e=0;e<3;e++){let t=_+e*Math.PI*2/3;i.beginPath(),i.moveTo(v,13),i.lineTo(v+Math.cos(t)*6.5,13+Math.sin(t)*6.5),i.stroke()}i.restore()})();else if(r===3)(function(){if(!P||r!==3)return;let n=ce(P);if(!n)return;let i=P.getContext(`2d`),{width:a,height:o,dpr:s}=n;i.save(),i.scale(s,s),i.clearRect(0,0,a,o);let c=e.dataset.sim===`alert`,l=c?`#FFB000`:`#5BF870`,u=c?`rgba(255, 176, 0, 0.50)`:`rgba(91, 248, 112, 0.48)`,d=`#FFB000`;i.strokeStyle=c?`rgba(255, 176, 0, 0.14)`:`rgba(91, 248, 112, 0.12)`,i.lineWidth=1;for(let e=1;e<=3;e++){let t=Math.round(o/4*e)+.5;i.beginPath(),i.moveTo(0,t),i.lineTo(a,t),i.stroke()}let f=Math.max(12,Math.min(a-6,V.filterCutoff*a));i.strokeStyle=`rgba(255, 176, 0, 0.45)`,i.setLineDash([3,3]),i.beginPath(),i.moveTo(f,4),i.lineTo(f,o-4),i.stroke(),i.setLineDash([]);let p=t.getSpectrumFrame(16),m=(a-12)/16,h=Math.max(3,m-4),g=o-10,_=Math.max(2,(g-22)/12);for(let e=0;e<16;e++){let t=p[e];t>U[e]?U[e]=t:U[e]=Math.max(.05,U[e]-.012);let n=Math.round(t*12),r=6+e*m+(m-h)/2;for(let e=0;e<12;e++){let t=o-5-(e+1)*_-e*2;if(e<n){let n=e>=10;i.fillStyle=n?d:l,i.shadowColor=n?`rgba(255, 176, 0, 0.55)`:u,i.shadowBlur=6,i.fillRect(r,t,h,_)}else i.shadowBlur=0,i.fillStyle=c?`rgba(255, 176, 0, 0.07)`:`rgba(91, 248, 112, 0.07)`,i.fillRect(r,t,h,_)}let a=o-5-Math.min(g,U[e]*g);i.shadowColor=`rgba(255, 176, 0, 0.6)`,i.shadowBlur=5,i.fillStyle=d,i.fillRect(r,Math.max(3,a-2),h,2)}i.restore()})();else{H=null;return}H=window.requestAnimationFrame(le)}}function ue(e){e.addEventListener(`click`,n=>{let r=e.getBoundingClientRect(),i=(n.clientX-r.left)/Math.max(1,r.width);t.seekRatio(i)})}function de(e,{getNorm:t,applyNorm:n,stepDelta:r}){let i=!1,a=!1,o=0,s=0;e.addEventListener(`pointerdown`,n=>{i=!0,a=!1,o=n.clientY,s=t(),e.setPointerCapture(n.pointerId)}),e.addEventListener(`pointermove`,e=>{if(!i)return;let t=o-e.clientY;Math.abs(t)>3&&(a=!0),a&&n(Math.max(0,Math.min(1,s+t/110)))}),e.addEventListener(`pointerup`,t=>{if(i){i=!1;try{e.releasePointerCapture(t.pointerId)}catch{}a||r(1)}}),e.addEventListener(`keydown`,e=>{e.key===`ArrowUp`||e.key===`ArrowRight`?(e.preventDefault(),r(1)):(e.key===`ArrowDown`||e.key===`ArrowLeft`)&&(e.preventDefault(),r(-1))})}c.forEach(e=>{e.addEventListener(`click`,()=>{r=Number(e.dataset.rendition),W()})}),ue(h),ue(y),y.addEventListener(`keydown`,e=>{e.key===`ArrowRight`?(e.preventDefault(),t.seekRatio(V.progress+.05)):e.key===`ArrowLeft`&&(e.preventDefault(),t.seekRatio(V.progress-.05))}),de(x.track,{getNorm:()=>V.currentIndex/Math.max(1,V.tracks.length-1),applyNorm:e=>{let n=Math.round(e*(V.tracks.length-1));n!==V.currentIndex&&t.selectTrack(n)},stepDelta:e=>{e>0?t.next():t.prev()}}),de(x.cutoff,{getNorm:()=>(V.filterCutoff-.05)/.95,applyNorm:e=>t.setFilterCutoff(.05+e*.95),stepDelta:e=>{let n=V.filterCutoff+e*.1;t.setFilterCutoff(n>1?.15:n<.05?1:n)}}),de(x.volume,{getNorm:()=>V.volume,applyNorm:e=>t.setVolume(e),stepDelta:e=>{let n=V.volume+e*.1;t.setVolume(n>1?.2:n<0?1:n)}}),de(x.seek,{getNorm:()=>V.progress,applyNorm:e=>t.seekRatio(e),stepDelta:e=>t.seekRatio(Math.max(0,Math.min(1,V.progress+e*.08)))}),e.querySelector(`[data-act="shuffle"]`).addEventListener(`click`,()=>t.toggleShuffle()),e.querySelector(`[data-act="prev"]`).addEventListener(`click`,()=>t.prev()),e.querySelector(`[data-act="play"]`).addEventListener(`click`,()=>t.togglePlay()),e.querySelector(`[data-act="next"]`).addEventListener(`click`,()=>t.next()),e.querySelector(`[data-act="repeat"]`).addEventListener(`click`,()=>t.cycleRepeat()),e.querySelector(`[data-act="synth"]`).addEventListener(`click`,()=>t.toggleAudioSynth()),j.addEventListener(`input`,e=>{t.setSearch(e.target.value)}),M.addEventListener(`click`,()=>{j.value=``,t.setSearch(``),j.focus()}),N.addEventListener(`click`,e=>{let n=e.target.closest(`.te-tape-slot`);n&&t.selectTrack(Number(n.dataset.trackIdx))}),L.forEach((e,n)=>{let r=!1;function i(r){let i=e.getBoundingClientRect(),a=1-(r-(i.top+8))/Math.max(1,i.height-16),o=-12+Math.max(0,Math.min(1,a))*24;t.setEqBand(n,o)}e.addEventListener(`pointerdown`,t=>{r=!0,e.setPointerCapture(t.pointerId),i(t.clientY)}),e.addEventListener(`pointermove`,e=>{r&&i(e.clientY)}),e.addEventListener(`pointerup`,t=>{if(r){r=!1;try{e.releasePointerCapture(t.pointerId)}catch{}}}),e.addEventListener(`keydown`,e=>{let r=V.eq[n]||0;e.key===`ArrowUp`||e.key===`ArrowRight`?(e.preventDefault(),t.setEqBand(n,r+1)):(e.key===`ArrowDown`||e.key===`ArrowLeft`)&&(e.preventDefault(),t.setEqBand(n,r-1))})}),ee.addEventListener(`input`,e=>{t.setFilterCutoff(Number(e.target.value))}),re.forEach(e=>{e.addEventListener(`click`,()=>{t.setOutputRoute(e.dataset.route)})});let et=t.subscribe(function(e){V=e;let t=e.track;if(!t)return;let n=e.tracks.length,r=Math.round(e.progress*100),i=u(e.filterCutoff),o=d(i);l.textContent=`TAPE ${t.number}/${String(n).padStart(2,`0`)}`,p.textContent=`${t.bpm} BPM · ${t.key.toUpperCase()}`,m.textContent=e.isPlaying?`▶ RUN`:`❚❚ HOLD`,g.textContent=t.title,_.textContent=`${t.artist} · ${t.format}`,v.textContent=`${a(e.elapsedSec)} / ${a(t.durationSec)}`,b.style.width=`${(e.progress*100).toFixed(2)}%`,y.setAttribute(`aria-valuenow`,String(r));let s=-125+e.currentIndex/Math.max(1,n-1)*250;x.track.style.setProperty(`--angle`,`${s.toFixed(1)}deg`),x.track.setAttribute(`aria-valuenow`,String(e.currentIndex+1)),S.track.textContent=`T${t.number}`;let c=-135+(e.filterCutoff-.05)/.95*270;x.cutoff.style.setProperty(`--angle`,`${c.toFixed(1)}deg`),x.cutoff.setAttribute(`aria-valuenow`,String(Math.round(e.filterCutoff*100))),S.cutoff.textContent=o;let h=-135+e.volume*270;x.volume.style.setProperty(`--angle`,`${h.toFixed(1)}deg`),x.volume.setAttribute(`aria-valuenow`,String(Math.round(e.volume*100))),S.volume.textContent=`${Math.round(e.volume*100)}%`;let P=-135+e.progress*270;x.seek.style.setProperty(`--angle`,`${P.toFixed(1)}deg`),x.seek.setAttribute(`aria-valuenow`,String(r)),S.seek.textContent=`${r}%`,C.textContent=e.isPlaying?`❚❚`:`▶`,w.textContent=e.isPlaying?`HOLD`:`PLAY`,T.classList.toggle(`is-lit`,e.shuffle),E.classList.toggle(`is-lit`,e.repeat!==`off`),D.textContent=e.repeat.toUpperCase(),O.classList.toggle(`is-lit-green`,e.audioEnabled),k.textContent=e.audioEnabled?`TONE`:`MUTE`,A.textContent=`${String(e.filteredTracks.length).padStart(2,`0`)} / ${String(n).padStart(2,`0`)} REELS`,document.activeElement!==j&&j.value!==e.searchQuery&&(j.value=e.searchQuery),M.classList.toggle(`te-hidden`,!e.searchQuery),function(e){let t=e.filteredTracks.map(e=>e.id).join(`|`);t!==ae&&(ae=t,e.filteredTracks.length===0?N.innerHTML=`
          <div class="te-alert-bar">
            <span class="te-led-label"><i class="te-led is-warn"></i> NO MATCHING REELS</span>
            <span class="te-micro">00 FOUND</span>
          </div>
        `:N.innerHTML=e.filteredTracks.map(t=>`
              <button type="button" class="te-tape-slot" data-track-idx="${e.tracks.findIndex(e=>e.id===t.id)}" role="listitem">
                <i class="te-led" data-slot-led></i>
                <span class="te-tape-idx">${f(t.number)}</span>
                <span class="te-tape-main">
                  <div class="te-tape-title">${f(t.title)}</div>
                  <div class="te-tape-sub">${f(t.artist)} · ${f(t.album)}</div>
                </span>
                <span class="te-tape-stamps">
                  <span class="te-stamp">${t.bpm} BPM · ${f(t.format)}</span>
                  <span class="te-tape-dur">${a(t.durationSec)}</span>
                </span>
              </button>
            `).join(``)),N.querySelectorAll(`.te-tape-slot`).forEach(t=>{let n=Number(t.dataset.trackIdx)===e.currentIndex;t.classList.toggle(`is-active`,n);let r=t.querySelector(`[data-slot-led]`);r&&r.classList.toggle(`is-accent`,n)})}(e);let B=e.outputRoutes.find(t=>t.id===e.outputRoute)||e.outputRoutes[0];F.textContent=`LPF ${o}`,I.textContent=B?B.short:`USB-DAC`,te.textContent=`${i>=1e3?(i/1e3).toFixed(2)+` KHZ`:i+` HZ`}`,document.activeElement!==ee&&(ee.value=String(e.filterCutoff)),ne.textContent=B?B.label.toUpperCase():``,e.eq.forEach((e,t)=>{let n=10+(e+12)/24*80;R[t]&&R[t].style.setProperty(`--fader-pct`,`${n.toFixed(1)}%`),z[t]&&(z[t].textContent=`${e>=0?`+`:``}${e.toFixed(1)}`),L[t]&&L[t].setAttribute(`aria-valuenow`,String(e))}),re.forEach(t=>{t.classList.toggle(`is-active`,t.dataset.route===e.outputRoute)}),se(e)});return W(),{setRendition(e){let t=Number(e);(t===1||t===2||t===3)&&(r=t,W())},setMode(t){(t===`dark`||t===`light`)&&(e.dataset.mode=t)},setSimulatedState(t){[`rest`,`focus`,`active`,`alert`].includes(t)&&(e.dataset.sim=t,se(V))},destroy(){oe=!0,H!==null&&(window.cancelAnimationFrame(H),H=null),typeof et==`function`&&et(),e.innerHTML=``}}}},{...p,mountPrimitives:function(e,{mode:t}={}){if(!e)return{destroy(){}};e.dataset.lang=`bauhaus`,t===`light`||t===`dark`?e.dataset.mode=t:e.dataset.mode||(e.dataset.mode=p.defaultMode),e.innerHTML=``;let n=document.createElement(`div`);n.className=`bh-primitives bh-tex-paper`;let r=document.createElement(`div`);r.className=`bh-prim-header`,r.innerHTML=`
    <h3 class="bh-prim-title">WERKSTATT PRIMITIVES · 8PX GRID</h3>
    <span class="bh-eyebrow">RADIUS-0 · KANDINSKY TRIAD</span>
  `,n.appendChild(r);let i=document.createElement(`div`);i.className=`bh-prim-grid`;let a=document.createElement(`section`);a.className=`bh-prim-cell`;let o=document.createElement(`p`);o.className=`bh-eyebrow`,o.textContent=`01 · ACTIONS (HARD-OFFSET REGISTER)`;let s=document.createElement(`div`);s.className=`bh-row`;let c=0,l=document.createElement(`span`);l.className=`bh-eyebrow`,l.textContent=`REGISTER: IDLE · 00 IMPULSES`;let u=document.createElement(`button`);u.type=`button`,u.className=`bh-btn bh-btn-primary`,u.appendChild(m(`square`,9)),u.appendChild(document.createTextNode(`Execute`)),u.addEventListener(`click`,()=>{c+=1,l.textContent=`REGISTER: PRIMARY · ${String(c).padStart(2,`0`)} IMPULSES`});let d=document.createElement(`button`);d.type=`button`,d.className=`bh-btn bh-btn-secondary`,d.textContent=`Archive`,d.addEventListener(`click`,()=>{c+=1,l.textContent=`REGISTER: ARCHIVE · ${String(c).padStart(2,`0`)} IMPULSES`});let f=document.createElement(`button`);f.type=`button`,f.className=`bh-btn bh-btn-danger bh-btn-sm`,f.appendChild(m(`square`,8)),f.appendChild(document.createTextNode(`Purge`)),f.addEventListener(`click`,()=>{c=0,l.textContent=`REGISTER: PURGED · 00 IMPULSES`}),s.append(u,d,f),a.append(o,s,l);let h=document.createElement(`section`);h.className=`bh-prim-cell`;let g=document.createElement(`p`);g.className=`bh-eyebrow`,g.textContent=`02 · GEOMETRIC SWITCH & TRIAD BADGES`;let _=document.createElement(`button`);_.type=`button`,_.className=`bh-switch`,_.setAttribute(`role`,`switch`),_.setAttribute(`aria-checked`,`true`),_.innerHTML=`
    <span class="bh-switch-track"><span class="bh-switch-knob"></span></span>
    <span class="bh-switch-label">GRID SNAP · BLUE CIRCLE ON</span>
  `;let v=_.querySelector(`.bh-switch-label`);_.addEventListener(`click`,()=>{let e=_.getAttribute(`aria-checked`)!==`true`;_.setAttribute(`aria-checked`,String(e)),v.textContent=e?`GRID SNAP · BLUE CIRCLE ON`:`GRID SNAP · INK SQUARE OFF`});let y=document.createElement(`div`);y.className=`bh-row`;for(let e of[{cls:`bh-badge bh-badge-red`,kind:`square`,text:`Danger`},{cls:`bh-badge bh-badge-yellow`,kind:`triangle`,text:`Caution`},{cls:`bh-badge bh-badge-blue`,kind:`circle`,text:`Signal`}]){let t=document.createElement(`span`);t.className=e.cls,t.appendChild(m(e.kind,9)),t.appendChild(document.createTextNode(e.text)),y.appendChild(t)}h.append(g,_,y);let b=document.createElement(`section`);b.className=`bh-prim-cell`;let x=document.createElement(`p`);x.className=`bh-eyebrow`,x.textContent=`03 · SQUARE-BORDERED FIELD`;let S=document.createElement(`div`);S.className=`bh-field`;let C=document.createElement(`label`);C.className=`bh-field-label`;let w=`bh-prim-in-${Math.random().toString(36).slice(2,7)}`;C.setAttribute(`for`,w);let T=document.createElement(`span`);T.textContent=`Catalogue Code`;let E=document.createElement(`span`);E.className=`bh-eyebrow`,E.textContent=`10 CHARS`,C.append(T,E);let D=document.createElement(`input`);D.id=w,D.type=`text`,D.className=`bh-input`,D.value=`DESSAU-026`,D.placeholder=`ENTER CODE...`,D.addEventListener(`input`,()=>{E.textContent=`${String(D.value.length).padStart(2,`0`)} CHARS`}),S.append(C,D),b.append(x,S);let O=document.createElement(`section`);O.className=`bh-prim-cell`;let k=document.createElement(`p`);k.className=`bh-eyebrow`,k.textContent=`04 · SEGMENTED METER & FADER`;let A=document.createElement(`div`);A.className=`bh-meter`;let j=document.createElement(`div`);j.className=`bh-meter-head`;let M=document.createElement(`span`);M.className=`bh-meter-label`,M.appendChild(m(`circle`,9)),M.appendChild(document.createTextNode(`Output Level`));let N=document.createElement(`span`);N.className=`bh-meter-value`,N.textContent=`72%`,j.append(M,N);let P=document.createElement(`div`);P.className=`bh-meter-track`;let F=document.createElement(`div`);F.className=`bh-meter-fill`,F.style.width=`72%`,P.appendChild(F);let I=document.createElement(`input`);I.type=`range`,I.min=`0`,I.max=`100`,I.value=`72`,I.className=`bh-range`,I.setAttribute(`aria-label`,`Output level percentage`),I.addEventListener(`input`,()=>{let e=Number(I.value);F.style.width=`${e}%`,N.textContent=`${e}%`,F.style.background=e>=85?`var(--bh-red)`:e>=60?`var(--bh-blue)`:`var(--bh-yellow)`}),A.append(j,P,I),O.append(k,A);let L=document.createElement(`section`);L.className=`bh-prim-cell bh-prim-cell--wide`;let R=document.createElement(`p`);R.className=`bh-eyebrow`,R.textContent=`05 · ARCHITECTURAL TABS (0.08EM TRACKED · 4PX RED BAR)`;let z=[{id:`weimar`,label:`Weimar 1919`,copy:`Unification of fine craft and industrial production under Walter Gropius’s manifesto.`},{id:`dessau`,label:`Dessau 1926`,copy:`Glass curtain walls, Kandinsky’s colour-form correspondence, and Herbert Bayer’s universal geometric typography.`},{id:`zurich`,label:`Zurich 1958`,copy:`Josef Müller-Brockmann codifies asymmetric mathematical grids and flush-left objective typography.`}],ee=document.createElement(`div`);ee.className=`bh-tabs-list`,ee.setAttribute(`role`,`tablist`);let te=document.createElement(`p`);te.className=`bh-tab-panel`,te.textContent=z[1].copy;let ne=z.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`bh-tab`,n.setAttribute(`role`,`tab`),n.setAttribute(`aria-selected`,t===1?`true`:`false`),n.textContent=e.label,n.addEventListener(`click`,()=>{ne.forEach((e,n)=>e.setAttribute(`aria-selected`,n===t?`true`:`false`)),te.textContent=e.copy}),ee.appendChild(n),n});L.append(R,ee,te);let re=document.createElement(`div`);re.className=`bh-alert bh-prim-cell--wide`,re.setAttribute(`role`,`status`);let B=document.createElement(`span`);B.className=`bh-alert-stripe`,B.setAttribute(`aria-hidden`,`true`);let ie=document.createElement(`div`);ie.className=`bh-alert-body`;let ae=document.createElement(`div`);ae.className=`bh-alert-title`,ae.appendChild(m(`triangle`,10));let V=document.createElement(`span`);V.textContent=`TRIAD NOTICE · CALIBRATION READY`,ae.appendChild(V);let H=document.createElement(`p`);H.className=`bh-alert-copy`,H.textContent=`Primary pigment registers aligned on 8px baseline. Zero rounded corners detected.`,ie.append(ae,H);let oe=!1,U=document.createElement(`button`);return U.type=`button`,U.className=`bh-btn bh-btn-secondary bh-btn-sm`,U.textContent=`Verify`,U.addEventListener(`click`,()=>{oe=!oe,V.textContent=oe?`TRIAD VERIFIED · DESSAU ARCHIVE LOCKED`:`TRIAD NOTICE · CALIBRATION READY`,U.textContent=oe?`Reset`:`Verify`}),re.append(B,ie,U),i.append(a,h,b,O,L,re),n.appendChild(i),e.appendChild(n),{destroy(){e.innerHTML=``}}},mountMusicMockup:function(e,t,n={}){if(!e||!t)return{setRendition(){},setMode(){},setSimulatedState(){},destroy(){}};let r=`bh-${Math.random().toString(36).slice(2,8)}`,i=t.getState(),o=n.showRenditionTabs!==!1,s=[1,2,3].includes(n.rendition)?n.rendition:i.rendition||1,c=n.mode||e.dataset.mode||i.themeMode||`light`,l=e.dataset.sim||i.simulatedState||`rest`,u=i.rendition,d=i.themeMode,f=i.simulatedState;e.dataset.lang=`bauhaus`,e.dataset.mode=c,e.dataset.sim=l,e.innerHTML=``;let p=document.createElement(`div`);p.className=`bh-deck bh-tex-paper${n.compact?` is-compact`:``}`;let m=document.createElement(`header`);m.className=`bh-masthead`,m.innerHTML=`
    <div class="bh-brand">
      
    <svg width="34" height="12" viewBox="0 0 34 12" aria-hidden="true" style="display:block;flex:none;">
      <rect x="0" y="1" width="10" height="10" fill="var(--bh-red)" stroke="var(--bh-ink)" stroke-width="1.2"/>
      <polygon points="17,1 22.5,11 11.5,11" fill="var(--bh-yellow)" stroke="var(--bh-ink)" stroke-width="1.2"/>
      <circle cx="29" cy="6" r="5" fill="var(--bh-blue)" stroke="var(--bh-ink)" stroke-width="1.2"/>
    </svg>
  
      <span class="bh-brand-word">KLANGHAUS · 26</span>
    </div>
    <div class="bh-masthead-right">
      ${o?`<div class="bh-deck-tabs" role="tablist" aria-label="Bauhaus deck renditions">
               <button type="button" class="bh-deck-tab" role="tab" data-r="1" aria-selected="true">I·DECK</button>
               <button type="button" class="bh-deck-tab" role="tab" data-r="2" aria-selected="false">II·INDEX</button>
               <button type="button" class="bh-deck-tab" role="tab" data-r="3" aria-selected="false">III·SIGNAL</button>
             </div>`:``}
      <button type="button" class="bh-synth-btn" data-action="synth" aria-pressed="false" title="Toggle Web Audio tone synthesis">
        <span class="bh-synth-dot" style="display:inline-block;width:7px;height:7px;background:currentColor;"></span>
        <span class="bh-synth-lbl">TONE</span>
      </button>
    </div>
  `;let g=document.createElement(`div`);g.className=`bh-sim-alert`,g.setAttribute(`role`,`alert`),g.innerHTML=`
    <span>■ OUTPUT STAGE OVERLOAD · +0.8 dB PEAK</span>
    <span class="bh-sim-alert-tag">▲ CHECK GAIN</span>
  `;let _=document.createElement(`section`);_.className=`bh-panel bh-r1`,_.dataset.panel=`1`,_.innerHTML=`
    <div class="bh-r1-art-col">
      <div class="bh-r1-art-meta">
        <span data-el="r1-art-no">NO. 01 · DESSAU ARCHIVE</span>
        <span data-el="r1-art-bpm">118 BPM · A MIN</span>
      </div>
      <div class="bh-r1-svg-wrap">
        <svg class="bh-r1-svg" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <clipPath id="${r}-tri">
              <polygon data-svg="tri-clip" points="186,260 294,78 402,260"/>
            </clipPath>
          </defs>
          <!-- 8px-proportioned drafting guide lines -->
          <g class="bh-svg-grid" opacity="0.55">
            <line x1="80" y1="0" x2="80" y2="260"/>
            <line x1="160" y1="0" x2="160" y2="260"/>
            <line x1="240" y1="0" x2="240" y2="260"/>
            <line x1="320" y1="0" x2="320" y2="260"/>
            <line x1="0" y1="65" x2="400" y2="65"/>
            <line x1="0" y1="130" x2="400" y2="130"/>
            <line x1="0" y1="195" x2="400" y2="195"/>
          </g>
          <!-- Kandinsky Triad + Ink Counterweight + Circuit Rule -->
          <circle data-svg="blue" class="bh-svg-blue" cx="242" cy="108" r="84"/>
          <rect data-svg="red" class="bh-svg-red" x="92" y="36" width="92" height="92"/>
          <g data-svg="tri-group">
            <polygon data-svg="yellow" class="bh-svg-yellow" points="186,260 294,78 402,260"/>
            <g class="bh-svg-cut" clip-path="url(#${r}-tri)">
              <rect x="0" y="182" width="420" height="4"/>
              <rect x="0" y="194" width="420" height="4"/>
              <rect x="0" y="206" width="420" height="4"/>
              <rect x="0" y="218" width="420" height="4"/>
              <rect x="0" y="230" width="420" height="4"/>
              <rect x="0" y="242" width="420" height="4"/>
              <rect x="0" y="254" width="420" height="4"/>
            </g>
          </g>
          <rect data-svg="slab" class="bh-svg-ink" x="332" y="-6" width="68" height="68"/>
          <polyline data-svg="rule" class="bh-svg-rule" points="20,218 98,218 98,156"/>
          <circle data-svg="dot" class="bh-svg-ink" cx="98" cy="152" r="7"/>
        </svg>
      </div>
      <div class="bh-r1-triad-foot" aria-hidden="true"><span></span><span></span><span></span></div>
    </div>

    <div class="bh-r1-ctrl-col">
      <div class="bh-track-head">
        <div class="bh-track-cat">
          <span data-el="r1-index">WORK 01 / 06</span>
          <span data-el="r1-format">FLAC 24/48</span>
        </div>
        <h2 class="bh-track-title" data-el="r1-title">Dessau Sine Study IV</h2>
        <p class="bh-track-sub" data-el="r1-artist">Klangwerk 26 · Atelier Geometrie</p>
      </div>

      <div class="bh-scrub-block">
        <div class="bh-time-row">
          <span class="bh-time-big" data-el="r1-elapsed">01:04</span>
          <span class="bh-time-total" data-el="r1-duration">04:18</span>
        </div>
        <div class="bh-bar-control">
          <div class="bh-bar-fill" data-el="r1-prog-fill"></div>
          <div class="bh-bar-ticks" aria-hidden="true"></div>
          <input type="range" class="bh-bar-input" data-el="r1-scrub" min="0" max="1000" value="0" aria-label="Playback position"/>
        </div>
      </div>

      <div class="bh-transport">
        <button type="button" class="bh-tbtn" data-action="prev" aria-label="Previous track">◀◀</button>
        <button type="button" class="bh-tbtn bh-tbtn-play" data-action="play" aria-label="Play or pause">
          <span data-el="r1-play-glyph">■</span>
          <span data-el="r1-play-lbl">PAUSE</span>
        </button>
        <button type="button" class="bh-tbtn" data-action="next" aria-label="Next track">▶▶</button>
        <button type="button" class="bh-tbtn bh-tbtn-mode" data-action="shuffle" aria-pressed="false" title="Toggle shuffle">SHF</button>
        <button type="button" class="bh-tbtn bh-tbtn-mode" data-action="repeat" aria-pressed="true" title="Cycle repeat mode">ALL</button>
      </div>

      <div class="bh-vol-row">
        <span class="bh-vol-label">VOL</span>
        <div class="bh-bar-control bh-vol-bar">
          <div class="bh-bar-fill bh-bar-fill--blue" data-el="r1-vol-fill"></div>
          <div class="bh-bar-ticks" aria-hidden="true"></div>
          <input type="range" class="bh-bar-input" data-el="r1-vol" min="0" max="100" value="78" aria-label="Master volume"/>
        </div>
        <span class="bh-vol-val" data-el="r1-vol-val">78%</span>
      </div>
    </div>
  `;let v=document.createElement(`section`);v.className=`bh-panel bh-r2`,v.dataset.panel=`2`,v.innerHTML=`
    <div class="bh-r2-bar">
      <div class="bh-search-wrap">
        <span class="bh-search-mark" aria-hidden="true"></span>
        <input type="search" class="bh-search-input" data-el="r2-search" placeholder="FILTER WORKS, ARTISTS, TAGS..." aria-label="Filter library tracks"/>
        <button type="button" class="bh-search-clear" data-action="clear-search" hidden aria-label="Clear search">CLR</button>
      </div>
      <span class="bh-r2-count" data-el="r2-count">06 / 06</span>
    </div>

    <div class="bh-table-head" aria-hidden="true">
      <span>NO.</span>
      <span>WORK / ARTIST</span>
      <span class="bh-col-key" style="text-align:right;">KEY</span>
      <span style="text-align:right;">BPM</span>
      <span style="text-align:right;">DUR</span>
    </div>

    <div class="bh-track-list" data-el="r2-list" role="list"></div>

    <div class="bh-r2-foot">
      <span data-el="r2-next">NEXT: 02 · TAPE LOOP 07</span>
      <span data-el="r2-mode">RPT: ALL · SHF: OFF</span>
    </div>
  `;let y=document.createElement(`section`);y.className=`bh-panel bh-r3`,y.dataset.panel=`3`,y.innerHTML=`
    <div class="bh-spec-frame">
      <div class="bh-spec-head">
        <span data-el="r3-stream">FLAC 24/48 · 1411 KBPS</span>
        <span data-el="r3-peak">PEAK -4.2 dB</span>
      </div>
      <div class="bh-canvas-wrap">
        <canvas class="bh-canvas" data-el="r3-canvas" aria-label="Constructivist 15-band spectrum analyzer"></canvas>
      </div>
    </div>

    <div class="bh-eq-grid" data-el="r3-eq-grid"></div>

    <div class="bh-r3-lower">
      <div class="bh-cutoff-box">
        <div class="bh-cutoff-head">
          <span>▲ LPF CUTOFF</span>
          <span data-el="r3-cutoff-hz">3.6 kHz</span>
        </div>
        <div class="bh-bar-control">
          <div class="bh-bar-fill bh-bar-fill--yellow" data-el="r3-cutoff-fill"></div>
          <div class="bh-bar-ticks" aria-hidden="true"></div>
          <input type="range" class="bh-bar-input" data-el="r3-cutoff" min="5" max="100" value="76" aria-label="Low-pass filter cutoff"/>
        </div>
      </div>

      <div class="bh-routes" data-el="r3-routes" role="group" aria-label="Output routes"></div>
    </div>
  `,p.append(m,g,_,v,y),e.appendChild(p);let b=y.querySelector(`[data-el="r3-eq-grid"]`),x=i.eqBands.map((e,n)=>{let r=document.createElement(`div`);r.className=`bh-eq-col`;let i=n<2?``:n<3?` bh-eq-fill--yellow`:` bh-eq-fill--blue`;r.innerHTML=`
      <span class="bh-eq-short">${e.short}</span>
      <span class="bh-eq-db" data-eq-db="${n}">0.0</span>
      <div class="bh-eq-fader">
        <div class="bh-eq-zero" aria-hidden="true"></div>
        <div class="bh-eq-fill${i}" data-eq-fill="${n}"></div>
        <div class="bh-eq-thumb" data-eq-thumb="${n}"></div>
        <input type="range" class="bh-eq-input" data-eq-in="${n}" min="-12" max="12" step="0.5" value="0" aria-label="${e.label} equalizer gain"/>
      </div>
      <span class="bh-eq-hz">${e.label}</span>
    `;let a=r.querySelector(`[data-eq-in="${n}"]`);return a.addEventListener(`input`,()=>{t.setEqBand(n,Number(a.value))}),b.appendChild(r),{input:a,db:r.querySelector(`[data-eq-db="${n}"]`),fill:r.querySelector(`[data-eq-fill="${n}"]`),thumb:r.querySelector(`[data-eq-thumb="${n}"]`)}}),S=y.querySelector(`[data-el="r3-routes"]`),C=i.outputRoutes.map((e,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`bh-route-btn`,r.dataset.routeId=e.id,r.setAttribute(`aria-pressed`,`false`),r.innerHTML=`
      ${function(e){return e===0?`<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="1" width="10" height="10" fill="currentColor"/></svg>`:e===1?`<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><polygon points="6,1 11.5,11 0.5,11" fill="currentColor"/></svg>`:`<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5" fill="currentColor"/></svg>`}(n)}
      <span>${e.short}</span>
    `,r.addEventListener(`click`,()=>t.setOutputRoute(e.id)),S.appendChild(r),r}),w={tabs:Array.from(m.querySelectorAll(`.bh-deck-tab`)),synthBtn:m.querySelector(`[data-action="synth"]`),synthDot:m.querySelector(`.bh-synth-dot`),panels:[_,v,y],r1ArtNo:_.querySelector(`[data-el="r1-art-no"]`),r1ArtBpm:_.querySelector(`[data-el="r1-art-bpm"]`),r1Index:_.querySelector(`[data-el="r1-index"]`),r1Format:_.querySelector(`[data-el="r1-format"]`),r1Title:_.querySelector(`[data-el="r1-title"]`),r1Artist:_.querySelector(`[data-el="r1-artist"]`),r1Elapsed:_.querySelector(`[data-el="r1-elapsed"]`),r1Duration:_.querySelector(`[data-el="r1-duration"]`),r1ProgFill:_.querySelector(`[data-el="r1-prog-fill"]`),r1Scrub:_.querySelector(`[data-el="r1-scrub"]`),r1PlayBtn:_.querySelector(`[data-action="play"]`),r1PlayGlyph:_.querySelector(`[data-el="r1-play-glyph"]`),r1PlayLbl:_.querySelector(`[data-el="r1-play-lbl"]`),r1ShfBtn:_.querySelector(`[data-action="shuffle"]`),r1RptBtn:_.querySelector(`[data-action="repeat"]`),r1VolFill:_.querySelector(`[data-el="r1-vol-fill"]`),r1Vol:_.querySelector(`[data-el="r1-vol"]`),r1VolVal:_.querySelector(`[data-el="r1-vol-val"]`),svgBlue:_.querySelector(`[data-svg="blue"]`),svgRed:_.querySelector(`[data-svg="red"]`),svgYellow:_.querySelector(`[data-svg="yellow"]`),svgTriClip:_.querySelector(`[data-svg="tri-clip"]`),svgTriGroup:_.querySelector(`[data-svg="tri-group"]`),svgSlab:_.querySelector(`[data-svg="slab"]`),svgRule:_.querySelector(`[data-svg="rule"]`),svgDot:_.querySelector(`[data-svg="dot"]`),r2Search:v.querySelector(`[data-el="r2-search"]`),r2Clear:v.querySelector(`[data-action="clear-search"]`),r2Count:v.querySelector(`[data-el="r2-count"]`),r2List:v.querySelector(`[data-el="r2-list"]`),r2Next:v.querySelector(`[data-el="r2-next"]`),r2Mode:v.querySelector(`[data-el="r2-mode"]`),r3Stream:y.querySelector(`[data-el="r3-stream"]`),r3Peak:y.querySelector(`[data-el="r3-peak"]`),r3Canvas:y.querySelector(`[data-el="r3-canvas"]`),r3CutoffHz:y.querySelector(`[data-el="r3-cutoff-hz"]`),r3CutoffFill:y.querySelector(`[data-el="r3-cutoff-fill"]`),r3Cutoff:y.querySelector(`[data-el="r3-cutoff"]`)};w.tabs.forEach(e=>{e.addEventListener(`click`,()=>{A(Number(e.dataset.r))})}),w.synthBtn.addEventListener(`click`,()=>t.toggleAudioSynth()),_.querySelector(`[data-action="prev"]`).addEventListener(`click`,()=>t.prev()),w.r1PlayBtn.addEventListener(`click`,()=>t.togglePlay()),_.querySelector(`[data-action="next"]`).addEventListener(`click`,()=>t.next()),w.r1ShfBtn.addEventListener(`click`,()=>t.toggleShuffle()),w.r1RptBtn.addEventListener(`click`,()=>t.cycleRepeat()),w.r1Scrub.addEventListener(`input`,()=>{t.seekRatio(Number(w.r1Scrub.value)/1e3)}),w.r1Vol.addEventListener(`input`,()=>{t.setVolume(Number(w.r1Vol.value)/100)}),w.r2Search.addEventListener(`input`,()=>{t.setSearch(w.r2Search.value)}),w.r2Clear.addEventListener(`click`,()=>{t.setSearch(``),w.r2Search.focus()}),w.r3Cutoff.addEventListener(`input`,()=>{t.setFilterCutoff(Number(w.r3Cutoff.value)/100)});let T=i,E=-1,D=``,O=null;function k(){let e=getComputedStyle(p);return O={surface:e.getPropertyValue(`--bh-surface`).trim()||`#EBE3D3`,sunk:e.getPropertyValue(`--bh-surface-sunk`).trim()||`#DDD3BF`,ink:e.getPropertyValue(`--bh-ink`).trim()||`#141210`,line:e.getPropertyValue(`--bh-line`).trim()||`#C4B9A3`,red:e.getPropertyValue(`--bh-red`).trim()||`#B8231A`,yellow:e.getPropertyValue(`--bh-yellow`).trim()||`#E3A51A`,blue:e.getPropertyValue(`--bh-blue`).trim()||`#1F4A9E`}}function A(e){let t=Number(e);(t===1||t===2||t===3)&&(s=t,w.panels.forEach(e=>{e.classList.toggle(`is-active`,Number(e.dataset.panel)===s)}),w.tabs.forEach(e=>{e.setAttribute(`aria-selected`,String(Number(e.dataset.r)===s))}),s===3&&(k(),P()))}let j=w.r3Canvas.getContext(`2d`),M=0,N=!1;function P(){if(!j||N)return;let e=w.r3Canvas,n=e.getBoundingClientRect(),r=Math.max(120,Math.floor(n.width||320)),i=Math.max(80,Math.floor(n.height||112)),a=Math.min(2,window.devicePixelRatio||1);(e.width!==r*a||e.height!==i*a)&&(e.width=r*a,e.height=i*a);let o=O||k();j.setTransform(a,0,0,a,0,0),j.fillStyle=o.sunk,j.fillRect(0,0,r,i),j.strokeStyle=o.line,j.lineWidth=1,j.globalAlpha=.45;for(let e=16;e<i;e+=16)j.beginPath(),j.moveTo(0,e+.5),j.lineTo(r,e+.5),j.stroke();j.globalAlpha=1;let s=t.getSpectrumFrame(15),c=r-16,l=i-16,u=Math.max(4,Math.floor((c-56)/15)),d=u*15+56,f=Math.floor((r-d)/2),p=0;for(let e=0;e<15;e++){let t=s[e]||0;t>p&&(p=t);let n=e<5?o.red:e<10?o.yellow:o.blue,r=f+e*(u+4),a=Math.max(4,Math.round(t*l)),c=Math.max(1,Math.floor(a/7));j.fillStyle=n;for(let e=0;e<c;e++){let t=i-8-(e+1)*7+2;if(t<8)break;j.fillRect(r,t,u,5)}let d=Math.max(8,i-8-c*7-2);j.fillStyle=o.ink,j.fillRect(r,d,u,2)}let m=Math.round(f+T.filterCutoff*d);j.fillStyle=o.ink,j.fillRect(m,0,2,i),j.fillStyle=o.yellow,j.beginPath(),j.moveTo(m+1,2),j.lineTo(m-5,11),j.lineTo(m+7,11),j.closePath(),j.fill();let h=p>.01?(20*Math.log10(p)).toFixed(1):`-48.0`;w.r3Peak.textContent=`PEAK ${h} dB`}function F(e){N||(typeof document<`u`&&document.hidden||(s===3?P():s===1&&function(e){if(!T||!T.track)return;let t=T.progress||0,n=T.track.bpm||118,r=e/1e3*(n/60)*Math.PI*2,i=+!!T.isPlaying,a=(t-.5)*18+Math.sin(r*.5)*2.5*i,o=Math.cos(r*.25)*2*i,s=Math.sin(r)*3*i,c=(.5-t)*10,l=(t-.5)*-14;w.svgBlue.setAttribute(`transform`,`translate(${a.toFixed(2)}, ${o.toFixed(2)})`),w.svgRed.setAttribute(`transform`,`translate(${s.toFixed(2)}, ${c.toFixed(2)})`),w.svgTriGroup.setAttribute(`transform`,`translate(${l.toFixed(2)}, 0)`)}(e)),M=window.requestAnimationFrame(F))}let I=t.subscribe(function(n){T=n,n.rendition!==u&&(u=n.rendition,A(n.rendition)),n.themeMode!==d&&(d=n.themeMode,c=n.themeMode,e.dataset.mode=c,k()),n.simulatedState!==f&&(f=n.simulatedState,l=n.simulatedState,e.dataset.sim=l);let r=n.track;if(!r)return;w.synthBtn.setAttribute(`aria-pressed`,String(n.audioEnabled)),w.synthDot.style.borderRadius=n.audioEnabled?`50%`:`0px`,n.currentIndex!==E&&(E=n.currentIndex,function(e){let t=h[e%h.length];w.svgBlue.setAttribute(`cx`,String(t.cx)),w.svgBlue.setAttribute(`cy`,String(t.cy)),w.svgBlue.setAttribute(`r`,String(t.r)),w.svgRed.setAttribute(`x`,String(t.sqX)),w.svgRed.setAttribute(`y`,String(t.sqY)),w.svgRed.setAttribute(`width`,String(t.sqS)),w.svgRed.setAttribute(`height`,String(t.sqS));let n=`${t.triBaseX},260 ${t.triPeakX},${t.triPeakY} ${t.triBaseX+216},260`;w.svgYellow.setAttribute(`points`,n),w.svgTriClip.setAttribute(`points`,n),w.svgSlab.setAttribute(`x`,String(t.slabX)),w.svgSlab.setAttribute(`y`,String(t.slabY)),w.svgRule.setAttribute(`points`,t.rulePts),w.svgDot.setAttribute(`cx`,String(t.dotX)),w.svgDot.setAttribute(`cy`,String(t.dotY))}(n.currentIndex)),w.r1ArtNo.textContent=`NO. ${r.number} · DESSAU ARCHIVE`,w.r1ArtBpm.textContent=`${r.bpm} BPM · ${r.key.toUpperCase()}`,w.r1Index.textContent=`WORK ${r.number} / ${String(n.tracks.length).padStart(2,`0`)}`,w.r1Format.textContent=r.format,w.r1Title.textContent=r.title,w.r1Artist.textContent=`${r.artist} · ${r.album}`,w.r1Elapsed.textContent=a(n.elapsedSec),w.r1Duration.textContent=a(r.durationSec);let i=Math.round(n.progress*1e3)/10;w.r1ProgFill.style.width=`${i}%`,document.activeElement!==w.r1Scrub&&(w.r1Scrub.value=String(Math.round(n.progress*1e3))),w.r1PlayGlyph.textContent=n.isPlaying?`■`:`▶`,w.r1PlayLbl.textContent=n.isPlaying?`PAUSE`:`PLAY`,w.r1ShfBtn.setAttribute(`aria-pressed`,String(n.shuffle)),w.r1RptBtn.textContent=n.repeat.toUpperCase(),w.r1RptBtn.setAttribute(`aria-pressed`,String(n.repeat!==`off`));let o=Math.round(n.volume*100);w.r1VolFill.style.width=`${o}%`,w.r1VolVal.textContent=`${o}%`,document.activeElement!==w.r1Vol&&(w.r1Vol.value=String(o)),document.activeElement!==w.r2Search&&w.r2Search.value!==n.searchQuery&&(w.r2Search.value=n.searchQuery),w.r2Clear.hidden=!n.searchQuery,w.r2Count.textContent=`${String(n.filteredTracks.length).padStart(2,`0`)} / ${String(n.tracks.length).padStart(2,`0`)}`,function(e){let n=`${e.currentIndex}|${e.isPlaying}|${e.filteredTracks.map(e=>e.id).join(`,`)}`;if(n===D)return;if(D=n,w.r2List.innerHTML=``,!e.filteredTracks.length){let e=document.createElement(`div`);e.className=`bh-r2-empty`,e.textContent=`■ NO MATCHING WORKS IN ARCHIVE`,w.r2List.appendChild(e);return}let r=document.createDocumentFragment();for(let n of e.filteredTracks){let i=e.tracks.findIndex(e=>e.id===n.id),o=i===e.currentIndex,s=document.createElement(`button`);s.type=`button`,s.className=`bh-track-row${o?` is-active`:``}`,s.setAttribute(`role`,`listitem`),s.setAttribute(`aria-current`,o?`true`:`false`),s.innerHTML=`
        <span class="bh-row-num">
          ${o?`<span class="bh-row-sq" aria-hidden="true"></span>`:``}
          <span>${n.number}</span>
        </span>
        <span class="bh-row-main">
          <div class="bh-row-title">${n.title}</div>
          <div class="bh-row-artist">${n.artist} · ${n.album}</div>
        </span>
        <span class="bh-row-mono bh-col-key">${n.key}</span>
        <span class="bh-row-mono">${n.bpm}</span>
        <span class="bh-row-mono">${a(n.durationSec)}</span>
      `,s.addEventListener(`click`,()=>{i>=0&&t.selectTrack(i)}),r.appendChild(s)}w.r2List.appendChild(r)}(n);let s=n.tracks[(n.currentIndex+1)%n.tracks.length];w.r2Next.textContent=`NEXT: ${s.number} · ${s.title}`,w.r2Mode.textContent=`RPT: ${n.repeat.toUpperCase()} · SHF: ${n.shuffle?`ON`:`OFF`}`,w.r3Stream.textContent=`${r.format} · ${r.bitrate.toUpperCase()}`,n.eq.forEach((e,t)=>{let n=x[t];if(!n)return;n.db.textContent=`${e>0?`+`:``}${e.toFixed(1)}`,document.activeElement!==n.input&&(n.input.value=String(e));let r=(1-(e+12)/24)*100;n.thumb.style.top=`${r}%`,e>=0?(n.fill.style.top=`${r}%`,n.fill.style.height=`${50-r}%`):(n.fill.style.top=`50%`,n.fill.style.height=`${r-50}%`)});let p=Math.round(n.filterCutoff*100);w.r3CutoffHz.textContent=function(e){let t=Math.round(220+e**2*5800);return t>=1e3?`${(t/1e3).toFixed(1)} kHz`:`${t} Hz`}(n.filterCutoff),w.r3CutoffFill.style.width=`${p}%`,document.activeElement!==w.r3Cutoff&&(w.r3Cutoff.value=String(p)),C.forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.routeId===n.outputRoute))})});A(s),k();let L=null;return typeof ResizeObserver<`u`&&(L=new ResizeObserver(()=>{s===3&&P()})).observe(p),typeof window<`u`&&typeof window.requestAnimationFrame==`function`&&(M=window.requestAnimationFrame(F)),{setRendition(e){A(e)},setMode(t){(t===`dark`||t===`light`)&&(c=t,e.dataset.mode=t,k(),s===3&&P())},setSimulatedState(t){[`rest`,`focus`,`active`,`alert`].includes(t)&&(l=t,e.dataset.sim=t)},destroy(){N=!0,M&&typeof window<`u`&&window.cancelAnimationFrame(M),L&&L.disconnect(),typeof I==`function`&&I(),e.innerHTML=``}}}},{...g,mountPrimitives:function(e,{mode:t}={}){if(!e)return;e.setAttribute(`data-lang`,`suckless`),t===`dark`||t===`light`?e.setAttribute(`data-mode`,t):e.getAttribute(`data-mode`)||e.setAttribute(`data-mode`,g.defaultMode);let n=!0,r=60,i=75,a=1,o=!1,s={1:`1:term (st)`,2:`2:web (surf)`,3:`3:dsp (mpc)`,4:`4:src (config.h)`};e.innerHTML=`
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
  `;let c=e.querySelector(`.sl-prim-echo`),l=e.querySelector(`[data-toggle]`),u=e.querySelector(`[data-status]`),d=e.querySelector(`[data-range-track]`),f=e.querySelector(`[data-range-val]`),p=e.querySelector(`[data-prompt-in]`),m=e.querySelector(`[data-prompt-len]`),h=e.querySelector(`[data-tag-readout]`),y=e.querySelectorAll(`[data-tag]`),b=e.querySelector(`[data-prog-track]`),x=e.querySelector(`[data-prog-val]`),S=e.querySelector(`[data-alert-bar]`),C=e.querySelector(`[data-alert-msg]`),w=e.querySelector(`[data-alert-ack]`);function T(){d.textContent=_(r,10),f.textContent=`${String(r).padStart(3,` `)}%`}function E(){let e=v(i,16);b.innerHTML=`[<span class="sl-ascii-bar-fill">${e.filled}</span>${e.empty}]`,x.textContent=`${String(i).padStart(3,` `)}%`}function D(e){c.textContent=`> ${e}`}T(),E(),e.querySelectorAll(`[data-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-act`);t===`play`?(u.textContent=`[RUN] tty0 · 48kHz · 0ms`,D(`exec: play (exit 0)`)):t===`stop`?(u.textContent=`[STOP] tty0 · idle`,D(`exec: stop (exit 0)`)):t===`kill`&&(u.textContent=`[KILL] SIGKILL sent`,D(`exec: kill -9 (exit 137)`))})}),l.addEventListener(`click`,()=>{n=!n,l.textContent=`${n?`[x]`:`[ ]`} lockfullscreen`,l.classList.toggle(`is-active`,n),D(`lockfullscreen=${+!!n}`)}),e.querySelectorAll(`[data-rstep]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.getAttribute(`data-rstep`));r=Math.max(0,Math.min(100,r+t)),T(),D(`level=${r}%`)})}),d.addEventListener(`click`,e=>{let t=d.getBoundingClientRect(),n=Math.max(0,Math.min(1,(e.clientX-t.left)/Math.max(1,t.width)));r=Math.round(n*10)*10,T(),D(`level=${r}%`)}),p.addEventListener(`input`,()=>{m.textContent=`len:${p.value.length}`}),p.addEventListener(`keydown`,e=>{e.key===`Enter`&&D(`spawn: ${p.value||`(empty)`}`)}),y.forEach(e=>{e.addEventListener(`click`,()=>{a=Number(e.getAttribute(`data-tag`)),y.forEach(e=>{e.classList.toggle(`is-active`,Number(e.getAttribute(`data-tag`))===a)}),h.textContent=s[a]||`tag:${a}`,D(`view(1 << ${a-1})`)})}),b.addEventListener(`click`,e=>{let t=b.getBoundingClientRect(),n=Math.max(0,Math.min(1,(e.clientX-t.left)/Math.max(1,t.width)));i=Math.round(n*100),E(),D(`seek=${i}%`)}),w.addEventListener(`click`,()=>{o=!o,S.classList.toggle(`is-acked`,o),C.textContent=o?`[ACK] hw:0,0 xrun cleared`:`[!WARN] hw:0,0 buffer xrun (2ms)`,w.textContent=o?`[rst]`:`[ack]`,D(o?`urgent: cleared`:`urgent: raised`)})},mountMusicMockup:function(e,t,n={}){if(!e)return{setRendition(){},setMode(){},setSimulatedState(){},destroy(){}};let r=[1,2,3].includes(Number(n.rendition))?Number(n.rendition):t.getState().rendition||1,i=n.mode===`light`||n.mode===`dark`?n.mode:t.getState().themeMode||`dark`,o=t.getState().simulatedState||`rest`,s=0,c=t.getState(),l=``,u=null,d=!1,f=new Float32Array(20);e.setAttribute(`data-lang`,`suckless`),e.setAttribute(`data-mode`,i),e.setAttribute(`data-sim`,o);let p=c.eqBands.map((e,t)=>`
      <div class="sl-eq-row" data-eq-row="${t}">
        <span class="sl-eq-band">${x(function(e){return String(e).replace(/\s+/g,``)}(e.label))}</span>
        <span class="sl-eq-bar" data-eq-bar="${t}" title="Click to set band gain">[-----|-----]</span>
        <span class="sl-eq-val" data-eq-val="${t}">+0.0dB</span>
        <span class="sl-eq-btns">
          <button type="button" class="sl-step-btn" data-eq-dec="${t}" aria-label="Decrease ${x(e.label)}">[-]</button>
          <button type="button" class="sl-step-btn" data-eq-inc="${t}" aria-label="Increase ${x(e.label)}">[+]</button>
        </span>
      </div>`).join(``),m=c.outputRoutes.map(e=>`<button type="button" class="sl-btn" data-route="${x(e.id)}">[${x(e.short)}]</button>`).join(``);e.innerHTML=`
    <div class="sl-app" tabindex="0" data-sim="${x(o)}">
      <!-- dwm Single-Row Top Bar -->
      <div class="sl-topbar" role="banner">
        <div class="sl-topbar-left">
          <div class="sl-topbar-tags" role="tablist" aria-label="dwm tags">
            <button type="button" class="sl-bar-tag" data-r="1" role="tab">[1:play]</button>
            <button type="button" class="sl-bar-tag" data-r="2" role="tab">[2:queue]</button>
            <button type="button" class="sl-bar-tag" data-r="3" role="tab">[3:dsp]</button>
          </div>
          <button type="button" class="sl-layout-sym" data-layout title="Cycle dwm layout">&gt;=&lt;</button>
        </div>
        <div class="sl-topbar-right">
          <span class="sl-status-readout" data-top-status>48kHz 24b</span>
          <span class="sl-sim-flag" data-sim-flag>NORM</span>
        </div>
      </div>

      <!-- Urgent Strip (visible when data-sim="alert") -->
      <div class="sl-urgent-strip" role="alert">
        <span>[!URGENT] hw:0,0 buffer xrun · drop 2 frames</span>
        <span>[SIGALRM]</span>
      </div>

      <!-- RENDITION 1: Now Playing (dwm/st Master-Stack) -->
      <div class="sl-view" data-view="1">
        <div class="sl-master-stack">
          <!-- Master Pane -->
          <div class="sl-pane sl-pane-master">
            <div class="sl-pane-hdr">
              <span data-r1-hdr>0:st — mpc status [#01]</span>
              <span data-r1-state>[PLAY]</span>
            </div>
            <div class="sl-meta-table">
              <div class="sl-meta-row">
                <span class="sl-meta-k">TITLE</span>
                <span class="sl-meta-v is-title" data-f-title>—</span>
              </div>
              <div class="sl-meta-row">
                <span class="sl-meta-k">ARTIST</span>
                <span class="sl-meta-v" data-f-artist>—</span>
              </div>
              <div class="sl-meta-row">
                <span class="sl-meta-k">ALBUM</span>
                <span class="sl-meta-v" data-f-album>—</span>
              </div>
              <div class="sl-meta-pair">
                <div class="sl-meta-sub">
                  <span class="sl-meta-k">BPM</span>
                  <span class="sl-meta-v" data-f-bpm>—</span>
                </div>
                <div class="sl-meta-sub">
                  <span class="sl-meta-k">KEY</span>
                  <span class="sl-meta-v" data-f-key>—</span>
                </div>
              </div>
              <div class="sl-meta-pair">
                <div class="sl-meta-sub">
                  <span class="sl-meta-k">CODEC</span>
                  <span class="sl-meta-v" data-f-codec>—</span>
                </div>
                <div class="sl-meta-sub">
                  <span class="sl-meta-k">BITRATE</span>
                  <span class="sl-meta-v" data-f-bitrate>—</span>
                </div>
              </div>
            </div>
            <!-- Clickable Block Progress Bar -->
            <div class="sl-prog-wrap">
              <div class="sl-prog-top">
                <span data-r1-time>00:00 / 00:00</span>
                <span data-r1-rem>-00:00</span>
              </div>
              <button type="button" class="sl-prog-bar-btn" data-seek-bar title="Click to seek">
                <span class="sl-prog-glyphs">[<span class="sl-prog-filled" data-prog-fill></span><span data-prog-empty></span>]</span>
                <span class="sl-prog-pct" data-prog-pct>0%</span>
              </button>
            </div>
          </div>

          <!-- Stack Pane -->
          <div class="sl-pane sl-pane-stack">
            <div class="sl-pane-hdr">
              <span>1:transport · keybinds</span>
              <span data-r1-route>USB-DAC</span>
            </div>
            <div class="sl-stack-block">
              <div class="sl-transport-row">
                <button type="button" class="sl-btn" data-cmd="toggle">[spc:pause]</button>
                <button type="button" class="sl-btn" data-cmd="prev">[p:prev]</button>
                <button type="button" class="sl-btn" data-cmd="next">[n:next]</button>
                <button type="button" class="sl-btn" data-cmd="shuffle">[s:shuf]</button>
                <button type="button" class="sl-btn" data-cmd="repeat">[r:all]</button>
              </div>
            </div>
            <div class="sl-stack-block">
              <div class="sl-vol-row">
                <span class="sl-vol-group">
                  <button type="button" class="sl-step-btn" data-vol-delta="-0.05" aria-label="Volume down">[-]</button>
                  <span class="sl-vol-meter" data-vol-meter title="Click to set volume">[vol 78%]</span>
                  <button type="button" class="sl-step-btn" data-vol-delta="0.05" aria-label="Volume up">[+]</button>
                </span>
                <button type="button" class="sl-btn" data-cmd="synth">[snd:off]</button>
              </div>
            </div>
            <div class="sl-stack-block">
              <div class="sl-next-peek">
                <div class="sl-next-line">
                  <span data-r1-next>next&gt; —</span>
                  <span data-r1-next-dur>00:00</span>
                </div>
                <div class="sl-next-line">
                  <span data-r1-tags>tags: —</span>
                  <span data-r1-idx>1/6</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- RENDITION 2: Library & Queue (dmenu + st Table) -->
      <div class="sl-view" data-view="2">
        <div class="sl-dmenu-bar">
          <span class="sl-dmenu-prompt">filter&gt;</span>
          <input
            type="text"
            class="sl-dmenu-input"
            data-search-input
            placeholder="title, artist, tag..."
            aria-label="Filter queue tracks"
            autocomplete="off"
            spellcheck="false"
          />
          <span class="sl-dmenu-count" data-match-count>[6/6]</span>
          <button type="button" class="sl-dmenu-clr" data-search-clr>[clr]</button>
        </div>
        <div class="sl-tbl-head" aria-hidden="true">
          <span>#</span>
          <span>TITLE</span>
          <span>ARTIST</span>
          <span>BPM</span>
          <span>TIME</span>
        </div>
        <div class="sl-tbl-body" data-tbl-body role="listbox" aria-label="Track queue"></div>
        <div class="sl-queue-foot">
          <span data-r2-summary>trk 1/6 · total 00:00</span>
          <span class="sl-vol-group">
            <button type="button" class="sl-btn" data-cmd="prev">[p]</button>
            <button type="button" class="sl-btn" data-cmd="toggle-mini">[spc]</button>
            <button type="button" class="sl-btn" data-cmd="next">[n]</button>
          </span>
        </div>
      </div>

      <!-- RENDITION 3: Signal & EQ Console (tty DSP Monitor) -->
      <div class="sl-view" data-view="3">
        <div class="sl-dsp-layout">
          <!-- Spectrum Monitor Pane -->
          <div class="sl-dsp-meter-pane">
            <div class="sl-pane-hdr">
              <span>0:dsp-fft (20b)</span>
              <span data-dsp-peak>PK -inf dB</span>
            </div>
            <div class="sl-dsp-canvas-wrap">
              <canvas class="sl-dsp-canvas" data-dsp-canvas width="300" height="62"></canvas>
              <div class="sl-dsp-blocks">
                <span class="sl-dsp-glyph-line" data-dsp-glyphs>▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁</span>
                <span data-dsp-state>RUN</span>
              </div>
            </div>
            <div class="sl-dsp-telemetry">
              <span class="sl-dsp-tel-cell" data-dsp-rate>48kHz</span>
              <span class="sl-dsp-tel-cell" data-dsp-bpm>118bpm</span>
              <span class="sl-dsp-tel-cell" data-dsp-vol>VOL 78%</span>
            </div>
          </div>

          <!-- EQ + LPF + Routes Pane -->
          <div class="sl-dsp-ctrl-pane">
            <div class="sl-pane-hdr">
              <span>1:eq-5b · route</span>
              <button type="button" class="sl-step-btn" data-eq-flat>[0dB]</button>
            </div>
            <div class="sl-eq-list">${p}</div>
            <div class="sl-lpf-row">
              <span>LPF <b data-lpf-val>3.6kHz</b></span>
              <span class="sl-vol-group">
                <button type="button" class="sl-step-btn" data-lpf-delta="-0.08">[-]</button>
                <span class="sl-ascii-bar-track" data-lpf-bar title="Click to set cutoff">[███████░░░]</span>
                <button type="button" class="sl-step-btn" data-lpf-delta="0.08">[+]</button>
              </span>
            </div>
            <div class="sl-route-row">
              <span class="sl-route-btns">${m}</span>
              <button type="button" class="sl-btn" data-cmd="synth-dsp">[snd:off]</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Explicit Keybind Strip -->
      <div class="sl-keystrip">
        <span data-keybind-hint><b>[spc]</b>play <b>[p/n]</b>trk <b>[h/l]</b>vol <b>[/]</b>filter <b>[1-3]</b>tag</span>
        <span>0ms</span>
      </div>
    </div>
  `;let h=e.querySelector(`.sl-app`),g=e.querySelectorAll(`.sl-bar-tag`),_=e.querySelector(`[data-layout]`),v=e.querySelector(`[data-top-status]`),C=e.querySelector(`[data-sim-flag]`),w={1:e.querySelector(`[data-view="1"]`),2:e.querySelector(`[data-view="2"]`),3:e.querySelector(`[data-view="3"]`)},T=e.querySelector(`[data-keybind-hint]`),E=e.querySelector(`[data-r1-hdr]`),D=e.querySelector(`[data-r1-state]`),O=e.querySelector(`[data-f-title]`),k=e.querySelector(`[data-f-artist]`),A=e.querySelector(`[data-f-album]`),j=e.querySelector(`[data-f-bpm]`),M=e.querySelector(`[data-f-key]`),N=e.querySelector(`[data-f-codec]`),P=e.querySelector(`[data-f-bitrate]`),F=e.querySelector(`[data-r1-time]`),I=e.querySelector(`[data-r1-rem]`),L=e.querySelector(`[data-seek-bar]`),R=e.querySelector(`[data-prog-fill]`),z=e.querySelector(`[data-prog-empty]`),ee=e.querySelector(`[data-prog-pct]`),te=e.querySelector(`[data-r1-route]`),ne=e.querySelector(`[data-cmd="toggle"]`),re=e.querySelector(`[data-cmd="shuffle"]`),B=e.querySelector(`[data-cmd="repeat"]`),ie=e.querySelector(`[data-vol-meter]`),ae=e.querySelector(`[data-cmd="synth"]`),V=e.querySelector(`[data-r1-next]`),H=e.querySelector(`[data-r1-next-dur]`),oe=e.querySelector(`[data-r1-tags]`),U=e.querySelector(`[data-r1-idx]`),W=e.querySelector(`[data-search-input]`),se=e.querySelector(`[data-match-count]`),ce=e.querySelector(`[data-search-clr]`),le=e.querySelector(`[data-tbl-body]`),ue=e.querySelector(`[data-r2-summary]`),de=e.querySelector(`[data-cmd="toggle-mini"]`),et=e.querySelector(`[data-dsp-canvas]`),G=et?et.getContext(`2d`):null,tt=e.querySelector(`[data-dsp-peak]`),nt=e.querySelector(`[data-dsp-glyphs]`),rt=e.querySelector(`[data-dsp-state]`),it=e.querySelector(`[data-dsp-rate]`),at=e.querySelector(`[data-dsp-bpm]`),ot=e.querySelector(`[data-dsp-vol]`),st=Array.from(e.querySelectorAll(`[data-eq-bar]`)),ct=Array.from(e.querySelectorAll(`[data-eq-val]`)),lt=e.querySelector(`[data-lpf-val]`),K=e.querySelector(`[data-lpf-bar]`),ut=Array.from(e.querySelectorAll(`[data-route]`)),dt=e.querySelector(`[data-cmd="synth-dsp"]`),en={1:`<b>[spc]</b>play <b>[p/n]</b>trk <b>[h/l]</b>vol <b>[/]</b>filter <b>[1-3]</b>tag`,2:`<b>[/]</b>filter <b>[j/k]</b>trk <b>[spc]</b>play <b>[esc]</b>clr <b>[1-3]</b>tag`,3:`<b>[spc]</b>play <b>[h/l]</b>vol <b>[0]</b>flat <b>[o]</b>route <b>[1-3]</b>tag`};function q(){g.forEach(e=>{let t=Number(e.getAttribute(`data-r`))===r;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-selected`,String(t))}),Object.entries(w).forEach(([e,t])=>{t&&t.classList.toggle(`is-active`,Number(e)===r)}),T&&(T.innerHTML=en[r]||en[1]),r===3?d||u!==null||typeof window>`u`||(u=window.requestAnimationFrame(X)):tn()}function J(){e.setAttribute(`data-mode`,i)}function Y(){e.setAttribute(`data-sim`,o),h.setAttribute(`data-sim`,o),C.textContent={rest:`NORM`,focus:`FOC`,active:`ACT`,alert:`!ALT`}[o]||`NORM`}function X(){if(d||r!==3){u=null;return}let e=t.getSpectrumFrame(20),n=0,a=``;for(let t=0;t<20;t++){let r=e[t]||0;r>n&&(n=r),f[t]=r>=f[t]?r:Math.max(r,f[t]-.015);let i=Math.max(0,Math.min(7,Math.floor(r*7.99)));a+=y[i]}nt.textContent=a;let o=n<=.01?-60:Math.round(20*Math.log10(n)*10)/10;if(tt.textContent=`PK ${o<=-59?`-inf`:o.toFixed(1)}dB`,G&&et){let t=i===`light`,n=et.width,r=et.height;G.fillStyle=t?`#f5f5f5`:`#111111`,G.fillRect(0,0,n,r),G.fillStyle=t?`#dddddd`:`#2a2a2a`,G.fillRect(0,Math.floor(r*.25),n,1),G.fillRect(0,Math.floor(r*.5),n,1),G.fillRect(0,Math.floor(r*.75),n,1);let a=n-8,o=Math.max(4,Math.floor((a-38)/20)),s=Math.floor((r-6)/5);for(let n=0;n<20;n++){let i=4+n*(o+2),a=Math.max(1,Math.round(e[n]*s));for(let e=0;e<a;e++){let n=r-3-(e+1)*5,a=(e+1)/s;a>.9?G.fillStyle=`#cc3333`:a>.65?G.fillStyle=t?`#005577`:`#33aacc`:G.fillStyle=`#005577`,G.fillRect(i,n,o,4)}let c=Math.max(1,Math.round(f[n]*s)),l=r-3-c*5-2;G.fillStyle=t?`#222222`:`#eeeeee`,G.fillRect(i,Math.max(1,l),o,2)}}u=window.requestAnimationFrame(X)}function tn(){u!==null&&typeof window<`u`&&(window.cancelAnimationFrame(u),u=null)}function Z(e){if(document.activeElement!==W&&!(e.metaKey||e.ctrlKey||e.altKey))switch(e.key){case` `:e.preventDefault(),t.togglePlay();break;case`n`:case`j`:e.preventDefault(),t.next();break;case`p`:case`k`:e.preventDefault(),t.prev();break;case`h`:case`-`:e.preventDefault(),t.setVolume(Math.round((c.volume-.05)*100)/100);break;case`l`:case`+`:case`=`:e.preventDefault(),t.setVolume(Math.round((c.volume+.05)*100)/100);break;case`s`:e.preventDefault(),t.toggleShuffle();break;case`r`:e.preventDefault(),t.cycleRepeat();break;case`1`:case`2`:case`3`:e.preventDefault(),r=Number(e.key),q();break;case`/`:e.preventDefault(),r=2,q(),W.focus();break;case`0`:if(r===3){e.preventDefault();for(let e=0;e<c.eq.length;e++)t.setEqBand(e,0)}break;case`o`:if(r===3){e.preventDefault();let n=c.outputRoutes,r=n[(n.findIndex(e=>e.id===c.outputRoute)+1)%n.length];r&&t.setOutputRoute(r.id)}}}g.forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.getAttribute(`data-r`));(t===1||t===2||t===3)&&(r=t,q())})}),_.addEventListener(`click`,()=>{s=(s+1)%b.length,_.textContent=b[s]}),h.addEventListener(`click`,e=>{let n=e.target;if(!(n instanceof Element))return;let r=n.closest(`[data-cmd]`);if(r){let e=r.getAttribute(`data-cmd`);e===`toggle`||e===`toggle-mini`?t.togglePlay():e===`prev`?t.prev():e===`next`?t.next():e===`shuffle`?t.toggleShuffle():e===`repeat`?t.cycleRepeat():(e===`synth`||e===`synth-dsp`)&&t.toggleAudioSynth();return}let i=n.closest(`[data-vol-delta]`);if(i){let e=Number(i.getAttribute(`data-vol-delta`));t.setVolume(Math.round((c.volume+e)*100)/100);return}let a=n.closest(`[data-track-idx]`);if(a){t.selectTrack(Number(a.getAttribute(`data-track-idx`)));return}let o=n.closest(`[data-eq-dec]`);if(o){let n=Number(o.getAttribute(`data-eq-dec`)),r=e.shiftKey?2:.5;t.setEqBand(n,(c.eq[n]||0)-r);return}let s=n.closest(`[data-eq-inc]`);if(s){let n=Number(s.getAttribute(`data-eq-inc`)),r=e.shiftKey?2:.5;t.setEqBand(n,(c.eq[n]||0)+r);return}let l=n.closest(`[data-eq-bar]`);if(l){let n=Number(l.getAttribute(`data-eq-bar`)),r=l.getBoundingClientRect(),i=Math.max(0,Math.min(1,(e.clientX-r.left)/Math.max(1,r.width))),a=Math.round((i*24-12)*2)/2;t.setEqBand(n,a);return}if(n.closest(`[data-eq-flat]`)){for(let e=0;e<c.eq.length;e++)t.setEqBand(e,0);return}let u=n.closest(`[data-lpf-delta]`);if(u){let e=Number(u.getAttribute(`data-lpf-delta`));t.setFilterCutoff(c.filterCutoff+e);return}let d=n.closest(`[data-route]`);d&&t.setOutputRoute(d.getAttribute(`data-route`))}),L.addEventListener(`click`,e=>{let n=L.getBoundingClientRect(),r=Math.max(0,Math.min(1,(e.clientX-n.left)/Math.max(1,n.width)));t.seekRatio(r)}),ie.addEventListener(`click`,e=>{let n=ie.getBoundingClientRect(),r=Math.max(0,Math.min(1,(e.clientX-n.left)/Math.max(1,n.width)));t.setVolume(Math.round(r*20)/20)}),K.addEventListener(`click`,e=>{let n=K.getBoundingClientRect(),r=Math.max(0,Math.min(1,(e.clientX-n.left)/Math.max(1,n.width)));t.setFilterCutoff(Math.max(.05,r))}),W.addEventListener(`input`,()=>{t.setSearch(W.value)}),W.addEventListener(`keydown`,e=>{if(e.key===`Escape`)W.value=``,t.setSearch(``),h.focus(),e.stopPropagation();else if(e.key===`Enter`&&c.filteredTracks.length>0){let e=c.filteredTracks[0],n=c.tracks.findIndex(t=>t.id===e.id);n>=0&&t.selectTrack(n)}}),ce.addEventListener(`click`,()=>{W.value=``,t.setSearch(``),W.focus()}),h.addEventListener(`keydown`,Z),J(),Y(),q();let Q=t.subscribe(function(e){c=e;let t=e.track,n=Math.round(e.progress*100),r=Math.round(e.volume*100),i=e.outputRoutes.find(t=>t.id===e.outputRoute)||e.outputRoutes[0],o=t.format.includes(`96`)?`96kHz 24b`:t.format.includes(`44`)?`44.1k 16b`:`48kHz 24b`;v.textContent=`${e.isPlaying?`▶`:`❚❚`} ${o}`,E.textContent=`0:st — mpc [#${t.number}]`,D.textContent=e.isPlaying?`[PLAY]`:`[PAUS]`,O.textContent=t.title,k.textContent=t.artist,A.textContent=t.album,j.textContent=String(t.bpm),M.textContent=t.key,N.textContent=t.format,P.textContent=t.bitrate;let s=Math.max(0,t.durationSec-e.elapsedSec);F.textContent=`${a(e.elapsedSec)} / ${a(t.durationSec)}`,I.textContent=`-${a(s)}`;let u=Math.round(e.progress*16);R.textContent=`█`.repeat(Math.max(0,Math.min(16,u))),z.textContent=`░`.repeat(Math.max(0,16-u)),ee.textContent=`${String(n).padStart(2,` `)}%`,te.textContent=i?i.short:`DAC`,ne.textContent=e.isPlaying?`[spc:pause]`:`[spc:play]`,ne.classList.toggle(`is-active`,e.isPlaying),re.textContent=e.shuffle?`[s:shuf*]`:`[s:shuf]`,re.classList.toggle(`is-active`,e.shuffle),B.textContent=`[r:${e.repeat}]`,B.classList.toggle(`is-active`,e.repeat!==`off`);let d=Math.round(Math.max(0,Math.min(1,e.volume))*6);ie.textContent=`[vol ${String(r).padStart(2,` `)}% ${`█`.repeat(d)}${`░`.repeat(6-d)}]`;let f=e.audioEnabled?`[snd:on]`:`[snd:off]`;ae.textContent=f,ae.classList.toggle(`is-active`,e.audioEnabled),dt.textContent=f,dt.classList.toggle(`is-active`,e.audioEnabled);let p=(e.currentIndex+1)%e.tracks.length,m=e.tracks[p];V.textContent=`next> #${m.number} ${m.title}`,H.textContent=a(m.durationSec),oe.textContent=`tags: ${t.tags.join(` `)}`,U.textContent=`${e.currentIndex+1}/${e.tracks.length}`,document.activeElement!==W&&W.value!==e.searchQuery&&(W.value=e.searchQuery),se.textContent=`[${e.filteredTracks.length}/${e.tracks.length}]`,de.textContent=e.isPlaying?`[spc:❚❚]`:`[spc:▶]`,de.classList.toggle(`is-active`,e.isPlaying);let h=e.filteredTracks.reduce((e,t)=>e+t.durationSec,0);ue.textContent=`trk ${e.currentIndex+1}/${e.tracks.length} · ${a(h)} · ${t.format}`;let g=`${e.currentIndex}|${e.searchQuery}|${e.filteredTracks.map(e=>e.id).join(`,`)}`;g!==l&&(l=g,e.filteredTracks.length===0?le.innerHTML=`<div class="sl-tbl-empty">-- 0 matches for "${x(e.searchQuery)}" --</div>`:le.innerHTML=e.filteredTracks.map(t=>{let n=e.tracks.findIndex(e=>e.id===t.id),r=n===e.currentIndex;return`
              <button type="button" class="sl-tbl-row${r?` is-active`:``}" data-track-idx="${n}" role="option" aria-selected="${r}">
                <span>${r?`>`:x(t.number)}</span>
                <span>${x(t.title)}</span>
                <span>${x(t.artist)}</span>
                <span>${t.bpm}</span>
                <span>${a(t.durationSec)}</span>
              </button>`}).join(``)),rt.textContent=e.isPlaying?`RUN`:`IDLE`,it.textContent=o,at.textContent=`${t.bpm}bpm`,ot.textContent=`VOL ${r}%`,e.eq.forEach((e,t)=>{st[t]&&(st[t].textContent=function(e){let t=Math.round(Math.max(-12,Math.min(12,e))/12*5),n=``,r=``;for(let e=5;e>=1;e--)n+=t<=-e?`█`:`-`;for(let e=1;e<=5;e++)r+=t>=e?`█`:`-`;return`[${n}|${r}]`}(e)),ct[t]&&(ct[t].textContent=function(e){let t=Number(e)||0;return`${t>0?`+`:t<0?`-`:` `}${Math.abs(t).toFixed(1)}dB`}(e))}),lt.textContent=function(e){let t=Math.round(220+Math.max(.05,Math.min(1,e))**2*5800);return t>=1e3?`${(t/1e3).toFixed(1)}kHz`:`${t}Hz`}(e.filterCutoff),K.textContent=S(e.filterCutoff,10),ut.forEach(t=>{let n=t.getAttribute(`data-route`);t.classList.toggle(`is-active`,n===e.outputRoute)})});return{setRendition(e){let t=Number(e);(t===1||t===2||t===3)&&(r=t,q())},setMode(e){(e===`dark`||e===`light`)&&(i=e,J())},setSimulatedState(e){[`rest`,`focus`,`active`,`alert`].includes(e)&&(o=e,Y())},destroy(){d=!0,tn(),h.removeEventListener(`keydown`,Z),Q(),e.innerHTML=``}}}},{...w,mountPrimitives:function(e,{mode:t=`dark`}={}){e.dataset.lang=`metro`,e.dataset.mode=t===`light`?`light`:`dark`,e.dataset.accent||(e.dataset.accent=`cobalt`);let n=e.dataset.accent||`cobalt`,r=`all`,i=!0,a=72,o=!1,s=`ready · wp8.1 toolkit`;e.innerHTML=`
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
            ${C.map(e=>`<button type="button" class="mt-accent-chip mt-tilt" data-accent-pick="${e.id}" style="background:${e.hex}" aria-label="${e.name} accent" aria-pressed="${e.id===n}"></button>`).join(``)}
            <span class="mt-accent-name" data-el="accent-name">${n}</span>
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
            <span style="font-family:var(--mt-font-mono);font-size:12px;color:var(--mt-accent);" data-el="slider-readout">${a}%</span>
          </div>
          <div class="mt-slider-wrap">
            <input type="range" class="mt-slider" min="0" max="100" value="${a}" style="--mt-fill-pct:${a}%" aria-label="Metro gain slider" data-el="slider" />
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
            <div class="mt-progress-fill" data-el="det-fill" style="width:${a}%"></div>
          </div>
        </div>
      </div>

      <!-- Authentic WP8 Bottom Application Bar (Circular 42px Outlined Icon Buttons) -->
      <div class="mt-appbar" data-el="appbar">
        <div class="mt-appbar-row">
          ${[{id:`play`,label:`play`},{id:`pin`,label:`pin`},{id:`sync`,label:`sync`},{id:`settings`,label:`settings`}].map(e=>`
              <div class="mt-appbar-item">
                <button type="button" class="mt-appbar-btn" data-appbar-cmd="${e.id}" aria-label="${e.label}">
                  ${function(e){let t=`width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter" aria-hidden="true"`;switch(e){case`play`:return`<svg ${t}><polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/></svg>`;case`pin`:return`<svg ${t}><path d="M9 4h6v5l3 3v2H6v-2l3-3V4z"/><line x1="12" y1="14" x2="12" y2="21"/></svg>`;case`sync`:return`<svg ${t}><path d="M4 12a8 8 0 0 1 13.7-5.6"/><polyline points="18,3 18,7 14,7"/><path d="M20 12a8 8 0 0 1-13.7 5.6"/><polyline points="6,21 6,17 10,17"/></svg>`;case`settings`:return`<svg ${t}><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>`;default:return``}}(e.id)}
                </button>
                <span class="mt-appbar-label">${e.label}</span>
              </div>`).join(``)}
          <button type="button" class="mt-appbar-dots" data-action="toggle-appbar" aria-label="Expand application bar" aria-expanded="false">···</button>
        </div>
        <div class="mt-appbar-menu">
          <button type="button" class="mt-appbar-menu-btn" data-verb="pin to start">pin to start</button>
          <button type="button" class="mt-appbar-menu-btn" data-verb="theme + accent">theme + accent</button>
        </div>
      </div>
    </div>
  `;let c=e.querySelector(`.mt-prim-root`),l=c.querySelector(`[data-el="alert"]`),u=c.querySelector(`[data-action="show-alert"]`),d=c.querySelector(`[data-el="accent-name"]`),f=c.querySelector(`[data-el="action-readout"]`),p=c.querySelector(`[data-el="pivot-copy"]`),m=c.querySelector(`[data-el="toggle-btn"]`),h=c.querySelector(`[data-el="toggle-state"]`),g=c.querySelector(`[data-el="slider"]`),_=c.querySelector(`[data-el="slider-readout"]`),v=c.querySelector(`[data-el="det-fill"]`),y=c.querySelector(`[data-el="textbox"]`),b=c.querySelector(`[data-el="appbar"]`),x=c.querySelector(`[data-action="toggle-appbar"]`),S=e=>{s=e,f.textContent=s};c.querySelectorAll(`.mt-tilt`).forEach(T),c.querySelectorAll(`[data-accent-pick]`).forEach(t=>{t.addEventListener(`click`,()=>{n=t.dataset.accentPick,e.dataset.accent=n;let r=C.find(e=>e.id===n);r&&e.style.setProperty(`--mt-accent`,r.hex),c.querySelectorAll(`[data-accent-pick]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.accentPick===n))}),d.textContent=n,S(`accent: ${n}`)})});let w={all:`Viewing all controls — single-line lowercase pivot labels bleed cleanly past the viewport edge.`,pinned:`Pinned Live Tiles — 0px sharp squares on a 12dp grid with 3D perspective press tilt.`,system:`System chrome — true #000000 / #FFFFFF digital planes paired with bottom circular App Bar icons.`};return c.querySelectorAll(`[data-pivot]`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.pivot,c.querySelectorAll(`[data-pivot]`).forEach(e=>{e.setAttribute(`aria-selected`,String(e.dataset.pivot===r))}),p.textContent=w[r]||``,S(`pivot: ${r}`)})}),c.querySelectorAll(`[data-verb]`).forEach(e=>{e.addEventListener(`click`,()=>{S(`cmd: ${e.dataset.verb}`)})}),c.querySelector(`[data-action="dismiss-alert"]`).addEventListener(`click`,()=>{l.hidden=!0,u.hidden=!1,S(`banner closed`)}),c.querySelector(`[data-action="danger-alert"]`).addEventListener(`click`,()=>{l.classList.toggle(`mt-alert-danger`),S(l.classList.contains(`mt-alert-danger`)?`alert: critical`:`alert: info`)}),u.addEventListener(`click`,()=>{l.hidden=!1,u.hidden=!0,S(`banner restored`)}),m.addEventListener(`click`,()=>{i=!i,m.setAttribute(`aria-checked`,String(i)),h.textContent=i?`On`:`Off`,S(`sync: ${i?`on`:`off`}`)}),g.addEventListener(`input`,()=>{a=Number(g.value),g.style.setProperty(`--mt-fill-pct`,`${a}%`),_.textContent=`${a}%`,v.style.width=`${a}%`}),c.querySelector(`[data-action="clear-text"]`).addEventListener(`click`,()=>{y.value=``,y.focus(),S(`input cleared`)}),c.querySelectorAll(`[data-appbar-cmd]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.appbarCmd;c.querySelectorAll(`[data-appbar-cmd]`).forEach(e=>e.classList.remove(`is-active`)),e.classList.add(`is-active`),S(`appbar: ${t}`)})}),x.addEventListener(`click`,()=>{o=!o,b.classList.toggle(`is-expanded`,o),x.setAttribute(`aria-expanded`,String(o))}),{setMode(t){e.dataset.mode=t===`light`?`light`:`dark`},destroy(){e.innerHTML=``}}},mountMusicMockup:function(e,t,n={}){let r=t.getState(),i=n.rendition??r.rendition??1,o=n.mode??r.themeMode??`dark`,s=r.simulatedState??`rest`,c=e.dataset.accent||`cobalt`,l=`songs`,u=!1,d=!1,f=r.rendition,p=r.themeMode,m=r.simulatedState,h=null,g=``,_=null;e.dataset.lang=`metro`,e.dataset.mode=o===`light`?`light`:`dark`,e.dataset.sim=s,e.dataset.accent=c,e.innerHTML=`
    <div class="mt-music-root${n.compact?` is-compact`:``}">
      <!-- 5-Dot Traveling Progress Hairline (visible while playing) -->
      <div class="mt-dots-track" data-el="top-dots" aria-hidden="true">
        <span class="mt-dot"></span>
        <span class="mt-dot"></span>
        <span class="mt-dot"></span>
        <span class="mt-dot"></span>
        <span class="mt-dot"></span>
      </div>

      <!-- Top-Anchored WP8 Alert Banner (revealed under [data-sim="alert"]) -->
      <div class="mt-alert-banner mt-alert-danger mt-music-alert" role="alert">
        <div class="mt-alert-head">
          <p class="mt-alert-title">Audio clock drift</p>
          <span class="mt-alert-tag">DAC ALERT</span>
        </div>
        <p class="mt-alert-copy">USB-C DAC resynced at 48 kHz lossless master clock. Playback uninterrupted.</p>
      </div>

      <!-- App Title Overline + Optional Compact Rendition Tabs -->
      <div class="mt-music-tray">
        <p class="mt-app-title">
          <span class="mt-app-title-accent" aria-hidden="true"></span>
          <span>MUSIC + VIDEOS</span>
        </p>
        ${n.showRenditionTabs===!1?`<span style="font-family:var(--mt-font-mono);font-size:10px;color:var(--mt-fg-subtle);" data-el="tray-format"></span>`:`<div class="mt-tray-nav" role="tablist" aria-label="Metro Music Views">
                <button type="button" class="mt-tray-tab" role="tab" data-rend="1" aria-selected="${i===1}">now</button>
                <button type="button" class="mt-tray-tab" role="tab" data-rend="2" aria-selected="${i===2}">library</button>
                <button type="button" class="mt-tray-tab" role="tab" data-rend="3" aria-selected="${i===3}">signal</button>
              </div>`}
      </div>

      <div class="mt-music-stage">
        <!-- ================= RENDITION 1: NOW PLAYING (ZUNE / WP8 HUB) ================= -->
        <section class="mt-panel" data-panel="1" ${i===1?``:`hidden`}>
          <div class="mt-panorama-head">
            <h2 class="mt-panorama-title">now playing</h2>
            <span class="mt-panorama-peek" aria-hidden="true">up next</span>
          </div>

          <div class="mt-np-body">
            <div class="mt-np-grid">
              <!-- Full-Bleed Square Geometric Live Tile Cover (3D Tilt-on-Press) -->
              <div class="mt-cover-tile mt-tilt" data-el="cover-tile" role="button" tabindex="0" aria-label="Album Live Tile — press to tilt or inspect track details">
                <div data-el="cover-art" style="width:100%;height:100%;"></div>
                <span class="mt-cover-badge" data-el="cover-num">01</span>
                <div class="mt-cover-caption">
                  <span class="mt-cover-tile-label" data-el="cover-label">zune tile</span>
                  <span class="mt-cover-bpm" data-el="cover-bpm">118 BPM</span>
                </div>
              </div>

              <!-- Clean Zune Typography Stack -->
              <div class="mt-np-info">
                <p class="mt-np-artist" data-el="np-artist"></p>
                <h3 class="mt-np-track" data-el="np-track"></h3>
                <p class="mt-np-album" data-el="np-album"></p>
                <div class="mt-np-meta-strip">
                  <span class="mt-np-chip" data-el="np-format"></span>
                  <span class="mt-np-chip" data-el="np-bitrate"></span>
                  <span class="mt-np-chip" data-el="np-key"></span>
                </div>
              </div>
            </div>

            <!-- Razor-Sharp Rectangular Seek Progress Bar -->
            <div class="mt-seek-block">
              <div class="mt-seek-track" data-el="seek-track" role="slider" tabindex="0" aria-label="Seek track position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="mt-seek-rail">
                  <div class="mt-seek-fill" data-el="seek-fill"></div>
                  <div class="mt-seek-thumb" data-el="seek-thumb"></div>
                </div>
              </div>
              <div class="mt-seek-times">
                <span data-el="time-elapsed">00:00</span>
                <span data-el="time-duration">00:00</span>
              </div>
              <div class="mt-np-flags">
                <div style="display:flex;gap:14px;align-items:center;">
                  <button type="button" class="mt-flag-btn" data-action="shuffle" aria-pressed="false">shuffle: off</button>
                  <button type="button" class="mt-flag-btn" data-action="repeat" aria-pressed="true">repeat: all</button>
                </div>
                <button type="button" class="mt-flag-btn" data-action="synth" aria-pressed="false">synth: off</button>
              </div>
            </div>
          </div>

          <!-- Authentic WP8 Bottom Application Bar (Circular 42px Outlined Transport Icons) -->
          <div class="mt-appbar" data-el="appbar">
            <div class="mt-appbar-row">
              <div class="mt-appbar-item">
                <button type="button" class="mt-appbar-btn" data-action="prev" aria-label="Previous track">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="4" y="5" width="3" height="14"/>
    <polygon points="20,5 9,12 20,19"/>
  </svg>
                </button>
                <span class="mt-appbar-label">prev</span>
              </div>
              <div class="mt-appbar-item">
                <button type="button" class="mt-appbar-btn mt-btn-play" data-action="play" aria-label="Play or pause">
                  ${D()}
                </button>
                <span class="mt-appbar-label" data-el="play-label">pause</span>
              </div>
              <div class="mt-appbar-item">
                <button type="button" class="mt-appbar-btn" data-action="next" aria-label="Next track">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="4,5 15,12 4,19"/>
    <rect x="17" y="5" width="3" height="14"/>
  </svg>
                </button>
                <span class="mt-appbar-label">next</span>
              </div>
              <button type="button" class="mt-appbar-dots" data-action="toggle-appbar" aria-label="Expand application bar" aria-expanded="false">···</button>
            </div>
            <div class="mt-appbar-menu">
              <button type="button" class="mt-appbar-menu-btn" data-action="menu-shuffle">
                <span>shuffle</span><span data-el="menu-shuffle-val">off</span>
              </button>
              <button type="button" class="mt-appbar-menu-btn" data-action="menu-repeat">
                <span>repeat</span><span data-el="menu-repeat-val">all</span>
              </button>
              <button type="button" class="mt-appbar-menu-btn" data-action="menu-accent">
                <span>cycle system accent</span><span data-el="menu-accent-val">cobalt</span>
              </button>
            </div>
          </div>
        </section>

        <!-- ================= RENDITION 2: LIBRARY & QUEUE (PIVOT HUB) ================= -->
        <section class="mt-panel" data-panel="2" ${i===2?``:`hidden`}>
          <div class="mt-lib-head">
            <div class="mt-pivot-bar" role="tablist" aria-label="Library Pivot">
              <button type="button" class="mt-pivot-tab" role="tab" data-lib-pivot="songs" aria-selected="true">songs</button>
              <button type="button" class="mt-pivot-tab" role="tab" data-lib-pivot="artists" aria-selected="false">artists</button>
              <button type="button" class="mt-pivot-tab" role="tab" data-lib-pivot="queue" aria-selected="false">queue</button>
            </div>
          </div>

          <!-- Authentic WP8 Light-Fill Search TextBox -->
          <div class="mt-lib-search">
            <div class="mt-input-wrap">
              <input type="text" class="mt-textbox" data-el="search-input" placeholder="search songs, artists, albums" aria-label="Search music library" autocomplete="off" spellcheck="false" />
              <button type="button" class="mt-textbox-clear" data-action="clear-search" aria-label="Clear search">×</button>
            </div>
          </div>

          <!-- Full-Bleed Edge-to-Edge Track List (No Cards!) -->
          <div class="mt-lib-list" data-el="track-list" role="list"></div>
        </section>

        <!-- ================= RENDITION 3: SIGNAL & EQ CONSOLE (LIVE TILE HUB) ================= -->
        <section class="mt-panel" data-panel="3" ${i===3?``:`hidden`}>
          <div class="mt-panorama-head">
            <h2 class="mt-panorama-title">signal &amp; eq</h2>
            <span class="mt-panorama-peek" aria-hidden="true">output</span>
          </div>

          <div class="mt-sig-body">
            <!-- Crisp Flat Accent-Bar Spectrum Canvas (16 bins) -->
            <div class="mt-sig-canvas-box">
              <canvas class="mt-sig-canvas" data-el="spectrum-canvas" aria-label="16-band audio spectrum"></canvas>
              <span class="mt-sig-canvas-tag" data-el="canvas-tag">FFT 16-BAND · FLAT ACCENT</span>
            </div>

            <!-- 5 Sharp Rectangular Metro EQ Sliders -->
            <div class="mt-eq-list" data-el="eq-list">
              ${r.eqBands.map((e,t)=>`
                  <div class="mt-eq-row">
                    <span class="mt-eq-label">${e.label}</span>
                    <div class="mt-slider-wrap">
                      <input type="range" class="mt-slider" min="-12" max="12" step="0.5" value="${r.eq[t]}" data-eq-band="${t}" aria-label="${e.label} equalizer band" />
                    </div>
                    <span class="mt-eq-val" data-eq-val="${t}">0.0 dB</span>
                  </div>`).join(``)}
            </div>

            <!-- Filter Cutoff + Master Volume Rectangular Sliders -->
            <div class="mt-filter-grid">
              <div class="mt-param-item">
                <div class="mt-param-head">
                  <span class="mt-param-name">low-pass filter cutoff</span>
                  <span class="mt-param-readout" data-el="filter-readout">3.6 kHz</span>
                </div>
                <div class="mt-slider-wrap">
                  <input type="range" class="mt-slider" min="0.05" max="1" step="0.01" value="${r.filterCutoff}" data-el="filter-slider" aria-label="Filter cutoff frequency" />
                </div>
              </div>

              <div class="mt-param-item">
                <div class="mt-param-head">
                  <span class="mt-param-name">master output gain</span>
                  <span class="mt-param-readout" data-el="vol-readout">78%</span>
                </div>
                <div class="mt-slider-wrap">
                  <input type="range" class="mt-slider" min="0" max="1" step="0.01" value="${r.volume}" data-el="vol-slider" aria-label="Master volume" />
                </div>
              </div>
            </div>

            <!-- Square Live Tile Output Route Selectors -->
            <div>
              <p class="mt-overline" style="margin-bottom:6px;">OUTPUT ROUTE · LIVE TILES</p>
              <div class="mt-route-tiles" role="group" aria-label="Audio output route">
                ${r.outputRoutes.map((e,t)=>`
                    <button type="button" class="mt-route-tile mt-tilt" data-route="${e.id}" aria-pressed="${e.id===r.outputRoute}">
                      <span class="mt-route-code">0${t+1}</span>
                      <span class="mt-route-short">${e.short}</span>
                    </button>`).join(``)}
              </div>
            </div>

            <!-- System Accent Switcher + WebAudio Synth ToggleSwitch -->
            <div class="mt-sig-footer">
              <div class="mt-accent-strip" role="group" aria-label="WP8 System Accent">
                ${E.map(e=>`<button type="button" class="mt-accent-chip mt-tilt" data-accent-pick="${e.id}" style="background:${e.hex}" aria-label="${e.name} accent" aria-pressed="${e.id===c}"></button>`).join(``)}
              </div>

              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:12px;color:var(--mt-fg-subtle);text-transform:lowercase;" data-el="synth-label">synth off</span>
                <button type="button" class="mt-toggle" role="switch" aria-checked="false" aria-label="Enable Web Audio synth" data-el="synth-toggle">
                  <span class="mt-toggle-fill"></span>
                  <span class="mt-toggle-thumb"></span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;let v=e.querySelector(`.mt-music-root`),y=v.querySelector(`[data-el="top-dots"]`),b=v.querySelector(`[data-el="tray-format"]`),x={1:v.querySelector(`[data-panel="1"]`),2:v.querySelector(`[data-panel="2"]`),3:v.querySelector(`[data-panel="3"]`)},S=v.querySelector(`[data-el="cover-tile"]`),C=v.querySelector(`[data-el="cover-art"]`),w=v.querySelector(`[data-el="cover-num"]`),T=v.querySelector(`[data-el="cover-label"]`),k=v.querySelector(`[data-el="cover-bpm"]`),A=v.querySelector(`[data-el="np-artist"]`),j=v.querySelector(`[data-el="np-track"]`),M=v.querySelector(`[data-el="np-album"]`),N=v.querySelector(`[data-el="np-format"]`),P=v.querySelector(`[data-el="np-bitrate"]`),F=v.querySelector(`[data-el="np-key"]`),I=v.querySelector(`[data-el="seek-track"]`),L=v.querySelector(`[data-el="seek-fill"]`),R=v.querySelector(`[data-el="seek-thumb"]`),z=v.querySelector(`[data-el="time-elapsed"]`),ee=v.querySelector(`[data-el="time-duration"]`),te=v.querySelector(`[data-action="shuffle"]`),ne=v.querySelector(`[data-action="repeat"]`),re=v.querySelector(`[data-action="synth"]`),B=v.querySelector(`[data-action="play"]`),ie=v.querySelector(`[data-el="play-label"]`),ae=v.querySelector(`[data-el="appbar"]`),V=v.querySelector(`[data-action="toggle-appbar"]`),H=v.querySelector(`[data-el="menu-shuffle-val"]`),oe=v.querySelector(`[data-el="menu-repeat-val"]`),U=v.querySelector(`[data-el="menu-accent-val"]`),W=v.querySelector(`[data-el="search-input"]`),se=v.querySelector(`[data-action="clear-search"]`),ce=v.querySelector(`[data-el="track-list"]`),le=v.querySelector(`[data-el="spectrum-canvas"]`),ue=v.querySelector(`[data-el="canvas-tag"]`),de=Array.from(v.querySelectorAll(`[data-eq-band]`)),et=Array.from(v.querySelectorAll(`[data-eq-val]`)),G=v.querySelector(`[data-el="filter-slider"]`),tt=v.querySelector(`[data-el="filter-readout"]`),nt=v.querySelector(`[data-el="vol-slider"]`),rt=v.querySelector(`[data-el="vol-readout"]`),it=Array.from(v.querySelectorAll(`[data-route]`)),at=Array.from(v.querySelectorAll(`[data-accent-pick]`)),ot=v.querySelector(`[data-el="synth-toggle"]`),st=v.querySelector(`[data-el="synth-label"]`);v.querySelectorAll(`.mt-tilt`).forEach(O);function ct(t){let n=E.find(e=>e.id===t)||E[0];c=n.id,e.dataset.accent=n.id,e.style.setProperty(`--mt-accent`,n.hex),at.forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.accentPick===n.id))}),U&&(U.textContent=n.name)}let lt=null,K=!1,ut=new Float32Array(16);function dt(){lt!==null&&(cancelAnimationFrame(lt),lt=null)}function en(){if(K||i!==3){lt=null;return}let n=le.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,2),a=Math.max(1,Math.floor(n.width)),o=Math.max(1,Math.floor(n.height));(le.width!==Math.floor(a*r)||le.height!==Math.floor(o*r))&&(le.width=Math.floor(a*r),le.height=Math.floor(o*r));let s=le.getContext(`2d`);if(s){s.save(),s.scale(r,r);let n=getComputedStyle(e),i=n.getPropertyValue(`--mt-accent`).trim()||`#1BA1E2`,c=n.getPropertyValue(`--mt-fg`).trim()||`#FFFFFF`,l=n.getPropertyValue(`--mt-chrome`).trim()||`#1F1F1F`,u=n.getPropertyValue(`--mt-inactive`).trim()||`rgba(255,255,255,0.2)`;s.fillStyle=l,s.fillRect(0,0,a,o),s.fillStyle=u,s.fillRect(0,Math.floor(o*.5),a,1);let d=t.getSpectrumFrame(16),f=Math.max(16,a-16),p=Math.max(12,o-18-6),m=Math.max(2,Math.floor((f-3*(d.length-1))/d.length)),h=m*d.length+3*(d.length-1),g=Math.floor((a-h)/2);for(let e=0;e<d.length;e++){let t=Math.max(.04,Math.min(1,d[e]||0));t>=ut[e]?ut[e]=t:ut[e]=Math.max(t,ut[e]-.015);let n=g+e*(m+3),r=Math.max(2,Math.round(t*p)),a=o-6-r;s.fillStyle=i,s.fillRect(n,a,m,r);let l=o-6-Math.max(2,Math.round(ut[e]*p))-3;s.fillStyle=c,s.fillRect(n,Math.max(16,l),m,2)}s.restore()}lt=requestAnimationFrame(en)}function q(){K||(i===3&&lt===null?lt=requestAnimationFrame(en):i!==3&&dt())}function J(e){let t=Number(e);(t===1||t===2||t===3)&&(i=t,[1,2,3].forEach(e=>{x[e].hidden=e!==i}),v.querySelectorAll(`[data-rend]`).forEach(e=>{e.setAttribute(`aria-selected`,String(Number(e.dataset.rend)===i))}),q())}function Y(e){let t=e.searchQuery.trim(),n=e.filteredTracks,r=`${l}|${t}|${e.currentIndex}|${n.map(e=>e.id).join(`,`)}`;if(r===g){let t=ce.querySelector(`.mt-mini-bars`);t&&t.classList.toggle(`is-paused`,!e.isPlaying);return}if(g=r,!n.length){ce.innerHTML=`<div class="mt-empty-state">no matching tracks.</div>`;return}let i=e.track?e.track.id:``,a=``;if(l===`artists`){let t=[...n].sort((e,t)=>e.artist.localeCompare(t.artist)),r=``;for(let n of t){let t=(n.artist[0]||`#`).toLowerCase();t!==r&&(r=t,a+=`
            <div class="mt-letter-marker">
              <span class="mt-letter-tile" aria-hidden="true">${t}</span>
              <span class="mt-letter-artist">${n.artist}</span>
            </div>`);let o=e.tracks.findIndex(e=>e.id===n.id),s=n.id===i;a+=X(n,o,n.number,s,e.isPlaying)}}else if(l===`queue`){let t=[];for(let r=0;r<e.tracks.length;r++){let i=(e.currentIndex+r)%e.tracks.length,a=e.tracks[i];n.some(e=>e.id===a.id)&&t.push({trk:a,origIdx:i,pos:r===0?`NOW`:`+${r}`})}for(let n of t){let t=n.trk.id===i;a+=X(n.trk,n.origIdx,n.pos,t,e.isPlaying)}}else for(let t of n){let n=e.tracks.findIndex(e=>e.id===t.id),r=t.id===i;a+=X(t,n,t.number,r,e.isPlaying)}ce.innerHTML=a}function X(e,t,n,r,i){return`
      <button type="button" class="mt-track-row mt-press-nudge${r?` is-current`:``}" data-track-idx="${t}" role="listitem" aria-current="${r?`true`:`false`}">
        <span class="mt-track-num">${n}</span>
        <span class="mt-track-main">
          <span class="mt-track-title">${e.title}</span>
          <span class="mt-track-sub">${e.artist} · ${e.album}</span>
        </span>
        <span class="mt-track-right">
          ${r?`<span class="mt-mini-bars${i?``:` is-paused`}" aria-hidden="true"><span></span><span></span><span></span></span>`:``}
          <span class="mt-track-dur">${a(e.durationSec)}</span>
        </span>
      </button>`}function tn(t){if(K)return;t.rendition!==f&&(f=t.rendition,J(t.rendition)),t.themeMode!==p&&(p=t.themeMode,o=t.themeMode,e.dataset.mode=o===`light`?`light`:`dark`),t.simulatedState!==m&&(m=t.simulatedState,s=t.simulatedState,e.dataset.sim=s);let n=t.track;if(!n)return;y.style.opacity=t.isPlaying?`1`:`0.18`,b&&(b.textContent=n.format),n.id!==h&&(h=n.id,C.innerHTML=function(e){return`<svg class="mt-cover-svg" viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${[`<rect x="0" y="0" width="120" height="120" fill="rgba(0,0,0,0.22)"/>
     <rect x="120" y="0" width="120" height="80" fill="rgba(255,255,255,0.16)"/>
     <rect x="120" y="80" width="120" height="160" fill="rgba(0,0,0,0.36)"/>
     <rect x="0" y="120" width="72" height="120" fill="rgba(255,255,255,0.10)"/>
     <rect x="72" y="120" width="48" height="48" fill="rgba(255,255,255,0.88)"/>`,`<rect x="0" y="0" width="48" height="240" fill="rgba(0,0,0,0.34)"/>
     <rect x="48" y="0" width="72" height="144" fill="rgba(255,255,255,0.14)"/>
     <rect x="120" y="96" width="120" height="144" fill="rgba(0,0,0,0.24)"/>
     <rect x="120" y="0" width="48" height="96" fill="rgba(255,255,255,0.82)"/>`,`<rect x="0" y="0" width="240" height="60" fill="rgba(0,0,0,0.30)"/>
     <rect x="0" y="60" width="168" height="36" fill="rgba(255,255,255,0.85)"/>
     <rect x="0" y="96" width="240" height="72" fill="rgba(0,0,0,0.18)"/>
     <rect x="72" y="168" width="168" height="72" fill="rgba(0,0,0,0.40)"/>`,`<rect x="0" y="0" width="240" height="240" fill="rgba(0,0,0,0.18)"/>
     <rect x="24" y="24" width="192" height="192" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="12"/>
     <rect x="64" y="64" width="112" height="112" fill="rgba(0,0,0,0.32)"/>
     <rect x="96" y="96" width="48" height="48" fill="rgba(255,255,255,0.88)"/>`,`<rect x="0" y="0" width="144" height="144" fill="rgba(0,0,0,0.28)"/>
     <rect x="144" y="0" width="96" height="240" fill="rgba(0,0,0,0.42)"/>
     <rect x="0" y="144" width="144" height="32" fill="rgba(255,255,255,0.84)"/>
     <rect x="144" y="144" width="48" height="96" fill="rgba(255,255,255,0.18)"/>`,`<rect x="0" y="0" width="80" height="80" fill="rgba(255,255,255,0.84)"/>
     <rect x="80" y="80" width="80" height="80" fill="rgba(0,0,0,0.32)"/>
     <rect x="160" y="160" width="80" height="80" fill="rgba(0,0,0,0.48)"/>
     <rect x="80" y="0" width="160" height="80" fill="rgba(0,0,0,0.18)"/>
     <rect x="0" y="160" width="160" height="80" fill="rgba(255,255,255,0.12)"/>`][(parseInt(e.number,10)||1)%6]}
  </svg>`}(n),w.textContent=n.number,k.textContent=`${n.bpm} BPM`,A.textContent=n.artist,j.textContent=n.title,M.textContent=n.album,N.textContent=n.format,P.textContent=n.bitrate,F.textContent=`${n.key} · ${n.bpm} BPM`,ee.textContent=a(n.durationSec)),T.textContent=d?`${n.key} · ${n.format}`:`zune live tile`;let r=Math.max(0,Math.min(100,t.progress*100));L.style.width=`${r.toFixed(2)}%`,R.style.left=`${r.toFixed(2)}%`,I.setAttribute(`aria-valuenow`,String(Math.round(r))),z.textContent=a(t.elapsedSec),_!==t.isPlaying&&(_=t.isPlaying,B.innerHTML=t.isPlaying?D():`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="7,4 20,12 7,20"/>
  </svg>`,B.setAttribute(`aria-label`,t.isPlaying?`Pause`:`Play`),ie.textContent=t.isPlaying?`pause`:`play`),te.textContent=`shuffle: ${t.shuffle?`on`:`off`}`,te.setAttribute(`aria-pressed`,String(t.shuffle)),H.textContent=t.shuffle?`on`:`off`,ne.textContent=`repeat: ${t.repeat}`,ne.setAttribute(`aria-pressed`,String(t.repeat!==`off`)),oe.textContent=t.repeat,re.textContent=`synth: ${t.audioEnabled?`on`:`off`}`,re.setAttribute(`aria-pressed`,String(t.audioEnabled)),document.activeElement!==W&&W.value!==t.searchQuery&&(W.value=t.searchQuery),se.style.visibility=t.searchQuery?`visible`:`hidden`,Y(t),ue.textContent=t.audioEnabled?`LIVE WEB AUDIO FFT · ${n.format}`:`TEMPO-LOCKED FFT · ${n.bpm} BPM`,de.forEach((e,n)=>{let r=t.eq[n]??0,i=(r+12)/24*100;document.activeElement!==e&&(e.value=String(r)),e.style.setProperty(`--mt-fill-pct`,`${i.toFixed(1)}%`);let a=r>0?`+`:``;et[n].textContent=`${a}${r.toFixed(1)} dB`});let i=(t.filterCutoff-.05)/.95*100;document.activeElement!==G&&(G.value=String(t.filterCutoff)),G.style.setProperty(`--mt-fill-pct`,`${i.toFixed(1)}%`);let c=Math.round(220+t.filterCutoff**2*5800);tt.textContent=c>=1e3?`${(c/1e3).toFixed(1)} kHz`:`${c} Hz`;let l=Math.round(t.volume*100);document.activeElement!==nt&&(nt.value=String(t.volume)),nt.style.setProperty(`--mt-fill-pct`,`${l}%`),rt.textContent=`${l}%`,it.forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.route===t.outputRoute))}),ot.setAttribute(`aria-checked`,String(t.audioEnabled)),st.textContent=t.audioEnabled?`synth on`:`synth off`}v.querySelectorAll(`[data-rend]`).forEach(e=>{e.addEventListener(`click`,()=>{J(Number(e.dataset.rend))})});let Z=()=>{d=!d,tn(t.getState())};S.addEventListener(`click`,Z),S.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),Z())});let Q=!1,nn=e=>{let n=I.getBoundingClientRect();if(!n.width)return;let r=Math.max(0,Math.min(1,(e-n.left)/n.width));t.seekRatio(r)};I.addEventListener(`pointerdown`,e=>{Q=!0,I.setPointerCapture(e.pointerId),nn(e.clientX)}),I.addEventListener(`pointermove`,e=>{Q&&nn(e.clientX)}),I.addEventListener(`pointerup`,e=>{if(Q){Q=!1;try{I.releasePointerCapture(e.pointerId)}catch{}}}),I.addEventListener(`keydown`,e=>{let n=t.getState();e.key===`ArrowRight`?(e.preventDefault(),t.seekRatio(Math.min(1,n.progress+.05))):e.key===`ArrowLeft`&&(e.preventDefault(),t.seekRatio(Math.max(0,n.progress-.05)))}),v.querySelector(`[data-action="prev"]`).addEventListener(`click`,()=>t.prev()),B.addEventListener(`click`,()=>t.togglePlay()),v.querySelector(`[data-action="next"]`).addEventListener(`click`,()=>t.next()),te.addEventListener(`click`,()=>t.toggleShuffle()),ne.addEventListener(`click`,()=>t.cycleRepeat()),re.addEventListener(`click`,()=>t.toggleAudioSynth()),V.addEventListener(`click`,()=>{u=!u,ae.classList.toggle(`is-expanded`,u),V.setAttribute(`aria-expanded`,String(u))}),v.querySelector(`[data-action="menu-shuffle"]`).addEventListener(`click`,()=>t.toggleShuffle()),v.querySelector(`[data-action="menu-repeat"]`).addEventListener(`click`,()=>t.cycleRepeat()),v.querySelector(`[data-action="menu-accent"]`).addEventListener(`click`,()=>{ct(E[(E.findIndex(e=>e.id===c)+1)%E.length].id)}),v.querySelectorAll(`[data-lib-pivot]`).forEach(e=>{e.addEventListener(`click`,()=>{l=e.dataset.libPivot,v.querySelectorAll(`[data-lib-pivot]`).forEach(e=>{e.setAttribute(`aria-selected`,String(e.dataset.libPivot===l))}),Y(t.getState())})}),W.addEventListener(`input`,()=>{t.setSearch(W.value)}),se.addEventListener(`click`,()=>{t.setSearch(``),W.value=``,W.focus()}),ce.addEventListener(`click`,e=>{let n=e.target.closest(`[data-track-idx]`);if(!n)return;let r=Number(n.dataset.trackIdx);Number.isNaN(r)||t.selectTrack(r)}),de.forEach(e=>{let n=Number(e.dataset.eqBand);e.addEventListener(`input`,()=>{t.setEqBand(n,Number(e.value))})}),G.addEventListener(`input`,()=>{t.setFilterCutoff(Number(G.value))}),nt.addEventListener(`input`,()=>{t.setVolume(Number(nt.value))}),it.forEach(e=>{e.addEventListener(`click`,()=>{t.setOutputRoute(e.dataset.route)})}),at.forEach(e=>{e.addEventListener(`click`,()=>{ct(e.dataset.accentPick)})}),ot.addEventListener(`click`,()=>{t.toggleAudioSynth()}),ct(c);let rn=t.subscribe(tn);return q(),{setRendition(e){J(e)},setMode(t){o=t===`light`?`light`:`dark`,e.dataset.mode=o},setSimulatedState(t){[`rest`,`focus`,`active`,`alert`].includes(t)&&(s=t,e.dataset.sim=s)},destroy(){K=!0,dt(),rn(),e.innerHTML=``}}}},{...k,mountPrimitives:function(e,{mode:t}={}){if(!e)return;e.setAttribute(`data-lang`,`antigravity`),t===`dark`||t===`light`?e.setAttribute(`data-mode`,t):e.getAttribute(`data-mode`)||e.setAttribute(`data-mode`,k.defaultMode);let n=.65,r=!0,i=68,a=`deck.ui`,o=!1;e.innerHTML=``;let s=document.createElement(`div`);s.className=`ag-prim-root`;let c=document.createElement(`div`);c.className=`ag-prim-section`,c.innerHTML=`
    <div class="ag-prim-label"><span>IDE File Tabs</span><span class="ag-prim-tab-echo">deck.ui</span></div>
  `;let l=document.createElement(`div`);l.className=`ag-prim-tabs ag-latent-surface`,l.setAttribute(`role`,`tablist`);let u=[`deck.ui`,`signal.dsp`,`tokens.css`].map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`ag-prim-tab`,t.setAttribute(`role`,`tab`),t.setAttribute(`aria-selected`,String(e===a)),t.textContent=e,t.addEventListener(`click`,()=>{a=e,u.forEach(e=>e.setAttribute(`aria-selected`,String(e.textContent===a)));let t=c.querySelector(`.ag-prim-tab-echo`);t&&(t.textContent=a)}),l.appendChild(t),t});c.appendChild(l),s.appendChild(c);let d=document.createElement(`div`);d.className=`ag-prim-section`;let f=document.createElement(`div`);f.className=`ag-prim-label`;let p=document.createElement(`span`);p.textContent=`IDLE`,f.innerHTML=`<span>Actions · Hover for Specular Edge</span>`,f.appendChild(p);let m=document.createElement(`div`);m.className=`ag-prim-row`;let h=(e,t,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`ag-btn ${t}`.trim(),r.textContent=e,r.addEventListener(`click`,()=>{p.textContent=n}),r};m.appendChild(h(`Apply Signal`,`ag-btn-primary`,`APPLIED`)),m.appendChild(h(`Inspect`,``,`INSPECTED`)),m.appendChild(h(`Flush Bus`,`ag-btn-danger`,`FLUSHED`)),d.appendChild(f),d.appendChild(m),s.appendChild(d);let g=document.createElement(`div`);g.className=`ag-prim-section ag-latent-surface`,g.style.padding=`8px 9px`;let _=document.createElement(`div`);_.className=`ag-prim-label`;let v=document.createElement(`span`);v.textContent=`Latent Materiality`;let y=document.createElement(`div`);y.style.display=`inline-flex`,y.style.alignItems=`center`,y.style.gap=`7px`;let b=document.createElement(`span`);b.textContent=`65%`;let x=document.createElement(`button`);x.type=`button`,x.className=`ag-switch`,x.setAttribute(`role`,`switch`),x.setAttribute(`aria-checked`,`true`),x.setAttribute(`aria-label`,`Toggle latent materiality`),y.appendChild(b),y.appendChild(x),_.appendChild(v),_.appendChild(y);let S=document.createElement(`input`);S.type=`range`,S.className=`ag-range`,S.min=`0`,S.max=`100`,S.value=`65`,S.setAttribute(`aria-label`,`Latent materiality intensity`);let C=()=>{let t=r?n:0;e.style.setProperty(`--ag-materiality`,t.toFixed(2)),b.textContent=`${Math.round(t*100)}%`};x.addEventListener(`click`,()=>{r=!r,x.setAttribute(`aria-checked`,String(r)),C()}),S.addEventListener(`input`,()=>{n=Number(S.value)/100,!r&&n>0&&(r=!0,x.setAttribute(`aria-checked`,`true`)),C()}),g.appendChild(_),g.appendChild(S),s.appendChild(g);let w=document.createElement(`div`);w.className=`ag-prim-section`;let T=document.createElement(`div`);T.className=`ag-prim-label`;let E=document.createElement(`span`);E.textContent=`0 CHARS`,T.innerHTML=`<span>Command Input</span>`,T.appendChild(E);let D=document.createElement(`div`);D.className=`ag-cmd-wrap`;let O=document.createElement(`span`);O.className=`ag-cmd-caret`,O.textContent=`>`;let A=document.createElement(`input`);A.type=`text`,A.className=`ag-cmd-input`,A.placeholder=`run token.sync --latent...`,A.setAttribute(`aria-label`,`Antigravity command input`),A.addEventListener(`input`,()=>{E.textContent=`${A.value.length} CHARS`}),D.appendChild(O),D.appendChild(A),w.appendChild(T),w.appendChild(D),s.appendChild(w);let j=document.createElement(`div`);j.className=`ag-prim-section`;let M=document.createElement(`div`);M.className=`ag-prim-row`,M.innerHTML=`
    <span class="ag-pill"><span class="ag-dot ag-dot-accent"></span>48KHZ LOCK</span>
    <span class="ag-pill"><span class="ag-dot ag-dot-ok"></span>SYNC</span>
    <span class="ag-pill"><span class="ag-dot ag-dot-warn"></span>LATENT</span>
  `;let N=document.createElement(`div`);N.className=`ag-prim-label`;let P=document.createElement(`span`);P.textContent=`${i}%`,N.innerHTML=`<span>Telemetry Meter (Click to Scrub)</span>`,N.appendChild(P);let F=document.createElement(`div`);F.className=`ag-meter-track`;let I=document.createElement(`div`);I.className=`ag-meter-fill`,I.style.width=`${i}%`,F.appendChild(I),F.addEventListener(`click`,e=>{let t=F.getBoundingClientRect(),n=Math.max(0,Math.min(1,(e.clientX-t.left)/Math.max(1,t.width)));i=Math.round(n*100),I.style.width=`${i}%`,P.textContent=`${i}%`}),j.appendChild(M),j.appendChild(N),j.appendChild(F),s.appendChild(j);let L=document.createElement(`div`);L.className=`ag-diag-banner`;let R=document.createElement(`span`);R.textContent=`DIAG · Clock drift 0.02ms · Hairline locked`;let z=document.createElement(`button`);z.type=`button`,z.className=`ag-btn`,z.style.padding=`3px 6px`,z.style.fontSize=`9.5px`,z.textContent=`Ack`,z.addEventListener(`click`,()=>{o=!o,R.textContent=o?`DIAG · Acknowledged · Surface nominal`:`DIAG · Clock drift 0.02ms · Hairline locked`,z.textContent=o?`Reset`:`Ack`}),L.appendChild(R),L.appendChild(z),s.appendChild(L),e.appendChild(s),C()},mountMusicMockup:function(e,t,n={}){if(!e||!t)return{setRendition(){},setMode(){},setSimulatedState(){},destroy(){}};let r=t.getState(),i=n.mode||r.themeMode||`dark`,o=n.rendition||r.rendition||1,s=r.simulatedState||`rest`,c=`preview`,l=r.rendition,u=``,d=!1,f=0,p=n.showRenditionTabs!==!1,m={preset:`native`,radius:M.native.radius,density:M.native.density,materiality:M.native.materiality,accent:null,fontStack:M.native.fontStack,motionMs:M.native.motionMs,extraVars:{}};e.setAttribute(`data-lang`,`antigravity`),e.setAttribute(`data-mode`,i),e.setAttribute(`data-sim`,s),e.innerHTML=``;let h=document.createElement(`div`);h.className=`ag-wb`;let g=document.createElement(`div`);g.className=`ag-ide-bar`;let _=document.createElement(`div`);_.className=`ag-ide-tabs`,_.setAttribute(`role`,`tablist`);let v=[{id:`preview`,label:`preview`},{id:`mixer`,label:`mixer.ui`},{id:`tokens`,label:`tokens.css`}],y={};v.forEach(({id:e,label:t})=>{let n=document.createElement(`button`);n.type=`button`,n.className=`ag-ide-tab`,n.setAttribute(`role`,`tab`),n.setAttribute(`aria-selected`,String(e===c)),n.innerHTML=`<span class="ag-ide-tab-dot"></span><span>${t}</span>`,n.addEventListener(`click`,()=>ts(e)),y[e]=n,_.appendChild(n)});let b=document.createElement(`div`);b.className=`ag-ide-presets`;let x=document.createElement(`button`);x.type=`button`,x.className=`ag-preset-pill`,x.textContent=`Native IDE`,x.setAttribute(`aria-pressed`,`true`),x.addEventListener(`click`,()=>uo(`native`));let S=document.createElement(`button`);S.type=`button`,S.className=`ag-preset-pill`,S.textContent=`Future-Past`,S.setAttribute(`aria-pressed`,`false`),S.addEventListener(`click`,()=>uo(`future-past`)),b.appendChild(x),b.appendChild(S),g.appendChild(_),g.appendChild(b),h.appendChild(g);let C=document.createElement(`div`);C.className=`ag-rend-bar`,p||C.classList.add(`ag-hidden`);let w=document.createElement(`div`);w.className=`ag-rend-pills`,w.setAttribute(`role`,`tablist`);let T=[{id:1,label:`01 Deck`},{id:2,label:`02 Queue`},{id:3,label:`03 Signal`}],E={};T.forEach(({id:e,label:t})=>{let n=document.createElement(`button`);n.type=`button`,n.className=`ag-rend-btn`,n.setAttribute(`role`,`tab`),n.setAttribute(`aria-selected`,String(e===o)),n.textContent=t,n.addEventListener(`click`,()=>{o=e,ns()}),E[e]=n,w.appendChild(n)});let D=document.createElement(`span`);D.className=`ag-rend-meta`,D.textContent=`TRK 01/06`,C.appendChild(w),C.appendChild(D),h.appendChild(C);let O=document.createElement(`div`);O.className=`ag-wb-body`,h.appendChild(O);let k=document.createElement(`div`);k.className=`ag-pane`;let P=document.createElement(`div`);P.className=`ag-deck-header`;let F=document.createElement(`span`);F.className=`ag-deck-format`;let I=document.createElement(`span`);I.className=`ag-dot ag-dot-accent`;let L=document.createElement(`span`);F.appendChild(I),F.appendChild(L);let R=document.createElement(`button`);R.type=`button`,R.className=`ag-preset-pill`,R.textContent=`AUDIO OFF`,R.setAttribute(`aria-pressed`,`false`),R.addEventListener(`click`,()=>t.toggleAudioSynth()),P.appendChild(F),P.appendChild(R),k.appendChild(P);let z=document.createElement(`div`);z.className=`ag-deck-stage ag-latent-surface`;let ee=document.createElement(`div`);ee.className=`ag-art-well`;let te=2*Math.PI*22;ee.innerHTML=`
    <svg class="ag-art-svg" viewBox="0 0 56 56" aria-hidden="true">
      <circle class="ag-art-ring" cx="28" cy="28" r="22"></circle>
      <circle class="ag-art-ring" cx="28" cy="28" r="14" stroke-dasharray="2 3"></circle>
      <circle class="ag-art-arc" cx="28" cy="28" r="22"
        stroke-dasharray="${te.toFixed(2)}"
        stroke-dashoffset="${te.toFixed(2)}"
        transform="rotate(-90 28 28)"></circle>
      <rect class="ag-art-core" x="26" y="26" width="4" height="4" rx="0.5"></rect>
    </svg>
    <span class="ag-art-glyph">01</span>
  `;let ne=ee.querySelector(`.ag-art-arc`),re=ee.querySelector(`.ag-art-glyph`),B=document.createElement(`div`);B.className=`ag-track-meta`;let ie=document.createElement(`div`);ie.className=`ag-track-kicker`;let ae=document.createElement(`h4`);ae.className=`ag-track-title`;let V=document.createElement(`div`);V.className=`ag-track-artist`;let H=document.createElement(`div`);H.className=`ag-telemetry-strip`,B.appendChild(ie),B.appendChild(ae),B.appendChild(V),B.appendChild(H),z.appendChild(ee),z.appendChild(B),k.appendChild(z);let oe=document.createElement(`div`);oe.className=`ag-scrub-block`;let U=document.createElement(`div`);U.className=`ag-scrub-bar`,U.setAttribute(`role`,`slider`),U.setAttribute(`aria-label`,`Seek playback position`),U.setAttribute(`tabindex`,`0`);let W=document.createElement(`div`);W.className=`ag-scrub-rail`;let se=document.createElement(`div`);se.className=`ag-scrub-fill`,W.appendChild(se);let ce=document.createElement(`div`);ce.className=`ag-scrub-head`,U.appendChild(W),U.appendChild(ce);let le=!1,ue=e=>{let n=U.getBoundingClientRect(),r=Math.max(0,Math.min(1,(e-n.left)/Math.max(1,n.width)));t.seekRatio(r)};U.addEventListener(`pointerdown`,e=>{le=!0,U.setPointerCapture?.(e.pointerId),ue(e.clientX)}),U.addEventListener(`pointermove`,e=>{le&&ue(e.clientX)}),U.addEventListener(`pointerup`,e=>{le=!1,U.releasePointerCapture?.(e.pointerId)}),U.addEventListener(`keydown`,e=>{let n=t.getState();e.key===`ArrowRight`?(e.preventDefault(),t.seekRatio(n.progress+.05)):e.key===`ArrowLeft`&&(e.preventDefault(),t.seekRatio(n.progress-.05))});let de=document.createElement(`div`);de.className=`ag-scrub-times`;let et=document.createElement(`span`),G=document.createElement(`span`);de.appendChild(et),de.appendChild(G),oe.appendChild(U),oe.appendChild(de),k.appendChild(oe);let tt=document.createElement(`div`);tt.className=`ag-transport`;let nt=document.createElement(`button`);nt.type=`button`,nt.className=`ag-tbtn`,nt.textContent=`SHF`,nt.title=`Toggle Shuffle`,nt.addEventListener(`click`,()=>t.toggleShuffle());let rt=document.createElement(`div`);rt.className=`ag-transport-main`;let it=document.createElement(`button`);it.type=`button`,it.className=`ag-tbtn`,it.textContent=`|◀`,it.setAttribute(`aria-label`,`Previous track`),it.addEventListener(`click`,()=>t.prev());let at=document.createElement(`button`);at.type=`button`,at.className=`ag-tbtn ag-tbtn-play`,at.textContent=`❚❚ PAUSE`,at.addEventListener(`click`,()=>t.togglePlay());let ot=document.createElement(`button`);ot.type=`button`,ot.className=`ag-tbtn`,ot.textContent=`▶|`,ot.setAttribute(`aria-label`,`Next track`),ot.addEventListener(`click`,()=>t.next()),rt.appendChild(it),rt.appendChild(at),rt.appendChild(ot);let st=document.createElement(`button`);st.type=`button`,st.className=`ag-tbtn`,st.textContent=`RPT`,st.title=`Cycle Repeat Mode`,st.addEventListener(`click`,()=>t.cycleRepeat()),tt.appendChild(nt),tt.appendChild(rt),tt.appendChild(st),k.appendChild(tt);let ct=document.createElement(`div`);ct.className=`ag-vol-row`;let lt=document.createElement(`span`);lt.className=`ag-vol-label`,lt.textContent=`VOL`;let K=document.createElement(`input`);K.type=`range`,K.className=`ag-range`,K.min=`0`,K.max=`100`,K.value=String(Math.round(r.volume*100)),K.setAttribute(`aria-label`,`Output volume`),K.addEventListener(`input`,()=>{t.setVolume(Number(K.value)/100)});let ut=document.createElement(`span`);ut.className=`ag-vol-val`,ct.appendChild(lt),ct.appendChild(K),ct.appendChild(ut),k.appendChild(ct),O.appendChild(k);let dt=document.createElement(`div`);dt.className=`ag-pane ag-hidden`;let en=document.createElement(`div`);en.className=`ag-exp-search`;let q=document.createElement(`div`);q.className=`ag-cmd-wrap`,q.style.flex=`1`;let J=document.createElement(`span`);J.className=`ag-cmd-caret`,J.textContent=`>`;let Y=document.createElement(`input`);Y.type=`text`,Y.className=`ag-cmd-input`,Y.placeholder=`filter tracks, artist, tag...`,Y.value=r.searchQuery||``,Y.setAttribute(`aria-label`,`Filter music library`),Y.addEventListener(`input`,()=>{t.setSearch(Y.value)});let X=document.createElement(`button`);X.type=`button`,X.className=`ag-preset-pill ag-hidden`,X.textContent=`×`,X.title=`Clear filter`,X.addEventListener(`click`,()=>{Y.value=``,t.setSearch(``),Y.focus()}),q.appendChild(J),q.appendChild(Y),q.appendChild(X);let tn=document.createElement(`span`);tn.className=`ag-exp-count`,tn.textContent=`6/6`,en.appendChild(q),en.appendChild(tn),dt.appendChild(en);let Z=document.createElement(`div`);Z.className=`ag-exp-list`,dt.appendChild(Z),O.appendChild(dt);let Q=document.createElement(`div`);Q.className=`ag-pane ag-hidden`;let nn=document.createElement(`div`);nn.className=`ag-scope-well`;let rn=document.createElement(`canvas`);rn.className=`ag-scope-canvas`;let an=document.createElement(`div`);an.className=`ag-scope-overlay`;let on=document.createElement(`span`);on.textContent=`FFT · 20 BIN`;let sn=document.createElement(`span`);sn.textContent=`LPF 3.6 kHz`,an.appendChild(on),an.appendChild(sn),nn.appendChild(rn),nn.appendChild(an),Q.appendChild(nn);let cn=document.createElement(`div`);cn.className=`ag-eq-grid`;let ln=[],un=[];r.eqBands.forEach((e,n)=>{let i=document.createElement(`div`);i.className=`ag-eq-col`;let a=document.createElement(`span`);a.className=`ag-eq-db`,a.textContent=`+0.0`;let o=document.createElement(`div`);o.className=`ag-eq-slider-box`;let s=document.createElement(`input`);s.type=`range`,s.className=`ag-eq-vrange`,s.min=`-12`,s.max=`12`,s.step=`0.5`,s.value=String(r.eq[n]??0),s.setAttribute(`aria-label`,`${e.label} EQ gain`),s.addEventListener(`input`,()=>{t.setEqBand(n,Number(s.value))}),o.appendChild(s);let c=document.createElement(`span`);c.className=`ag-eq-hz`,c.textContent=e.short,i.appendChild(a),i.appendChild(o),i.appendChild(c),cn.appendChild(i),ln.push(s),un.push(a)}),Q.appendChild(cn);let dn=document.createElement(`div`);dn.className=`ag-cutoff-row`;let er=document.createElement(`span`);er.className=`ag-vol-label`,er.textContent=`LPF`;let tr=document.createElement(`input`);tr.type=`range`,tr.className=`ag-range`,tr.min=`5`,tr.max=`100`,tr.value=String(Math.round(r.filterCutoff*100)),tr.setAttribute(`aria-label`,`Low-pass filter cutoff`),tr.addEventListener(`input`,()=>{t.setFilterCutoff(Number(tr.value)/100)});let nr=document.createElement(`button`);nr.type=`button`,nr.className=`ag-preset-pill`,nr.textContent=`FLAT`,nr.title=`Reset all EQ bands to 0 dB`,nr.addEventListener(`click`,()=>{for(let e=0;e<5;e++)t.setEqBand(e,0)}),dn.appendChild(er),dn.appendChild(tr),dn.appendChild(nr),Q.appendChild(dn);let rr=document.createElement(`div`);rr.className=`ag-route-tabs`,rr.setAttribute(`role`,`tablist`);let ir={};r.outputRoutes.forEach(e=>{let n=document.createElement(`button`);n.type=`button`,n.className=`ag-route-btn`,n.setAttribute(`role`,`tab`),n.setAttribute(`aria-selected`,String(e.id===r.outputRoute)),n.textContent=e.short,n.title=e.label,n.addEventListener(`click`,()=>t.setOutputRoute(e.id)),ir[e.id]=n,rr.appendChild(n)}),Q.appendChild(rr),O.appendChild(Q);let ar=document.createElement(`div`);ar.className=`ag-pane ag-hidden`;let or=document.createElement(`div`);or.className=`ag-mixer-presets`;let sr={};Object.values(M).forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`ag-mx-preset`,t.textContent=e.label,t.setAttribute(`aria-pressed`,String(e.id===m.preset)),t.addEventListener(`click`,()=>uo(e.id)),sr[e.id]=t,or.appendChild(t)}),ar.appendChild(or);let cr=document.createElement(`div`);cr.className=`ag-mx-grid`;let lr=(e,t)=>{let n=document.createElement(`div`);n.className=`ag-mx-control`;let r=document.createElement(`div`);r.className=`ag-mx-head`;let i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`span`);return a.className=`ag-mx-val`,a.textContent=t,r.appendChild(i),r.appendChild(a),n.appendChild(r),{card:n,val:a}},{card:ur,val:dr}=lr(`Corner Geometry`,`2px`),ei=document.createElement(`input`);ei.type=`range`,ei.className=`ag-range`,ei.min=`0`,ei.max=`24`,ei.step=`1`,ei.value=String(m.radius),ei.setAttribute(`aria-label`,`Corner radius pixels`),ei.addEventListener(`input`,()=>{m.preset=`custom`,m.radius=Number(ei.value),lo({syncEditor:!0})}),ur.appendChild(ei),cr.appendChild(ur);let{card:ti,val:ni}=lr(`Density (suckless → Metro)`,`45% · IDE`),ri=document.createElement(`input`);ri.type=`range`,ri.className=`ag-range`,ri.min=`0`,ri.max=`100`,ri.step=`1`,ri.value=String(Math.round(m.density*100)),ri.setAttribute(`aria-label`,`Information density`),ri.addEventListener(`input`,()=>{m.preset=`custom`,m.density=Number(ri.value)/100,lo({syncEditor:!0})}),ti.appendChild(ri),cr.appendChild(ti);let{card:ii,val:ai}=lr(`Latent Materiality Dial`,`65%`),oi=document.createElement(`input`);oi.type=`range`,oi.className=`ag-range`,oi.min=`0`,oi.max=`100`,oi.step=`1`,oi.value=String(Math.round(m.materiality*100)),oi.setAttribute(`aria-label`,`Latent materiality depth`),oi.addEventListener(`input`,()=>{m.preset=`custom`,m.materiality=Number(oi.value)/100,lo({syncEditor:!0})}),ii.appendChild(oi),cr.appendChild(ii);let{card:si,val:ci}=lr(`Accent Signal`,N(i)),li=document.createElement(`div`);li.className=`ag-swatch-row`;let ui={};j.forEach(({hex:e,name:t})=>{let n=document.createElement(`button`);n.type=`button`,n.className=`ag-swatch`,n.style.backgroundColor=e,n.title=`${t} (${e})`,n.setAttribute(`aria-label`,`${t} ${e}`),n.setAttribute(`aria-pressed`,`false`),n.addEventListener(`click`,()=>{m.preset=`custom`,m.accent=e,lo({syncEditor:!0})}),ui[e.toUpperCase()]=n,li.appendChild(n)}),si.appendChild(li),cr.appendChild(si);let{card:di,val:ea}=lr(`Typography Stack`,`Inter + Geist Mono`),ta=document.createElement(`select`);ta.className=`ag-select`,ta.setAttribute(`aria-label`,`Typography stack`),Object.entries(A).forEach(([e,t])=>{let n=document.createElement(`option`);n.value=e,n.textContent=t.label,ta.appendChild(n)}),ta.value=m.fontStack,ta.addEventListener(`change`,()=>{m.preset=`custom`,m.fontStack=ta.value,lo({syncEditor:!0})}),di.appendChild(ta),cr.appendChild(di);let{card:na,val:ra}=lr(`Motion Physics`,`140ms`),ia=document.createElement(`div`);ia.className=`ag-seg-row`;let aa={};[{ms:0,label:`0ms Snap`},{ms:140,label:`140ms IDE`},{ms:280,label:`280ms Fluid`}].forEach(({ms:e,label:t})=>{let n=document.createElement(`button`);n.type=`button`,n.className=`ag-seg-btn`,n.textContent=t,n.setAttribute(`aria-pressed`,String(e===m.motionMs)),n.addEventListener(`click`,()=>{m.preset=`custom`,m.motionMs=e,lo({syncEditor:!0})}),aa[e]=n,ia.appendChild(n)}),na.appendChild(ia),cr.appendChild(na),ar.appendChild(cr);let oa=document.createElement(`div`);oa.className=`ag-mx-preview-chip ag-latent-surface`,oa.innerHTML=`
    <span>Hover to inspect latent specular chamfer</span>
    <button type="button" class="ag-btn ag-btn-primary" style="padding:4px 8px;font-size:10px;">Preview Deck →</button>
  `,oa.querySelector(`button`).addEventListener(`click`,()=>ts(`preview`)),ar.appendChild(oa),O.appendChild(ar);let sa=document.createElement(`div`);sa.className=`ag-pane ag-hidden`;let ca=document.createElement(`div`);ca.className=`ag-ed-bar`;let la=document.createElement(`span`);la.textContent=`antigravity/tokens.css · LIVE`;let ua=document.createElement(`span`);ua.className=`ag-ed-status`,ua.textContent=`SYNCED`,ca.appendChild(la),ca.appendChild(ua),sa.appendChild(ca);let $=document.createElement(`textarea`);$.className=`ag-ed-textarea`,$.spellcheck=!1,$.setAttribute(`aria-label`,`Live Antigravity CSS tokens editor`),$.addEventListener(`input`,()=>{ua.textContent=`MODIFIED`}),$.addEventListener(`keydown`,e=>{if(e.key===`Tab`){e.preventDefault();let t=$.selectionStart,n=$.selectionEnd,r=$.value;$.value=`${r.slice(0,t)}  ${r.slice(n)}`,$.selectionStart=$.selectionEnd=t+2}else(e.metaKey||e.ctrlKey)&&e.key===`Enter`&&(e.preventDefault(),es())}),sa.appendChild($);let da=document.createElement(`div`);da.className=`ag-ed-actions`;let eo=document.createElement(`button`);eo.type=`button`,eo.className=`ag-btn ag-btn-primary`,eo.textContent=`Apply`,eo.addEventListener(`click`,()=>es());let to=document.createElement(`button`);to.type=`button`,to.className=`ag-btn`,to.textContent=`Copy CSS`,to.addEventListener(`click`,()=>function(){let e=$.value||co(),t=()=>{let e=to.textContent;to.textContent=`Copied ✓`,setTimeout(()=>{d||(to.textContent=e)},1300)};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e).then(t).catch(()=>{$.select(),document.execCommand?.(`copy`),t()}):($.select(),document.execCommand?.(`copy`),t())}());let no=document.createElement(`button`);no.type=`button`,no.className=`ag-btn`,no.textContent=`Export tokens.json`,no.addEventListener(`click`,()=>function(){let e=A[m.fontStack]||A[`inter-geist`],t={$schema:`https://antigravity.ide/schemas/design-tokens.v1.json`,designLanguage:`antigravity`,preset:m.preset,mode:i,tokens:{geometry:{radius:`${m.radius}px`,density:Number(m.density.toFixed(2))},materiality:{latentDepth:Number(m.materiality.toFixed(2))},color:{accent:so(),ground:i===`light`?`#F7F8FA`:`#0D0F12`,surface:i===`light`?`#FFFFFF`:`#14171C`,ink:i===`light`?`#111418`:`#EDF1F7`},typography:{ui:e.ui,mono:e.mono,display:e.display},motion:{duration:`${m.motionMs}ms`,easing:`cubic-bezier(0.2, 0.8, 0.2, 1)`},custom:{...m.extraVars}}},n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=URL.createObjectURL(n),a=document.createElement(`a`);a.href=r,a.download=`antigravity-tokens-${m.preset}.json`,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3);let o=no.textContent;no.textContent=`Exported ✓`,setTimeout(()=>{d||(no.textContent=o)},1300)}());let ro=document.createElement(`button`);ro.type=`button`,ro.className=`ag-btn`,ro.textContent=`Reset`,ro.addEventListener(`click`,()=>{m.extraVars={},uo(`native`),ua.textContent=`RESET ✓`}),da.appendChild(eo),da.appendChild(to),da.appendChild(no),da.appendChild(ro),sa.appendChild(da),O.appendChild(sa);let io=document.createElement(`div`);io.className=`ag-status-footer`;let ao=document.createElement(`span`);ao.className=`ag-status-left`;let oo=document.createElement(`span`);oo.className=`ag-status-right`,io.appendChild(ao),io.appendChild(oo),h.appendChild(io),e.appendChild(h);function so(){return m.accent||N(i)}function co(){let e=A[m.fontStack]||A[`inter-geist`],t=so(),n=[`/* Antigravity Live Synthesis · Preset: ${m.preset} (${i}) */`,`[data-lang="antigravity"] {`,`  --ag-radius: ${m.radius}px;`,`  --ag-density: ${m.density.toFixed(2)};`,`  --ag-materiality: ${m.materiality.toFixed(2)};`,`  --ag-accent: ${t};`,`  --ag-font-ui: ${e.ui};`,`  --ag-font-mono: ${e.mono};`,`  --ag-font-display: ${e.display};`,`  --ag-motion-ms: ${m.motionMs}ms;`];for(let[e,t]of Object.entries(m.extraVars))n.push(`  ${e}: ${t};`);return n.push(`}`),n.join(`
`)}function lo({syncEditor:n=!0}={}){let r=A[m.fontStack]||A[`inter-geist`],i=so();e.style.setProperty(`--ag-radius`,`${m.radius}px`),e.style.setProperty(`--ag-density`,m.density.toFixed(2)),e.style.setProperty(`--ag-materiality`,m.materiality.toFixed(2)),m.accent?(e.style.setProperty(`--ag-accent`,m.accent),e.style.setProperty(`--ag-accent-ink`,function(e){if(!e||typeof e!=`string`)return`#07131B`;let t=e.replace(`#`,``).trim();if(t.length!==6)return`#07131B`;let n=parseInt(t.slice(0,2),16),r=parseInt(t.slice(2,4),16),i=parseInt(t.slice(4,6),16);return[n,r,i].some(Number.isNaN)||(.299*n+.587*r+.114*i)/255>.56?`#07131B`:`#FFFFFF`}(m.accent))):(e.style.removeProperty(`--ag-accent`),e.style.removeProperty(`--ag-accent-ink`)),e.style.setProperty(`--ag-font-ui`,r.ui),e.style.setProperty(`--ag-font-mono`,r.mono),e.style.setProperty(`--ag-font-display`,r.display),e.style.setProperty(`--ag-motion-ms`,`${m.motionMs}ms`);for(let[t,n]of Object.entries(m.extraVars))e.style.setProperty(t,n);document.activeElement!==ei&&(ei.value=String(m.radius)),dr.textContent=`${m.radius}px`;let a=Math.round(m.density*100);document.activeElement!==ri&&(ri.value=String(a)),ni.textContent=`${a}% · ${function(e){return e<=.25?`SUCKLESS`:e<=.58?`IDE`:e<=.8?`STUDIO`:`METRO`}(m.density)}`;let o=Math.round(m.materiality*100);document.activeElement!==oi&&(oi.value=String(o)),ai.textContent=`${o}%`,ci.textContent=i.toUpperCase(),Object.entries(ui).forEach(([e,t])=>{t.setAttribute(`aria-pressed`,String(e===i.toUpperCase()))}),document.activeElement!==ta&&(ta.value=m.fontStack),ea.textContent=r.label,ra.textContent=`${m.motionMs}ms`,Object.entries(aa).forEach(([e,t])=>{t.setAttribute(`aria-pressed`,String(Number(e)===m.motionMs))}),x.setAttribute(`aria-pressed`,String(m.preset===`native`)),S.setAttribute(`aria-pressed`,String(m.preset===`future-past`)),Object.entries(sr).forEach(([e,t])=>{t.setAttribute(`aria-pressed`,String(e===m.preset))}),n&&document.activeElement!==$&&($.value=co(),ua.textContent=`SYNCED`),os(t.getState())}function uo(t){let n=M[t];n&&(Object.keys(m.extraVars).forEach(t=>e.style.removeProperty(t)),m.extraVars={},m.preset=n.id,m.radius=n.radius,m.density=n.density,m.materiality=n.materiality,m.accent=n.accent,m.fontStack=n.fontStack,m.motionMs=n.motionMs,lo({syncEditor:!0}))}function es(){let t=$.value,n=/(--ag-[a-z0-9-]+)\s*:\s*([^;}\n]+);?/gi,r,i=0;for(Object.keys(m.extraVars).forEach(t=>e.style.removeProperty(t)),m.extraVars={};(r=n.exec(t))!==null;){let e=r[1].trim().toLowerCase(),t=r[2].trim();if(t){if(i++,e===`--ag-radius`){let e=parseFloat(t);Number.isNaN(e)||(m.radius=Math.max(0,Math.min(24,Math.round(e))))}else if(e===`--ag-density`){let e=parseFloat(t);Number.isNaN(e)||(m.density=Math.max(0,Math.min(1,e)))}else if(e===`--ag-materiality`){let e=parseFloat(t);Number.isNaN(e)||(m.materiality=Math.max(0,Math.min(1,e)))}else if(e===`--ag-accent`)m.accent=t;else if(e===`--ag-motion-ms`){let e=parseFloat(t);Number.isNaN(e)||(m.motionMs=Math.max(0,Math.min(600,Math.round(e))))}else if(e===`--ag-font-ui`){let n=Object.entries(A).find(([,e])=>e.ui===t);n?m.fontStack=n[0]:m.extraVars[e]=t}else if(e===`--ag-font-mono`||e===`--ag-font-display`){let n=A[m.fontStack];t!==(e===`--ag-font-mono`?n.mono:n.display)&&(m.extraVars[e]=t)}else m.extraVars[e]=t}}i>0?(m.preset=`custom`,lo({syncEditor:!1}),ua.textContent=`APPLIED (${i}) ✓`):ua.textContent=`NO --ag-* TOKENS`}function ts(e){c=e,Object.entries(y).forEach(([e,t])=>{t.setAttribute(`aria-selected`,String(e===c))}),ns()}function ns(){let e=c===`preview`;C.classList.toggle(`ag-hidden`,!e||!p),k.classList.toggle(`ag-hidden`,!e||o!==1),dt.classList.toggle(`ag-hidden`,!e||o!==2),Q.classList.toggle(`ag-hidden`,!e||o!==3),ar.classList.toggle(`ag-hidden`,c!==`mixer`),sa.classList.toggle(`ag-hidden`,c!==`tokens`),Object.entries(E).forEach(([e,t])=>{t.setAttribute(`aria-selected`,String(Number(e)===o))}),e&&o===3?d||f||(f=window.requestAnimationFrame(is)):as()}let rs=Array(20).fill(.08);function is(){if(d||c!==`preview`||o!==3){f=0;return}let n=Math.min(2,window.devicePixelRatio||1),r=rn.getBoundingClientRect(),i=Math.max(120,Math.floor(r.width)),a=Math.max(64,Math.floor(r.height));(rn.width!==Math.floor(i*n)||rn.height!==Math.floor(a*n))&&(rn.width=Math.floor(i*n),rn.height=Math.floor(a*n));let l=rn.getContext(`2d`);if(l){l.save(),l.scale(n,n);let r=getComputedStyle(e),o=s===`alert`?r.getPropertyValue(`--ag-alert`).trim()||`#EF4444`:r.getPropertyValue(`--ag-accent`).trim()||`#38BDF8`,c=r.getPropertyValue(`--ag-ink-muted`).trim()||`#8C95A6`,u=r.getPropertyValue(`--ag-hairline`).trim()||`rgba(255,255,255,0.09)`,d=Math.max(0,Math.min(1,parseFloat(r.getPropertyValue(`--ag-materiality`))||.65));l.clearRect(0,0,i,a),l.strokeStyle=u,l.lineWidth=1;for(let e=1;e<=3;e++){let t=Math.round(a/4*e)+.5;l.beginPath(),l.moveTo(0,t),l.lineTo(i,t),l.stroke()}if(d>.05){l.fillStyle=c,l.globalAlpha=.08+d*.14;for(let e=8;e<i;e+=12)for(let t=10;t<a;t+=12)l.fillRect(e,t,1,1);l.globalAlpha=1}let f=t.getSpectrumFrame(20),p=i-16,m=a-20-6,h=Math.max(2,(p-3*(f.length-1))/f.length),g=[];for(let e=0;e<f.length;e++){let t=f[e];rs[e]=Math.max(t,rs[e]-.012);let n=Math.max(2,t*m),r=8+e*(h+3),i=a-6-n;l.fillStyle=o,l.globalAlpha=.24+t*.58,l.fillRect(r,i,h,n);let s=a-6-Math.max(2,rs[e]*m);l.globalAlpha=.95,l.fillRect(r,s,h,1.5),g.push([r+h*.5,i])}if(g.length>1){l.globalAlpha=.85,l.strokeStyle=o,l.lineWidth=1.2,l.beginPath(),l.moveTo(g[0][0],g[0][1]);for(let e=1;e<g.length;e++)l.lineTo(g[e][0],g[e][1]);l.stroke()}l.restore()}f=window.requestAnimationFrame(is)}function as(){f&&=(window.cancelAnimationFrame(f),0)}function os(e){let t=e.outputRoutes.find(t=>t.id===e.outputRoute)||e.outputRoutes[0],n=Math.round(m.materiality*100),r=Math.round(m.density*100);ao.textContent=`R:${m.radius}px · DEN:${r}% · MAT:${n}% · ${m.motionMs}ms`,oo.textContent=s===`alert`?`CLIP ALERT`:`${e.track?.format?.split(` `)[1]||`48kHz`} · ${t?.short||`USB-DAC`}`}lo({syncEditor:!0}),ns();let ss=t.subscribe(function(e){if(d)return;e.rendition!==l&&(l=e.rendition,o=e.rendition,ns());let n=e.track,r=Math.max(0,Math.min(100,e.progress*100));if(D.textContent=`TRK ${n.number}/${String(e.tracks.length).padStart(2,`0`)}`,L.textContent=`${n.format} · ${n.bitrate}`,R.textContent=e.audioEnabled?`AUDIO LIVE`:`AUDIO OFF`,R.setAttribute(`aria-pressed`,String(e.audioEnabled)),ne){let t=te*(1-e.progress);ne.setAttribute(`stroke-dashoffset`,t.toFixed(2))}re&&(re.textContent=n.number),ie.textContent=`${n.album} · ${e.isPlaying?`PLAYING`:`PAUSED`}`,ae.textContent=n.title,V.textContent=n.artist,H.textContent=`${n.bpm} BPM · ${n.key.toUpperCase()} · ${n.baseFreq.toFixed(0)}HZ`,se.style.width=`${r.toFixed(2)}%`,ce.style.left=`${r.toFixed(2)}%`,U.setAttribute(`aria-valuenow`,String(Math.round(r))),et.textContent=a(e.elapsedSec),G.textContent=`-${a(Math.max(0,n.durationSec-e.elapsedSec))}`,at.textContent=e.isPlaying?`❚❚ PAUSE`:`▶ PLAY`,nt.setAttribute(`aria-pressed`,String(e.shuffle)),st.setAttribute(`aria-pressed`,String(e.repeat!==`off`)),st.textContent=e.repeat===`one`?`RPT:1`:e.repeat===`all`?`RPT:A`:`RPT:0`;let i=Math.round(e.volume*100);document.activeElement!==K&&(K.value=String(i)),ut.textContent=`${i}%`,document.activeElement!==Y&&Y.value!==e.searchQuery&&(Y.value=e.searchQuery),X.classList.toggle(`ag-hidden`,!e.searchQuery),tn.textContent=`${e.filteredTracks.length}/${e.tracks.length}`;let s=e.filteredTracks.map(e=>e.id).join(`,`);s===u?Z.querySelectorAll(`.ag-exp-row`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.trackId===n.id)}):(u=s,function(e){if(Z.innerHTML=``,!e.filteredTracks.length){let t=document.createElement(`div`);t.className=`ag-exp-empty`,t.textContent=`No tracks match "${e.searchQuery}"`,Z.appendChild(t)}else e.filteredTracks.forEach(n=>{let r=e.tracks.findIndex(e=>e.id===n.id),i=document.createElement(`button`);i.type=`button`,i.className=`ag-exp-row`,i.dataset.trackId=n.id,r===e.currentIndex&&i.classList.add(`is-active`),i.innerHTML=`
        <span class="ag-exp-num">${n.number}</span>
        <span class="ag-exp-info">
          <span class="ag-exp-title"></span>
          <span class="ag-exp-sub"></span>
        </span>
        <span class="ag-exp-right">
          <span class="ag-exp-fmt"></span>
          <span class="ag-exp-dur"></span>
        </span>
      `,i.querySelector(`.ag-exp-title`).textContent=n.title,i.querySelector(`.ag-exp-sub`).textContent=`${n.artist} · ${n.album}`,i.querySelector(`.ag-exp-fmt`).textContent=n.format.split(` `)[0],i.querySelector(`.ag-exp-dur`).textContent=a(n.durationSec),i.addEventListener(`click`,()=>{r>=0&&t.selectTrack(r)}),Z.appendChild(i)})}(e)),sn.textContent=`LPF ${function(e){let t=Math.round(220+e**2*5800);return t>=1e3?`${(t/1e3).toFixed(1)} kHz`:`${t} Hz`}(e.filterCutoff)}`,e.eq.forEach((e,t)=>{let n=ln[t],r=un[t];n&&document.activeElement!==n&&(n.value=String(e)),r&&(r.textContent=`${e>0?`+`:``}${e.toFixed(1)}`)}),document.activeElement!==tr&&(tr.value=String(Math.round(e.filterCutoff*100))),Object.entries(ir).forEach(([t,n])=>{n.setAttribute(`aria-selected`,String(t===e.outputRoute))}),os(e)});return{setRendition(e){let t=Number(e);(t===1||t===2||t===3)&&(o=t,ns())},setMode(t){(t===`dark`||t===`light`)&&(i=t,e.setAttribute(`data-mode`,i),lo({syncEditor:!0}))},setSimulatedState(n){[`rest`,`focus`,`active`,`alert`].includes(n)&&(s=n,e.setAttribute(`data-sim`,s),os(t.getState()))},destroy(){d=!0,as(),ss(),e.innerHTML=``}}}},{...P,mountPrimitives:function(e,{mode:t=`light`}={}){let n=t===`dark`?`obsidian`:`slate`;e.setAttribute(`data-lang`,`de-clarus`),e.setAttribute(`data-mode`,t),e.setAttribute(`data-field`,n);let r=`a`,i=!1,a=.72,o=`F`,s=`SUNNY`,c=!1,l=!1,u=``,d=0;e.innerHTML=`
    <div class="dc-shell">
      <!-- Persistent Edge-Flush Top Telemetry Bar (0px top corners) -->
      <div class="dc-topbar">
        <div class="dc-tags">
          <span class="dc-nf" style="margin-right:4px;"></span>
          ${F.map(e=>`<button type="button" class="dc-tag ${e.id===n?`is-active`:``}" data-dc-field="${e.id}">${e.label}</button>`).join(``)}
        </div>

        <!-- Continuous NOS-Style Morphing Command Bar -->
        <div class="dc-cmd-wrap">
          <div class="dc-cmd" data-dc-cmd>
            <div class="dc-cmd-head" data-dc-cmd-trigger>
              <span class="dc-nf"></span>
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
                <span><span class="dc-nf"></span> COUPLED PANE A · FLUSH LEFT (0PX) · ACTIVE SHADOW</span>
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
                <span class="dc-tok-bare"><span class="dc-nf"></span> SAT</span>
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
                <span class="dc-nf" style="font-size:1.05em;"></span>
                <button type="button" class="dc-tok-fill" data-dc-weather>SUNNY</button>
              </div>

              <!-- Line 3: Event & Countdown -->
              <div class="dc-stream">
                <span class="dc-nf"></span>
                <span class="dc-tok-bare">WEEKLY DESIGN SYNC</span>
                <button type="button" class="dc-tok-fill" data-dc-open-cmd title="Open continuous command bar">→</button>
                <span class="dc-tok-dim">STARTING</span>
                <span class="dc-tok-under" data-dc-countdown> 6MIN</span>
              </div>
            </section>

            <section class="dc-pane dc-flush-r" data-dc-pane="b" style="border-left:1px solid var(--dc-hairline);">
              <div class="dc-pane-chrome">
                <span><span class="dc-nf"></span> COUPLED PANE B · 0PX SEAM</span>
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
                <button type="button" class="dc-tok-fill is-signal" data-dc-open-cmd> EXPAND COMMAND BAR</button>
                <button type="button" class="dc-tok-outline" data-dc-float> TOGGLE CHROME</button>
              </div>
            </section>
          </div>

          <!-- Unrelated Context Pane: Separated by 10px Semantic Vanity Gap -->
          <section class="dc-pane dc-flush-l dc-flush-r dc-flush-b" data-dc-pane="c">
            <div class="dc-pane-chrome">
              <span><span class="dc-nf"></span> UNRELATED CONTEXT PANE C · 10PX VANITY GAP ABOVE · FLUSH BOTTOM/SIDES (0PX)</span>
              <div class="dc-lights">
                <button type="button" class="dc-light-dot" data-dc-float></button>
                <button type="button" class="dc-light-dot" data-dc-float></button>
                <button type="button" class="dc-light-dot is-close" data-dc-float></button>
              </div>
            </div>
            <div class="dc-stream">
              <span class="dc-tok-bare"><span class="dc-nf"></span> EDGE-TRUTH:</span>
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
  `;let f=e.querySelector(`[data-dc-cmd]`),p=e.querySelector(`[data-dc-cmd-input]`),m=e.querySelector(`[data-dc-cmd-list]`),h=e.querySelector(`[data-dc-cmd-ctx]`);function g(t){e.setAttribute(`data-field`,t),e.setAttribute(`data-mode`,t===`obsidian`||t===`sage`?`dark`:`light`),e.querySelectorAll(`[data-dc-field]`).forEach(e=>{e.classList.toggle(`is-active`,e.getAttribute(`data-dc-field`)===t)})}function _(){let t=u.trim().toLowerCase(),n=t?I.filter(e=>e.cmd.includes(t)||e.detail.toLowerCase().includes(t)||e.cat.toLowerCase().includes(t)):I;d>=n.length&&(d=0),m.innerHTML=n.length?n.map((e,t)=>`
          <button type="button" class="dc-cmd-item ${t===d?`is-selected`:``}" data-cmd-idx="${t}">
            <span><span class="dc-nf" style="margin-right:5px;">${e.icon}</span>${e.cmd}</span>
            <span style="opacity:0.7; font-size:9.5px;">${e.cat}</span>
          </button>`).join(``):`<div class="dc-tok-dim" style="font-size:11px; padding:4px;">No matching command</div>`;let i=n[d]||n[0],a=new Date,o=String(a.getHours()).padStart(2,`0`),s=String(a.getMinutes()).padStart(2,`0`);h.innerHTML=`
      <div style="font-family:var(--dc-font-highlight); font-size:18px; font-weight:600; line-height:1.1;">${o}:${s} <span class="dc-tok-star" style="font-size:9px; vertical-align:middle;">LIVE</span></div>
      <div style="color:var(--dc-ink);">${i?i.detail:`Type to filter live actions and fields.`}</div>
      <div class="dc-stream" style="font-size:10px; margin-top:2px;">
        <span class="dc-tok-outline">FIELD: ${(e.getAttribute(`data-field`)||`slate`).toUpperCase()}</span>
        <span class="dc-tok-under">PANE ${r.toUpperCase()}</span>
      </div>
    `,m.querySelectorAll(`[data-cmd-idx]`).forEach(e=>{e.addEventListener(`mouseenter`,()=>{d=Number(e.getAttribute(`data-cmd-idx`)),_()}),e.addEventListener(`click`,()=>{let t=n[Number(e.getAttribute(`data-cmd-idx`))];t&&([`slate`,`obsidian`,`paper`,`sage`].includes(t.action)?g(t.action):t.action===`float`?y():t.action===`signal`&&b(),_())})})}function v(t){l=t,f.classList.toggle(`is-open`,t);let n=e.querySelector(`[data-dc-cmd-hint]`);n&&(n.textContent=t?`ESC`:`⤢`),t&&(_(),p.focus())}function y(){i=!i,e.querySelectorAll(`[data-dc-pane]`).forEach(e=>e.classList.toggle(`is-floating`,i))}function b(){c=!c;let t=e.querySelector(`[data-dc-signal-btn]`);t&&t.classList.toggle(`is-signal`,c)}e.querySelectorAll(`[data-dc-field]`).forEach(e=>{e.addEventListener(`click`,()=>{g(e.getAttribute(`data-dc-field`)),l&&_()})}),e.querySelectorAll(`[data-dc-pane]`).forEach(t=>{t.addEventListener(`click`,n=>{n.target.closest(`button, input`)||function(t){r=t,e.querySelectorAll(`[data-dc-pane]`).forEach(e=>{e.classList.toggle(`is-active`,e.getAttribute(`data-dc-pane`)===t)});let n=e.querySelector(`[data-dc-active-readout]`);n&&(n.textContent=`FOCUS: PANE ${t.toUpperCase()}`),l&&_()}(t.getAttribute(`data-dc-pane`))})}),e.querySelectorAll(`[data-dc-float]`).forEach(e=>e.addEventListener(`click`,y)),e.querySelector(`[data-dc-signal-btn]`)?.addEventListener(`click`,b);let x=[`AUG`,`SEP`,`OCT`,`NOV`,`DEC`,`JAN`],S=0;e.querySelector(`[data-dc-cycle-month]`)?.addEventListener(`click`,e=>{S=(S+1)%x.length,e.currentTarget.textContent=x[S]});let C=[`SUNNY`,`CLOUDY`,`BREEZY`,`RAIN`,`STORM`],w=0;e.querySelector(`[data-dc-weather]`)?.addEventListener(`click`,e=>{w=(w+1)%C.length,s=C[w],e.currentTarget.textContent=s}),e.querySelector(`[data-dc-unit]`)?.addEventListener(`click`,()=>{o=o===`F`?`C`:o===`C`?`K`:`F`;let t=e.querySelector(`[data-dc-unit-text]`),n=e.querySelector(`[data-dc-temp-val]`);if(t&&(t.textContent=o),n){let e=Math.round(50+a*42);n.textContent=o===`F`?`${e}°`:o===`C`?`${Math.round((e-32)*5/9)}°`:`${Math.round((e-32)*5/9+273)}`}}),e.querySelector(`[data-dc-gauge]`)?.addEventListener(`click`,()=>{a=a>=.9?.15:+(a+.25).toFixed(2);let t=e.querySelector(`[data-dc-gauge-ptr]`),n=e.querySelector(`[data-dc-temp-val]`);if(t&&(t.style.top=`${Math.round((1-a)*10)}px`),n){let e=Math.round(50+a*42);n.textContent=o===`F`?`${e}°`:o===`C`?`${Math.round((e-32)*5/9)}°`:`${Math.round((e-32)*5/9+273)}`}}),e.querySelector(`[data-dc-cmd-trigger]`)?.addEventListener(`click`,e=>{e.target===p?l||v(!0):v(!l)}),e.querySelectorAll(`[data-dc-open-cmd]`).forEach(e=>e.addEventListener(`click`,()=>v(!l))),p?.addEventListener(`focus`,()=>{l||v(!0)}),p?.addEventListener(`input`,()=>{u=p.value,d=0,_()}),p?.addEventListener(`keydown`,e=>{e.key===`Escape`&&(v(!1),p.blur())})},mountMusicMockup:function(e,t,n={}){let r=n.rendition||1,i=n.mode||`light`,o=i===`dark`?`obsidian`:`slate`,s=!1,c=null;e.setAttribute(`data-lang`,`de-clarus`),e.setAttribute(`data-mode`,i),e.setAttribute(`data-field`,o),e.innerHTML=`
    <div class="dc-shell">
      <!-- Persistent Edge-Flush Top Telemetry Bar (0px top) -->
      <div class="dc-topbar">
        <div class="dc-tags">
          <button type="button" class="dc-tag" data-dc-r="1">1·DECK</button>
          <button type="button" class="dc-tag" data-dc-r="2">2·QUEUE</button>
          <button type="button" class="dc-tag" data-dc-r="3">3·SIGNAL</button>
        </div>

        <!-- Continuous NOS-Style Morphing Command Bar -->
        <div class="dc-cmd-wrap">
          <div class="dc-cmd" data-dc-cmd>
            <div class="dc-cmd-head" data-dc-cmd-head>
              <span class="dc-nf"></span>
              <input class="dc-cmd-input" data-dc-cmd-input type="text" placeholder="CMD" aria-label="DE-CLARUS command and search bar" />
              <span class="dc-tok-dim" style="font-size:10px;" data-dc-cmd-badge>⤢</span>
            </div>
            <div class="dc-cmd-body">
              <div class="dc-cmd-body-inner">
                <div class="dc-cmd-split">
                  <div class="dc-cmd-left">
                    <button type="button" class="dc-cmd-item" data-dc-cmd-act="play"><span> toggle play/pause</span><span>SPC</span></button>
                    <button type="button" class="dc-cmd-item" data-dc-cmd-act="next"><span> next track</span><span>N</span></button>
                    <button type="button" class="dc-cmd-item" data-dc-cmd-act="audio"><span> toggle live synth</span><span data-dc-cmd-audio>OFF</span></button>
                    <button type="button" class="dc-cmd-item" data-dc-cmd-act="cycle-field"><span> cycle field tint</span><span data-dc-cmd-field>SLATE</span></button>
                  </div>
                  <div class="dc-cmd-right">
                    <div style="font-family:var(--dc-font-highlight); font-size:16px; font-weight:600; line-height:1.1;" data-dc-cmd-clock>01:05</div>
                    <div data-dc-cmd-track style="font-family:var(--dc-font-ui); font-size:12px;">Dessau Sine Study IV</div>
                    <div class="dc-stream" style="font-size:10px;">
                      <span class="dc-tok-star" data-dc-cmd-bpm>118 BPM</span>
                      <span class="dc-tok-outline" data-dc-cmd-fmt>FLAC 24/48</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- RENDITION 1: NOW PLAYING (Tiled Typographic Stream) -->
      <div class="dc-workspace" data-dc-view="1" style="padding-top:0;">
        <div class="dc-coupled-group">
          <section class="dc-pane dc-flush-t dc-flush-l dc-flush-r is-active" data-dc-pane="main">
            <div class="dc-pane-chrome">
              <span><span class="dc-nf"></span> STREAM · DECK · ACTIVE SHADOW</span>
              <div class="dc-lights" title="Dormant contextual controls">
                <button type="button" class="dc-light-dot" data-dc-field-cycle title="Cycle field"></button>
                <button type="button" class="dc-light-dot" data-dc-cmd-toggle title="Command bar"></button>
                <button type="button" class="dc-light-dot is-close" data-dc-act="play" title="Pause"></button>
              </div>
            </div>

            <!-- Inline Token Telemetry Sentence -->
            <div class="dc-stream" style="margin-bottom:10px;">
              <span class="dc-tok-fill" data-dc-r1-num>01</span>
              <span class="dc-tok-outline" data-dc-r1-fmt>FLAC 24/48</span>
              <span class="dc-tok-star" data-dc-r1-key>A MIN</span>
              <span class="dc-tok-under" data-dc-r1-time>01:04 / 04:18</span>
            </div>

            <h2 class="dc-title-highlight" data-dc-r1-title>Dessau Sine Study IV</h2>
            <p class="dc-sub-ui" data-dc-r1-sub>Klangwerk 26 · Atelier Geometrie</p>

            <!-- Scrubbable Hairline Timeline -->
            <div class="dc-scrub" data-dc-scrub style="margin:12px 0 10px;" title="Click to seek">
              <div class="dc-scrub-track">
                <div class="dc-scrub-fill" data-dc-scrub-fill style="width:25%;">
                  <span class="dc-scrub-knob"></span>
                </div>
              </div>
            </div>

            <!-- Tactile Inline Token Transport Controls -->
            <div class="dc-stream">
              <button type="button" class="dc-tok-outline" data-dc-act="prev" title="Previous"></button>
              <button type="button" class="dc-tok-fill is-signal" data-dc-act="play" data-dc-play-pill> PAUSE</button>
              <button type="button" class="dc-tok-outline" data-dc-act="next" title="Next"></button>
              <button type="button" class="dc-tok-outline" data-dc-act="shuffle" data-dc-shuf>SHF</button>
              <button type="button" class="dc-tok-outline" data-dc-act="repeat" data-dc-rep>RPT:ALL</button>
              <span class="dc-gauge" data-dc-vol-gauge title="Click to step volume" style="margin-left:auto;">
                <span class="dc-gauge-bar">
                  <span class="dc-gauge-cap-t"></span>
                  <span class="dc-gauge-stem"></span>
                  <span class="dc-gauge-cap-b"></span>
                  <span class="dc-gauge-ptr" data-dc-vol-ptr style="top:2px;"></span>
                </span>
                <span data-dc-vol-val>78%</span>
              </span>
            </div>
          </section>

          <!-- Coupled Sibling Pane: 0px Seam -->
          <section class="dc-pane dc-flush-l dc-flush-r" data-dc-pane="meta" style="padding:10px 14px;">
            <div class="dc-stream" style="font-size:11px;">
              <span class="dc-tok-dim"><span class="dc-nf"></span> BPM</span>
              <span class="dc-tok-outline" data-dc-r1-bpm>118</span>
              <span class="dc-tok-dim">RATE</span>
              <span class="dc-tok-bare" data-dc-r1-rate>1411 kbps</span>
              <button type="button" class="dc-tok-outline" data-dc-field-cycle style="margin-left:auto;" data-dc-field-pill> SLATE</button>
            </div>
          </section>
        </div>

        <!-- Distinct Context Strip: 10px Semantic Vanity Gap -->
        <section class="dc-pane dc-flush-l dc-flush-r dc-flush-b" data-dc-pane="next" style="padding:10px 14px;">
          <div class="dc-stream" style="font-size:11px;">
            <span class="dc-tok-dim">NEXT UP</span>
            <button type="button" class="dc-tok-outline" data-dc-act="next" data-dc-next-title>02 · Tape Loop 07 (Field) →</button>
          </div>
        </section>
      </div>

      <!-- RENDITION 2: LIBRARY, QUEUE & SEARCH -->
      <div class="dc-workspace" data-dc-view="2" style="display:none; padding-top:0;">
        <section class="dc-pane dc-flush-t dc-flush-l dc-flush-r dc-flush-b is-active" data-dc-pane="queue" style="flex:1;">
          <div class="dc-pane-chrome">
            <span><span class="dc-nf"></span> LIBRARY STREAM · <span data-dc-q-count>06</span> TRACKS</span>
            <button type="button" class="dc-tok-outline" style="font-size:10px; padding:0 6px;" data-dc-q-clear>CLR</button>
          </div>

          <div class="dc-stream" style="margin-bottom:10px;">
            <span class="dc-nf"></span>
            <input
              type="text"
              class="dc-cmd-input"
              data-dc-search-input
              placeholder="filter tracks, artists, tags..."
              style="border-bottom:1px solid var(--dc-hairline-strong); padding:3px 2px; flex:1;"
              aria-label="Filter library tracks"
            />
          </div>

          <div class="dc-track-list" data-dc-track-list></div>
        </section>
      </div>

      <!-- RENDITION 3: SIGNAL, EQ & TELEMETRY -->
      <div class="dc-workspace" data-dc-view="3" style="display:none; padding-top:0;">
        <section class="dc-pane dc-flush-t dc-flush-l dc-flush-r is-active" data-dc-pane="dsp">
          <div class="dc-pane-chrome">
            <span><span class="dc-nf"></span> SIGNAL SCOPE · 16-BAND FFT</span>
            <button type="button" class="dc-tok-outline" style="font-size:10px; padding:0 6px;" data-dc-act="audio" data-dc-r3-synth>SYNTH: OFF</button>
          </div>

          <div class="dc-canvas-well" style="margin-bottom:10px;">
            <canvas class="dc-canvas" data-dc-canvas></canvas>
          </div>

          <div class="dc-eq-grid" data-dc-eq-grid></div>
        </section>

        <!-- Distinct Output Route & Cutoff Pane (10px Vanity Gap) -->
        <section class="dc-pane dc-flush-l dc-flush-r dc-flush-b" data-dc-pane="bus" style="padding:10px 14px;">
          <div class="dc-stream" style="font-size:11px; margin-bottom:8px;">
            <span class="dc-tok-dim">LPF CUTOFF</span>
            <input type="range" min="0.05" max="1" step="0.01" value="0.76" data-dc-cutoff style="flex:1; accent-color:var(--dc-signal);" aria-label="Filter cutoff" />
            <span class="dc-tok-under" data-dc-cutoff-val>76%</span>
          </div>
          <div class="dc-stream" style="font-size:10.5px;" data-dc-routes></div>
        </section>
      </div>
    </div>
  `;let l={1:e.querySelector(`[data-dc-view="1"]`),2:e.querySelector(`[data-dc-view="2"]`),3:e.querySelector(`[data-dc-view="3"]`)},u=e.querySelector(`[data-dc-cmd]`),d=e.querySelector(`[data-dc-cmd-input]`),f=e.querySelector(`[data-dc-search-input]`),p=e.querySelector(`[data-dc-track-list]`),m=e.querySelector(`[data-dc-eq-grid]`),h=e.querySelector(`[data-dc-routes]`),g=e.querySelector(`[data-dc-cutoff]`),_=e.querySelector(`[data-dc-canvas]`),v=t.getState();m.innerHTML=v.eqBands.map((e,t)=>`
      <div class="dc-eq-col">
        <span style="font-size:9.5px; opacity:0.85;" data-dc-eq-db="${t}">+0.0</span>
        <input type="range" class="dc-eq-range" min="-12" max="12" step="0.5" value="${v.eq[t]}" data-dc-eq-slider="${t}" aria-label="${e.label} EQ" />
        <span style="font-size:9.5px; font-weight:700;">${e.short}</span>
      </div>`).join(``),m.querySelectorAll(`[data-dc-eq-slider]`).forEach(e=>{e.addEventListener(`input`,()=>{t.setEqBand(Number(e.getAttribute(`data-dc-eq-slider`)),Number(e.value))})}),h.innerHTML=`<span class="dc-tok-dim">BUS</span>`+v.outputRoutes.map(e=>`<button type="button" class="dc-tok-outline" data-dc-route="${e.id}">${e.short}</button>`).join(``),h.querySelectorAll(`[data-dc-route]`).forEach(e=>{e.addEventListener(`click`,()=>t.setOutputRoute(e.getAttribute(`data-dc-route`)))});let y=[`slate`,`obsidian`,`paper`,`sage`];function b(t){o=t,e.setAttribute(`data-field`,o),e.setAttribute(`data-mode`,o===`obsidian`||o===`sage`?`dark`:`light`);let n=e.querySelector(`[data-dc-field-pill]`),r=e.querySelector(`[data-dc-cmd-field]`);n&&(n.textContent=` ${o.toUpperCase()}`),r&&(r.textContent=o.toUpperCase())}function x(){b(y[(y.indexOf(o)+1)%y.length])}function S(t){r=t,[1,2,3].forEach(e=>{l[e]&&(l[e].style.display=e===t?`flex`:`none`)}),e.querySelectorAll(`[data-dc-r]`).forEach(e=>{e.classList.toggle(`is-active`,Number(e.getAttribute(`data-dc-r`))===t)}),t===3?c||=requestAnimationFrame(w):T()}function C(t){s=t,u.classList.toggle(`is-open`,t);let n=e.querySelector(`[data-dc-cmd-badge]`);n&&(n.textContent=t?`ESC`:`⤢`),t&&d.focus()}function w(){if(!_||r!==3){c=null;return}let n=window.devicePixelRatio||1,i=_.getBoundingClientRect();if(i.width>0&&i.height>0){let r=Math.floor(i.width*n),a=Math.floor(i.height*n);(_.width!==r||_.height!==a)&&(_.width=r,_.height=a);let o=_.getContext(`2d`),s=getComputedStyle(e),c=s.getPropertyValue(`--dc-ink`).trim()||`#FFFFFF`,l=s.getPropertyValue(`--dc-signal`).trim()||`#FF5A00`,u=s.getPropertyValue(`--dc-hairline`).trim()||`rgba(255,255,255,0.3)`;o.clearRect(0,0,r,a);let d=t.getSpectrumFrame(16),f=6*n,p=r-f*2,m=Math.max(4*n,p/d.length-4*n),h=p/d.length,g=t.getState().filterCutoff;o.strokeStyle=u,o.lineWidth=+n,o.beginPath(),o.moveTo(f,a-f),o.lineTo(r-f,a-f),o.stroke(),d.forEach((e,t)=>{let r=Math.max(3*n,e*(a-f*2.4)),i=f+t*h+(h-m)/2,s=a-f-r,p=t/(d.length-1);o.fillStyle=p>g?u:e>.78?l:c,o.fillRect(i,s,m,r)})}c=requestAnimationFrame(w)}function T(){c&&=(cancelAnimationFrame(c),null)}let E=``;e.querySelectorAll(`[data-dc-r]`).forEach(e=>{e.addEventListener(`click`,()=>S(Number(e.getAttribute(`data-dc-r`))))}),e.querySelectorAll(`[data-dc-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.getAttribute(`data-dc-act`);n===`play`?t.togglePlay():n===`next`?t.next():n===`prev`?t.prev():n===`shuffle`?t.toggleShuffle():n===`repeat`?t.cycleRepeat():n===`audio`&&t.toggleAudioSynth()})}),e.querySelectorAll(`[data-dc-field-cycle]`).forEach(e=>e.addEventListener(`click`,x)),e.querySelectorAll(`[data-dc-pane]`).forEach(t=>{t.addEventListener(`click`,n=>{n.target.closest(`button, input`)||(t.getAttribute(`data-dc-pane`),e.querySelectorAll(`[data-dc-pane]`).forEach(e=>e.classList.toggle(`is-active`,e===t)))})}),e.querySelector(`[data-dc-scrub]`)?.addEventListener(`click`,e=>{let n=e.currentTarget.getBoundingClientRect();t.seekRatio((e.clientX-n.left)/Math.max(1,n.width))}),e.querySelector(`[data-dc-vol-gauge]`)?.addEventListener(`click`,()=>{let e=t.getState().volume;t.setVolume(e>=.95?.25:+(e+.25).toFixed(2))}),f?.addEventListener(`input`,()=>t.setSearch(f.value)),e.querySelector(`[data-dc-q-clear]`)?.addEventListener(`click`,()=>{f&&(f.value=``),t.setSearch(``)}),g?.addEventListener(`input`,()=>t.setFilterCutoff(Number(g.value))),e.querySelector(`[data-dc-cmd-head]`)?.addEventListener(`click`,e=>{e.target===d?s||C(!0):C(!s)}),e.querySelectorAll(`[data-dc-cmd-toggle]`).forEach(e=>e.addEventListener(`click`,()=>C(!s))),d?.addEventListener(`focus`,()=>{s||C(!0)}),d?.addEventListener(`input`,()=>{t.setSearch(d.value),d.value.trim()&&r!==2&&S(2)}),d?.addEventListener(`keydown`,e=>{e.key===`Escape`&&(C(!1),d.blur())}),e.querySelectorAll(`[data-dc-cmd-act]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.getAttribute(`data-dc-cmd-act`);n===`play`?t.togglePlay():n===`next`?t.next():n===`audio`?t.toggleAudioSynth():n===`cycle-field`&&x()})});let D=t.subscribe(function(n){let r=n.track,i=n.tracks[(n.currentIndex+1)%n.tracks.length],o=(t,n)=>{let r=e.querySelector(t);r&&r.textContent!==n&&(r.textContent=n)};o(`[data-dc-r1-num]`,r.number),o(`[data-dc-r1-fmt]`,r.format),o(`[data-dc-r1-key]`,r.key.toUpperCase()),o(`[data-dc-r1-time]`,`${a(n.elapsedSec)} / ${a(r.durationSec)}`),o(`[data-dc-r1-title]`,r.title),o(`[data-dc-r1-sub]`,`${r.artist} · ${r.album}`),o(`[data-dc-r1-bpm]`,String(r.bpm)),o(`[data-dc-r1-rate]`,r.bitrate),o(`[data-dc-next-title]`,`${i.number} · ${i.title} →`),o(`[data-dc-vol-val]`,`${Math.round(n.volume*100)}%`),o(`[data-dc-cmd-clock]`,a(n.elapsedSec)),o(`[data-dc-cmd-track]`,r.title),o(`[data-dc-cmd-bpm]`,`${r.bpm} BPM`),o(`[data-dc-cmd-fmt]`,r.format),o(`[data-dc-cmd-audio]`,n.audioEnabled?`ON`:`OFF`),o(`[data-dc-r3-synth]`,n.audioEnabled?`SYNTH: ON`:`SYNTH: OFF`);let s=e.querySelector(`[data-dc-play-pill]`);s&&(s.textContent=n.isPlaying?` PAUSE`:` PLAY`,s.classList.toggle(`is-signal`,n.isPlaying));let c=e.querySelector(`[data-dc-shuf]`);c&&c.classList.toggle(`dc-tok-fill`,n.shuffle);let l=e.querySelector(`[data-dc-rep]`);l&&(l.textContent=`RPT:${n.repeat.toUpperCase()}`);let u=e.querySelector(`[data-dc-scrub-fill]`);u&&(u.style.width=`${(n.progress*100).toFixed(2)}%`);let d=e.querySelector(`[data-dc-vol-ptr]`);d&&(d.style.top=`${Math.round((1-n.volume)*10)}px`),f&&document.activeElement!==f&&f.value!==n.searchQuery&&(f.value=n.searchQuery);let _=`${n.currentIndex}|${n.filteredTracks.map(e=>e.id).join(`,`)}`;_!==E&&(E=_,o(`[data-dc-q-count]`,String(n.filteredTracks.length).padStart(2,`0`)),p.innerHTML=n.filteredTracks.map(e=>{let t=n.tracks.findIndex(t=>t.id===e.id),r=t===n.currentIndex;return`
            <button type="button" class="dc-track-row ${r?`is-current`:``}" data-dc-play-idx="${t}">
              <span class="${r?`dc-tok-fill is-signal`:`dc-tok-outline`}" style="justify-content:center; padding:0 5px; font-size:10px;">
                ${r?``:e.number}
              </span>
              <span style="min-width:0;">
                <div class="dc-track-name">${e.title}</div>
                <div class="dc-track-meta">${e.artist} · ${e.format}</div>
              </span>
              <span class="dc-track-meta">${a(e.durationSec)}</span>
            </button>
          `}).join(``),p.querySelectorAll(`[data-dc-play-idx]`).forEach(e=>{e.addEventListener(`click`,()=>t.selectTrack(Number(e.getAttribute(`data-dc-play-idx`))))})),n.eq.forEach((e,t)=>{o(`[data-dc-eq-db="${t}"]`,`${e>=0?`+`:``}${e.toFixed(1)}`);let n=m.querySelector(`[data-dc-eq-slider="${t}"]`);n&&document.activeElement!==n&&Number(n.value)!==e&&(n.value=String(e))}),g&&document.activeElement!==g&&(g.value=String(n.filterCutoff)),o(`[data-dc-cutoff-val]`,`${Math.round(n.filterCutoff*100)}%`),h.querySelectorAll(`[data-dc-route]`).forEach(e=>{e.className=e.getAttribute(`data-dc-route`)===n.outputRoute?`dc-tok-fill is-signal`:`dc-tok-outline`})});return S(r),{setRendition(e){S(Number(e))},setMode(e){i=e,b(e===`dark`?`obsidian`:`slate`)},setSimulatedState(t){e.setAttribute(`data-sim`,t)},destroy(){T(),D()}}}}].sort((e,t)=>(e.order??99)-(t.order??99)),R=Object.fromEntries(L.map(e=>[e.id,e]));L.map(e=>e.id);var z=new class{constructor(){this.tracks=n,this.eqBands=r,this.outputRoutes=i,this.state={isPlaying:!0,currentIndex:0,elapsedSec:64,volume:.78,shuffle:!1,repeat:`all`,searchQuery:``,eq:[2.5,1,-.5,2,3],filterCutoff:.76,outputRoute:`dac-usb`,audioEnabled:!1,rendition:1,themeMode:`dark`,simulatedState:`rest`},this._listeners=new Set,this._tickHandle=null,this._lastTs=0,this._ctx=null,this._masterGain=null,this._filter=null,this._analyser=null,this._oscs=[],this._freqBuf=null,typeof window<`u`&&this._startClock()}getState(){let e=this.tracks[this.state.currentIndex],t=this.state.searchQuery.trim().toLowerCase(),n=t?this.tracks.filter(e=>e.title.toLowerCase().includes(t)||e.artist.toLowerCase().includes(t)||e.album.toLowerCase().includes(t)||e.tags.some(e=>e.includes(t))):this.tracks;return{...this.state,track:e,tracks:this.tracks,filteredTracks:n,eqBands:this.eqBands,outputRoutes:this.outputRoutes,progress:e?Math.min(1,this.state.elapsedSec/e.durationSec):0}}subscribe(e){return this._listeners.add(e),e(this.getState()),()=>this._listeners.delete(e)}_emit(){let e=this.getState();for(let t of this._listeners)try{t(e)}catch(e){console.error(`[MusicEngine listener error]`,e)}}_startClock(){this._tickHandle||=(this._lastTs=performance.now(),window.setInterval(()=>{let e=performance.now(),t=(e-this._lastTs)/1e3;if(this._lastTs=e,this.state.isPlaying){let e=this.tracks[this.state.currentIndex];if(this.state.elapsedSec+=t,this.state.elapsedSec>=e.durationSec){if(this.state.repeat===`one`)this.state.elapsedSec=0;else{this.next();return}}this._emit()}},250))}togglePlay(){this.state.isPlaying=!this.state.isPlaying,this._syncAudio(),this._emit()}setPlaying(e){this.state.isPlaying=!!e,this._syncAudio(),this._emit()}selectTrack(e){let t=this.tracks.length;this.state.currentIndex=(e%t+t)%t,this.state.elapsedSec=0,this.state.isPlaying=!0,this._syncAudio(),this._emit()}next(){if(this.state.shuffle){let e=(this.state.currentIndex+1+Math.floor(Math.random()*(this.tracks.length-1)))%this.tracks.length;this.selectTrack(e)}else this.selectTrack(this.state.currentIndex+1)}prev(){this.state.elapsedSec>4?(this.state.elapsedSec=0,this._emit()):this.selectTrack(this.state.currentIndex-1)}seekRatio(e){let t=Math.max(0,Math.min(1,Number(e)||0)),n=this.tracks[this.state.currentIndex];this.state.elapsedSec=t*n.durationSec,this._emit()}setVolume(e){this.state.volume=Math.max(0,Math.min(1,Number(e)||0)),this._syncAudio(),this._emit()}toggleShuffle(){this.state.shuffle=!this.state.shuffle,this._emit()}cycleRepeat(){let e=[`off`,`all`,`one`],t=(e.indexOf(this.state.repeat)+1)%e.length;this.state.repeat=e[t],this._emit()}setSearch(e){this.state.searchQuery=String(e??``),this._emit()}setEqBand(e,t){if(e<0||e>=this.state.eq.length)return;let n=Math.max(-12,Math.min(12,Number(t)||0));this.state.eq=this.state.eq.map((t,r)=>r===e?Math.round(n*2)/2:t),this._syncAudio(),this._emit()}setFilterCutoff(e){this.state.filterCutoff=Math.max(.05,Math.min(1,Number(e)||.5)),this._syncAudio(),this._emit()}setOutputRoute(e){this.state.outputRoute=e,this._emit()}setRendition(e){let t=Number(e);(t===1||t===2||t===3)&&(this.state.rendition=t,this._emit())}setThemeMode(e){(e===`dark`||e===`light`)&&(this.state.themeMode=e,this._emit())}setSimulatedState(e){[`rest`,`focus`,`active`,`alert`].includes(e)&&(this.state.simulatedState=e,this._emit())}toggleAudioSynth(){this.state.audioEnabled=!this.state.audioEnabled,this._syncAudio(),this._emit()}_syncAudio(){if(typeof window>`u`)return;if(!this.state.audioEnabled||!this.state.isPlaying){this._masterGain&&this._ctx&&this._masterGain.gain.setTargetAtTime(1e-4,this._ctx.currentTime,.05);return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;if(!this._ctx){this._ctx=new e,this._filter=this._ctx.createBiquadFilter(),this._filter.type=`lowpass`,this._masterGain=this._ctx.createGain(),this._masterGain.gain.value=1e-4,this._analyser=this._ctx.createAnalyser(),this._analyser.fftSize=64,this._freqBuf=new Uint8Array(this._analyser.frequencyBinCount),this._filter.connect(this._masterGain),this._masterGain.connect(this._analyser),this._analyser.connect(this._ctx.destination);let t=this.tracks[this.state.currentIndex];this._oscs=t.chord.map((e,t)=>{let n=this._ctx.createOscillator();n.type=t%2==0?`triangle`:`sine`,n.frequency.value=e;let r=this._ctx.createGain();return r.gain.value=.18/(t+1),n.connect(r),r.connect(this._filter),n.start(),n})}this._ctx.state===`suspended`&&this._ctx.resume().catch(()=>{});let t=this.tracks[this.state.currentIndex],n=this._ctx.currentTime;this._oscs.forEach((e,r)=>{let i=t.chord[r]||t.baseFreq*(r+1);e.frequency.setTargetAtTime(i,n,.08)});let r=220+this.state.filterCutoff**2*5800;this._filter.frequency.setTargetAtTime(r,n,.05),this._masterGain.gain.setTargetAtTime(this.state.volume*.18,n,.06)}getSpectrumFrame(e=16){if(this.state.audioEnabled&&this.state.isPlaying&&this._analyser&&this._freqBuf){this._analyser.getByteFrequencyData(this._freqBuf);let t=Array(e),n=Math.max(1,Math.floor(this._freqBuf.length/e));for(let r=0;r<e;r++)t[r]=Math.min(1,(this._freqBuf[r*n]||0)/220);return t}let t=this.tracks[this.state.currentIndex],n=typeof performance<`u`?performance.now()/1e3:0,r=(t.bpm||120)/60,i=Array(e);for(let t=0;t<e;t++){if(!this.state.isPlaying){i[t]=.06+.03*Math.sin(t*.7);continue}let a=t/Math.max(1,e-1),o=Math.min(4,Math.floor(a*5)),s=1+(this.state.eq[o]||0)/20,c=a>this.state.filterCutoff?Math.max(.18,1-(a-this.state.filterCutoff)*2.2):1,l=.42+.28*Math.sin(n*r*Math.PI*2+t*.55)+.18*Math.cos(n*r*Math.PI*1.5-t*.9)+.12*Math.sin(n*7.3+t*1.7);i[t]=Math.max(.05,Math.min(1,l*s*c*(.4+.6*this.state.volume)))}return i}};export{L as n,R as r,z as t};