---
version: "alpha"
name: "YEWUUE Abyssal Gold Boss Monograph"
description: "High-density, 120fps scroll-choreographed portfolio design system for YEWUUE (Kalis Lintang) anchored in an abyssal deep-teal and burnished gold palette."
colors:
  primary: "#ECB365"
  on-primary: "#041C32"
  primary-hover: "#F5C47C"
  deep-ground: "#041C32"
  navy: "#04293A"
  violet: "#064663"
  plum: "#0B5D7E"
  ink-primary: "#F3EFE6"
  ink-secondary: "#A8C2CE"
  border: "#1A526B"
typography:
  display-xl:
    fontFamily: "Unbounded"
    fontSize: "4.5rem"
    fontWeight: "800"
    lineHeight: "0.94"
    letterSpacing: "-0.03em"
  heading-lg:
    fontFamily: "Unbounded"
    fontSize: "2.25rem"
    fontWeight: "700"
    lineHeight: "1.05"
    letterSpacing: "-0.025em"
  heading-md:
    fontFamily: "Unbounded"
    fontSize: "1.375rem"
    fontWeight: "600"
    lineHeight: "1.18"
    letterSpacing: "-0.02em"
  body-lg:
    fontFamily: "Geist"
    fontSize: "1.125rem"
    fontWeight: "400"
    lineHeight: "1.5"
    letterSpacing: "0em"
  body-md:
    fontFamily: "Geist"
    fontSize: "1rem"
    fontWeight: "400"
    lineHeight: "1.55"
    letterSpacing: "0em"
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: "0.8125rem"
    fontWeight: "500"
    lineHeight: "1.35"
    letterSpacing: "0.02em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  2xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "12px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  stage-ground:
    backgroundColor: "{colors.deep-ground}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
  surface-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
  surface-violet:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
  surface-plum:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
  border-rule:
    backgroundColor: "{colors.border}"
    textColor: "{colors.ink-secondary}"
---

## Overview

Abyssal Gold Boss Monograph for **YEWUUE** (Kalis Lintang). Built around low-whitespace, full-bleed atmospheric chapters, 120fps zero-reflow animations, Lenis + GSAP ScrollTrigger 1:1 choreography, warm gold-rimmed ambient portrait integration, procedural boss creatures (Apex Wyvern, 22-segment stealth centipede, roaming Yewu companion, and Footer chase stage).

## Colors

Directly anchored in the user's pinned four-color palette (`#041C32`, `#04293A`, `#064663`, `#ECB365`):

- **Abyssal Midnight (`#041C32`):** Primary full-bleed arena ground and high-contrast ink on gold buttons (`9.8:1` AAA).
- **Deep Petrol Teal (`#04293A`):** Layered surface panels, cards, and armor base.
- **Ocean Steel Teal (`#064663`):** Mid-chapter atmospheric stage, elevated panels, and structural highlights.
- **Burnished Gold (`#ECB365`):** Primary CTA fill, hover sweeps, active scroll indicators, golden embers, and creature eyes.
- **Warm Ivory (`#F3EFE6`) & Sea-Mist Slate (`#A8C2CE`):** Crisp primary and metadata typography (`> 15:1` and `> 9:1` on `#041C32`).

## Typography

- **Unbounded** (`600–900`): Monumental display face for `YEWUUE` wordmark, hero backdrop, and section titles.
- **Geist** (`400–600`): Crisp geometric sans for concise hooks, navigation, and case studies.
- **JetBrains Mono** (`400–500`): Strictly for indices, stack tags, `⌘K` hints, and live WIB clock (`tabular-nums`).

## Layout

100% symmetrically centered `max-w-[1320px]` editorial containers across Hero (`100svh`), sticky horizontal Selected Work (`290vh` track), compact interactive About + Arsenal Magnetic Board, bold Contact stage, and Footer chase ledge.

## Elevation & Depth

Depth is established via deep oceanic teal tonal bands (`#041C32` -> `#04293A` -> `#064663`), crisp `1px` borders, gold L-bracket corner frames, and zero-reflow layered parallax.

## Shapes

Sharp `0px` architectural geometry (`rounded-none`) across buttons, frames, project cards, tech tiles, and `⌘K` palette. All buttons and utility triggers use borderless solid fills (`#ECB365` primary with `#041C32` ink; `#064663` -> `#0B5D7E` secondary/utility fills with `#F3EFE6` ink) rather than thin-outlined ghost boxes.

## Motion & Micro-interaction

- **120fps Zero-Reflow Engine:** All loops normalized with `dt` exponential damping; dimensions cached via `ResizeObserver`; offscreen creatures paused via `IntersectionObserver`.
- **Crisp 1:1 Scroll:** Lenis (`duration: 0.72`, cubic-out) paired directly with GSAP `scrub: true`.
- **Boss-Arena Creatures:** Procedural 11-joint sine-wave Wyvern (6 routes, 1-min auto interval + summon button), 22-segment stealth centipede hiding under cards/tiles, free-roaming eye-tracking `YewuCompanion`, and Footer chase runners.

## Voice & Content Strategy

Concise, punchy, answer-first English grounded in verified builds and milestones.

## Components

- **Navbar:** Fixed opaque `#041C32` bar with `Y` monogram + `YEWUUE`, rolling gold hover links, Flame summon trigger, `⌘K`, and gold scroll hairline.
- **YewuCompanion:** Free-roaming eye-tracking guardian with panic reactions during Wyvern sweeps.
- **FooterChaseStage:** Bidirectional chase animation running atop the footer top border.

## Do's and Don'ts

- **Do:** Maintain `#041C32 / #04293A / #064663 / #ECB365` harmony across every UI component and SVG creature, preserve `0px` geometry, and keep frame time under 8ms.
- **Don't:** Leave stray colors from old palettes, reintroduce layout reflows inside RAF loops, or use emojis as UI icons.
