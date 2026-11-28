---
name: Mailles Machiana — The Signal Observatory
description: Two-horizon architectural gallery and archival cool-paper monograph bridging Maputo, Mozambique and Thunder Bay, Ontario.
colors:
  sodium: "#e8a54b"
  sodium-deep: "#854d0e"
  night: "#0b0f14"
  slate: "#1b232c"
  fog: "#9ca8b2"
  bone: "#e9e4da"
  paper: "#e7e9e6"
  ink: "#12161b"
  graphite: "#485159"
  rule: "#c4c9c7"
typography:
  display:
    fontFamily: "Melodrama, Georgia, serif"
    fontSize: "4rem"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  stage:
    fontFamily: "Melodrama, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Melodrama, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  subhead:
    fontFamily: "Melodrama, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  quote:
    fontFamily: "Zodiak, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.32
    letterSpacing: "0em"
  lead:
    fontFamily: "Cabinet Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.66
    letterSpacing: "0em"
  body:
    fontFamily: "Cabinet Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.66
    letterSpacing: "0.008em"
  label:
    fontFamily: "Cabinet Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  telemetry:
    fontFamily: "Azeret Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
    fontFeature: "\"tnum\" 1"
  voice-fieldsum:
    fontFamily: "Bespoke Slab, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  voice-afterlight:
    fontFamily: "Boska, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: "0.08em"
  voice-africa:
    fontFamily: "Panchang, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  voice-studio:
    fontFamily: "Stardom, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.01em"
  voice-storm:
    fontFamily: "Clash Display, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
rounded:
  none: "0px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "64px"
  2xl: "96px"
components:
  action-link-dark:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0px 0px 3px 0px"
  action-link-paper:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0px 0px 3px 0px"
  nav-control-dark:
    backgroundColor: "transparent"
    textColor: "{colors.fog}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 0px"
  volume-slider:
    backgroundColor: "transparent"
    textColor: "{colors.sodium}"
    width: "56px"
    height: "16px"
  top-hud:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    padding: "20px 32px"
  monograph-drawer:
    backgroundColor: "{colors.night}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "36px 40px"
    width: "576px"
  tuner-dial:
    backgroundColor: "transparent"
    textColor: "{colors.fog}"
    typography: "{typography.telemetry}"
    padding: "8px 32px 16px 32px"
---

# Design System: Mailles Machiana — The Signal Observatory

## Overview

**Creative North Star: "The Two-Horizon Gallery"**

Two horizons. One evolving identity. A world where technology, business, culture, and creative expression converge. Entering the portfolio feels like walking an architectural exhibition of Mailles Machiana's mind, work, and ambitions — with Mailles inside the room as its protagonist.

Three pillars reinforce the system without boxing in future work: **The Two-Horizon Gallery** anchors identity, Maputo-to-Thunder Bay dusk architecture, and the dual-horizon contrast carried into `/short`; **The Signal Observatory** defines the analog broadcast language (`88 — 108 MHz`), live carrier telemetry, sound, and discovery; and **The Architectural Monograph** governs sculptural typography, tactile cotton paper, and plate-indexed presentation of real work.

Depth is architecturally layered in 3D and flat in UI. Real spatial lighting, smoked-walnut frames, natural shadows, and tactile materials carry the gallery, while controls remain unboxed and exhibition-clear. Generic SaaS chrome, repetitive card grids, pill badges, eyebrows above headings, decorative gradients, and gratuitous glassmorphism are anti-patterns — bypassed unless an exception genuinely strengthens narrative or usability.

**Key Characteristics:**
- Dual-surface architecture uniting a nocturnal 3D dusk gallery (`/`) with a cotton-grained cool-paper monograph (`/short`) featuring a full-bleed nocturnal origin interlude.
- Sculptural foundry typography: `Melodrama` display, `Zodiak` optical italic, `Cabinet Grotesk` editorial body/UI, and `Azeret Mono` strictly for numeric telemetry.
- Analog controls anchored by the 88 — 108 MHz hairline Tuner Dial, live Top HUD broadcast readout, and animated `M≈M` carrier-wave monogram.
- Curated single-frame fine-art photography (`/`) paired with plate-indexed (`PL. 01`–`PL. 05`) real live product captures (`/short`).
- Active WCAG AA testing bar, explicit focus outlines, muted-by-default sound, keyboard/horizontal navigation (`←`/`→`, `1–8`), and `Calm` / reduced-motion support.

