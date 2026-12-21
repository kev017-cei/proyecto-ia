---
name: Blueprint Precision
colors:
  surface: '#f8f9ff'
  surface-dim: '#ccdbf2'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e5efff'
  surface-container-high: '#dbe9ff'
  surface-container-highest: '#d4e4fa'
  on-surface: '#0d1c2d'
  on-surface-variant: '#45464d'
  inverse-surface: '#233143'
  inverse-on-surface: '#e9f1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271901'
  on-tertiary-container: '#98805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#f8f9ff'
  on-background: '#0d1c2d'
  surface-variant: '#d4e4fa'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: '0'
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.08em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 12px
    letterSpacing: 0.1em
spacing:
  gutter: 1.5rem
  gutter-mobile: 0.75rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes an architectural, technical wireframe aesthetic for festival planning and schedule prototyping. It balances the utilitarian precision of a master blueprint with modern digital product ergonomics. 

The visual style is strictly Minimalist Brutalism meets Blueprint Drafting:
- Crisp linear boundaries, deliberate structural grids, and functional alignment markers replace decorative embellishments.
- Placeholders, crosshairs, schematic axes, and dimensional annotations make the prototype transparently functional and immediately understandable.
- The interface evokes clarity, rigor, discipline, and production readiness, stripping away chromatic distractions to focus entirely on layout hierarchy, event scheduling, and spatial relationships.

## Colors

The palette is strictly grayscale, referencing physical architectural vellum and blueprint line art:

- **Canvas & Backgrounds**: Base background is pure white (`#ffffff`). Secondary container panels and side rails rely on slate tint `#f8fafc`. Recessed wells, table headers, and inactive states utilize `#f1f5f9`.
- **Structural Outlines & Rules**: Primary boundaries and active strokes are rendered in deep slate (`#0f172a`). Structural grid dividers and secondary bounding boxes use `#cbd5e1`. Tertiary borders, guidelines, and dimensional ticks use `#94a3b8`.
- **Ink & Typography**: Primary high-contrast text and interactive surface fills use `#0f172a`. Secondary metadata, dimensional specs, and supporting text use `#64748b`. Placeholder annotations use `#94a3b8`.
- **Interactive Inversion**: Buttons and active selections invert the surface using `#0f172a` as background and `#ffffff` as text, maintaining absolute contrast without introducing chromatic hue.

## Typography

The typography couples the engineered structure of **Space Grotesk** with the strict, data-driven clarity of **JetBrains Mono**:

- **Headlines (`Space Grotesk`)**: Rendered with firm geometric authority and tight tracking. Festival stages, venue sections, and prototype screen names use sentence case or full uppercase depending on tier.
- **Labels & System Meta (`JetBrains Mono`)**: All interactive markers, timestamps, dimensional callouts, system statuses, badges, and technical IDs are set in uppercase monospaced text.
- **Micro-Copy Rules**: Technical labels utilize explicit letter spacing to ensure scannability at small scales (10px–13px) against borders or inside schematics.

## Layout & Spacing

The layout model is anchored by an uncompromising 12-column desktop grid with modular architectural coordinates:

- **Desktop Framework**: Desktop layouts enforce a 1440px max containment or edge-to-edge docking with `margin: 2rem` and `gutter: 1.5rem`. Layout components align with vertical border guidelines that span full container heights.
- **Modular Rhythm**: Spacing scales strictly along multiples of 4px/8px (`0.25rem` through `2.5rem`). Layout components do not employ arbitrary offset spacing; all paddings align strictly against component borders.
- **Responsive Behavior**:
  - **Desktop (1024px+)**: 12 columns. Multi-panel timeline controls, stage matrices, and persistent technical sidebars remain pinned.
  - **Tablet (768px - 1023px)**: 8 columns. Sidebar collapses into an accordion schematic drawer; gutters reduce to `1rem`.
  - **Mobile (<768px)**: 4 columns. All multi-column wireframe modules stack linearly. Margins reduce to `1rem`, gutters to `0.75rem`.

## Elevation & Depth

This system intentionally eliminates traditional drop shadows, blurs, and skeuomorphic gradients in favor of **Structural Planar Elevation**:

- **Zero-Shadow Rule**: Elevation is communicated solely through border hierarchy and planar tones (`#ffffff` resting on `#f8fafc`, framed by `#cbd5e1` or `#0f172a`).
- **Surface Layering**:
  - `Base`: Canvas wash (`#f8fafc`).
  - `Level 1 (Panels & Cards)`: Surface white (`#ffffff`) bounded by a 1px solid stroke of `#cbd5e1`.
  - `Level 2 (Active Modals & Drawers)`: Surface white (`#ffffff`) bounded by a high-contrast 2px solid stroke of `#0f172a`.
- **Structural Blueprint Accents**: Modals and key cards feature 4px corner tick marks (crosshair indicators) instead of ambient shadows to designate overlay depth.

## Shapes

The shape system is strictly sharp (`0` / 0px radius across all elements):

- Every card, button, tag, table cell, and modal dialog features precise 90-degree corners.
- Round geometry is reserved solely for standard radio buttons and circular technical origin points / schematic status dots.
- Outer boundaries snap cleanly against grid guides to reinforce drafting table authenticity.

## Components

### Buttons
- **Primary**: Background `#0f172a`, foreground `#ffffff`, border 1px solid `#0f172a`. Typography: `label-md`, uppercase. Hover: background `#1e293b`. Active: outline offset 2px solid `#0f172a`.
- **Secondary / Ghost**: Background transparent, foreground `#0f172a`, border 1px solid `#0f172a`. Hover: background `#f1f5f9`.
- **Outline Subtle**: Background `#ffffff`, foreground `#64748b`, border 1px solid `#cbd5e1`. Hover: border `#0f172a`, text `#0f172a`.
- **Button Sizing**: Compact (32px height, 12px padding x) and Standard (40px height, 16px padding x). All with 0px border radius.

### Blueprint Placeholder Boxes
- Dedicated container for stage setups, artist photos, map regions, and asset mockups.
- Fill `#f8fafc`, outer border 1px solid `#94a3b8`.
- Drawn with fine 1px diagonal corner-to-corner cross lines (`SVG` or CSS linear gradient) or centered coordinate crosshair (`+`).
- Center label displayed in `label-sm`, monospace uppercase: `[ASSET: STAGE_MAIN_01 // 16:9]`.

### Chips & Badges
- Background `#f1f5f9`, border 1px solid `#94a3b8`, padding 2px 8px.
- Typography: `label-sm`, uppercase JetBrains Mono.
- Status Chips: Selected/Active chips invert to fill `#0f172a` with text `#ffffff`.

### Input Fields & Controls
- Input fields: Background `#ffffff`, border 1px solid `#0f172a`, height 40px, padding 0 12px. Typography: `body-md`. Focus state uses 2px border `#0f172a` without halo glow.
- Checkboxes: 16x16px square, border 1px solid `#0f172a`, radius 0px. Selected state fills with `#0f172a` with a white checkmark or inner solid square.
- Radio buttons: 16x16px circular wire, border 1px solid `#0f172a`, checked state contains a solid centered dot (`#0f172a`).

### Cards & Schedules
- Background `#ffffff`, border 1px solid `#cbd5e1`.
- Header separator: 1px border-bottom `#cbd5e1`.
- Timeline slots / Stage blocks: Structural grid cells framed with 1px borders, carrying start/end times in `label-md` and artist designations in `headline-sm`.