## Colors

A two-surface palette — warm Maputo dusk on nocturnal slate (`/` and `/short`'s nocturnal origin interlude), and tactile archival cool paper with dark ink (`/short`) — accented sparingly with sodium amber and burnt ochre while secondary hues emerge organically through materials, bay light, and artwork.

### Primary
- **Maputo Dusk Sodium** (`sodium`): Warm dark-surface accent for active frequencies, carrier pulse, Tuner Dial needle, primary underlines, `M≈M` wave, and focus outlines.
- **Burnt Ochre** (`sodium-deep`): Daylight paper counterpart for italic thesis emphasis, hover underlines, plate indices, and active frequency markers.

### Neutral
- **Nocturnal Gallery Ground** (`night`): Primary canvas on `/`, slide-over Monograph Drawer ground, and `/short`'s full-bleed origin interlude.
- **Architectural Slate** (`slate`): Structural dark surface behind media frames and concrete geometry.
- **Warm Bone** (`bone`): Primary dark-surface ink, warmed for dusk legibility without stark white glare.
- **Observatory Fog** (`fog`): Secondary dark-surface ink for coordinates, inactive dial labels, captions, and secondary controls.
- **Archival Cool Paper** (`paper`): Low-glare cotton-grained matte ground for `/short` reading and printing.
- **Monograph Ink** (`ink`): Primary text and active hairline color on `/short`.
- **Graphite** (`graphite`): Secondary text ink on `/short` for metadata, navigation, and credits.
- **Archival Rule** (`rule`): `1px` structural hairline framing colophons, captures, and metadata matrices on `/short`.

### Named Rules
**The Two-Surface Counterpart Rule.** Every color role maps between dark gallery and cool paper (`sodium` ↔ `sodium-deep`, `night` ↔ `paper`, `bone` ↔ `ink`, `fog` ↔ `graphite`). Never place bright dusk amber on archival paper or low-contrast grays on dark imagery.

**The Organic Station Color Rule.** Foundational chrome stays neutral; secondary project tones (FieldSum indigo, Flood Map teal, Best of Africa terracotta, Studio coral) enter organically through 3D bay light, photography, the carrier dot, and the active frequency needle.

## Typography

**Display Font:** Melodrama (Georgia, serif fallback — Indian Type Foundry, self-hosted WOFF2)
**Editorial Italic Font:** Zodiak Italic (Georgia, serif fallback — Indian Type Foundry, self-hosted WOFF2)
**Body Font:** Cabinet Grotesk (system-ui, -apple-system, sans-serif fallback — Indian Type Foundry, self-hosted WOFF2)
**Label/Mono Font:** Azeret Mono (ui-monospace, monospace fallback — self-hosted WOFF2)

**Character:** House architecture stays rock-solid in sculptural `Melodrama`, warm `Cabinet Grotesk`, and tabular `Azeret Mono`, while each project exhibition room and monograph plate shifts its title & quote voice to match its niche: **FieldSum** (`Bespoke Slab` 700 + upright `Cabinet Grotesk` — industrial mechanical ledger), **AFTERLIGHT** (`Boska` 500 tracked `+0.08em` + `Boska` Italic — 35mm cinema title card), **Living Flood Map** (`Zodiak` 700 + `Zodiak` Italic — civic cartographic atlas), **Best of Africa** (`Panchang` 600 + upright `Cabinet Grotesk` — sunlit Pan-African contemporary authority), and **Creative Studio** (`Stardom` 400; with `Melodrama` on Next Level Tattoos, `Clash Display` 600 on Storm Proof, and `Boska` Italic on Meraki Photography). All 16 WOFF2 files (`353 KB`) are self-hosted in `public/fonts/` with zero external CDNs.

### Hierarchy
- **Display** (`type-display`, 600, 40px–64px clamp, 0.98 line-height, -0.025em tracking): `/short` opening thesis in sculptural upright `Melodrama` with burnt-ochre tonal emphasis.
- **Stage** (`type-stage`, 600, 40px–56px clamp, 0.96 line-height, -0.025em tracking): Exhibition station titles on `/` standing directly against the dark architectural gallery.
- **Headline** (`type-headline`, 600, 24px–40px clamp, 1.04 line-height, -0.02em tracking): Drawer headers, section titles, and project headings.
- **Subhead** (`type-subhead`, 500, 24px, 1.15 line-height): Station directory entries, studio sub-projects, and experience organizations.
- **Quote** (`type-quote`, 400 italic, 22px, 1.32 line-height): Optical `Zodiak` italic pull-quotes without side-bar gimmicks.
- **Lead / Body** (`type-lead` 18px / `type-body` 16px, 400, 1.66 line-height): Prose capped at 42ch on `/` overlays, 60–62ch on `/short`, and <= 52ch on small captions.
- **Label** (`type-label`, 500, 14px, 1.4 line-height): Sentence-case controls, action links, and `<dt>` labels (`>= 12px` functional floor).
- **Telemetry** (`type-telemetry`, 500, 12px, tabular figures): Numeric FM frequencies (`96.2 MHz`), station ratios (`04 / 08`), coordinates, and plate indices (`PL. 01`).

### Named Rules
**The Direct-Lead Heading Rule.** Headings always open their section directly; never place uppercase eyebrows above `h1`–`h3`. Anchor telemetry cleanly beneath the title.

**The Real-Telemetry Mono Rule.** Reserve `Azeret Mono` strictly for real numeric measurements, frequencies, coordinates, and plate indices — never as a decorative UI costume.

**The Balanced Rag Rule.** Apply `text-wrap: balance` to headings and `text-wrap: pretty` to prose (`p`, `dd`, `li`, `figcaption`) to prevent single-word orphans.

**The Niche-Voice, Shared-Spine Rule.** Every project earns its own niche-authentic display and quote typeface (`Bespoke Slab`, `Boska`, `Zodiak`, `Panchang`, `Stardom`, `Clash Display`), while universal body prose (`Cabinet Grotesk`), numeric telemetry (`Azeret Mono`), sizing steps, and navigation chrome stay unified so the portfolio reads as one curated exhibition rather than a collage.

## Layout

- **Experience Mode (`/`):** Full-viewport WebGL gallery along a 48 m linear promenade (`x = -24` Maputo dusk → `x = +24` Northern Ontario twilight; 8 bays spaced 6 m apart). Perimeter UI stays inside a `1280px` rail: floating Top HUD with centered live carrier telemetry, unboxed lower-left `StoryCard` (`430px` max width) above an `80px–96px` bottom safe zone, and full-width Tuner Dial. Supports scroll (vertical/horizontal), touch swipe, arrow keys (`←`/`→`/`↑`/`↓`), and `1–8` direct station tuning.
- **Read Mode (`/short`):** Centered `1024px` (`20px–32px` gutter) stream with a 3-column hairline archival colophon rail, 4/8 desktop project split with `PL. 01`–`PL. 05` plate bars, and a full-bleed nocturnal interlude band (`#about`) echoing `/` before returning to paper for `#contact` (resetting to white/black in `@media print`).

## Elevation & Depth

Architecturally layered in 3D; flat and hairline-driven in UI. Spatial depth comes from gallery architecture, smoked-walnut frames, brushed-brass picture lights, distance haze, and rim lighting around the protagonist. UI layers skip card drop shadows in favor of `1px` hairlines, subtle cotton grain, corner scrims, and text legibility lifts.

### Shadow Vocabulary
- **Text Legibility Lift** (`text-shadow: 0 2px 18px rgba(5, 8, 13, 0.78)`): Keeps unboxed `/` copy crisp over lit gallery floors.
- **Atmospheric Corner Scrim** (`linear-gradient(to top, rgba(11,15,20,0.90) 0%, rgba(11,15,20,0.36) 34%, rgba(11,15,20,0) 64%), linear-gradient(to right, rgba(11,15,20,0.78) 0%, rgba(11,15,20,0.30) 30%, rgba(11,15,20,0) 56%)`): Soft vignette behind `StoryCard` with zero box edge.
- **Tuner Needle Glow** (`box-shadow: 0 0 8px <active-bay-accent>`): Subtle bloom along the active FM needle.

### Named Rules
**The Flat-Chrome, Deep-World Rule.** Let the 3D gallery, lighting, and framed works carry depth; keep buttons, drawers, captures, and editorial blocks flat and hairline-bounded.

## Shapes

Sharp architectural corners (`0px`) govern frames, drawers, colophons, plate bars, and hairline actions. Circles (`9999px`) appear only as `5px` Tuner Dial detents and the `6px` live broadcast carrier dot. Directional, check, and close icons use authored `1.4px` single-stroke SVGs (`src/components/Icons.tsx`).

## Components

Editorial restraint meets instrument-grade precision and human warmth, drawing from exhibition signage and analog broadcast instruments over boxed SaaS kits.

### Buttons
- **Shape:** Unboxed square edges (`0px`) with a `1px` kinetic hairline underline (`.editorial-action`, retracting cleanly on hover via `320ms cubic-bezier(0.16, 1, 0.3, 1)`).
- **Primary (`action-link-dark` / `action-link-paper`):** `bone` on `/` or `ink` on `/short` (`14px`, weight 500), paired with inline `14px` SVG arrows or `CheckIcon` confirmation on email copy.
- **Hover / Focus:** Shifts to `sodium` (dark) or `sodium-deep` (paper); keyboard focus draws a `1.5px` outline offset `3px`.
- **Secondary / Ghost (`nav-control-dark`):** Plain `fog` or `graphite` label transitioning to primary ink on hover (`30%` opacity disabled).

### Cards / Containers
- **Corner Style:** Square (`0px`), flat by default.
- **Background:** Unboxed over corner scrim on `/` (`StoryCard`); solid `night` with `1px` left hairline on `LinerNotesDrawer`; `1px`-framed figures with archival plate footers on `/short`.

### Inputs / Fields
- **Style:** Minimal `56px` native volume slider shown only when sound is enabled, tinted with `sodium` accent and global `1.5px` focus ring.

### Navigation
- **Top HUD (`/`):** Transparent bar with `M≈M` return button left, live carrier dot + `MHz` coordinate readout centered on desktop, and `Sound`, `Calm` | `Short edition`, `Index` right; `Index` opens a translucent nocturnal station directory (96% opacity).
- **Sticky Header (`/short`):** Translucent cool-paper bar (92% opacity) with `1px` `rule` bottom border, light `M≈M` mark, `Work` / `About` / `Contact`, `Print`, and `Open 3D studio`.

### Signature Component: Analog Frequency Tuner Dial
Bottom-pinned `87.5 — 108.5 MHz` hairline rail flanked by `88` and `108` band edges, 21 graduated ticks, clickable `5px` detents, `12px` station labels, `Prev`/`Next` controls, and a `2px × 22px` accent needle gliding (`500ms ease-out`) to the active bay.

### Signature Component: M≈M Bridge Monogram
Two square-cap `M` uprights (`2.2px` stroke) joined by twin sinusoidal carrier waves (`sodium`/`sodium-deep` plus horizon glow) drifting slowly (`4s`/`5s`) and pausing cleanly under `Calm` or `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** lead every section, bay overlay, drawer, and project directly with its `Melodrama` heading and anchor numeric `Azeret Mono` telemetry underneath.
- **Do** use only the documented `type-*` ramp (`Melodrama`, `Zodiak` italic, `Cabinet Grotesk`, `Azeret Mono`) self-hosted in `public/fonts/`.
- **Do** verify contrast ratios, `>= 12px` UI floors, `< 80ch` line lengths, focus rings, reduced motion, and WebGL-to-`/short` fallback on desktop and mobile.
- **Do** keep UI chrome flat and hairline-driven while letting 3D gallery architecture, directional lighting, and single-frame fine-art photography provide depth.
- **Do** preserve clear factual boundaries between independent ventures (`FieldSum`, `AFTERLIGHT`), collaborative builds (`Living Flood Map`), emerging concepts (`Best of Africa`), and pending studio slots (`Meraki Photography`).

### Don't:
- **Don't** place uppercase eyebrows above headings, add one-sided quote accent bars, or apply monospace as a decorative costume on non-numeric labels.
- **Don't** default to generic SaaS aesthetics — floating drop-shadow cards, excessive pill badges, decorative gradients, or gratuitous glassmorphism — unless a real narrative or functional need justifies them.
- **Don't** use raw Unicode arrows (`→`, `←`, `↗`) where authored single-stroke SVG icons (`src/components/Icons.tsx`) belong.
- **Don't** reintroduce AI mural placeholders, split photo collages, blocky plinth props, or raw webpage screenshots glued onto 3D walls.
- **Don't** ship external Google Fonts links or unused `.woff2` files alongside the self-hosted font stack.
