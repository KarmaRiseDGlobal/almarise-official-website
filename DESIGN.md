---
name: AlmaRise D Brand
description: Sustainable fashion and lifestyle e-commerce label rooted in Indian craft for women and independent boutiques in Spain and the rest of Europe.
colors:
  warm-ivory: "#FAF7F2"
  soft-parchment: "#F4EFE5"
  white-asparagus: "#E1DBC9"
  aubergine-gleam: "#301728"
  warm-oat-line: "#DDD4C2"
  raw-hemp: "#B8AC96"
  muted-plum: "#543A4B"
  dusted-fig: "#755F6D"
  pickled-beet: "#4D243D"
  pressed-beet: "#63304F"
  blush-linen: "#EDE1E7"
  pine-grove: "#223631"
  lifted-moss: "#546652"
  sage-mist: "#E2E7DF"
  deep-sage: "#3F6249"
  warm-ochre: "#9C6B2F"
  madder-crimson: "#8E353A"
typography:
  display:
    fontFamily: "Syne, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Syne, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Syne, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
---

# Design system

## Overview

**AlmaRise D Brand** is the owned sustainable fashion and lifestyle e-commerce brand of **KarmaRise D Global**. Its visual identity must stay distinct from KarmaRise D Global's B2B corporate aesthetic while staying rooted in Indian textile craft and European everyday living.

This document records the confirmed color spectrum (evolved from Pantone 20-0124 TPM, 19-2420 TCX, 12-0104 TCX, 19-5406 TCX, and 19-5918 TCX) and typography system (`Syne` + `Jost`). Layout and component shape tokens remain open for the implementation pass.

## Colors

### Surfaces and borders

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Main canvas | `warm-ivory` | `#FAF7F2` | Primary page background and product photography gallery ground |
| Elevated surface | `soft-parchment` | `#F4EFE5` | Subtle tonal card step and hover backgrounds |
| Tonal band | `white-asparagus` | `#E1DBC9` | Alternating editorial bands, B2B/B2C callouts, and footer/surface contrast (Pantone 12-0104 TCX) |
| Deep surface | `aubergine-gleam` | `#301728` | Dark announcement bars, garment hangtags, and dark editorial bands (Pantone 20-0124 TPM) |
| Subtle border | `warm-oat-line` | `#DDD4C2` | Card hairlines, dividers, and resting form input borders |
| Strong border | `raw-hemp` | `#B8AC96` | Focus outlines, active borders, and secondary button outlines |

### Typography and inks

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary ink | `aubergine-gleam` | `#301728` | Headings, `AlmaRise D Brand` wordmark, and primary body copy (13.4:1 on `#FAF7F2`) |
| Secondary ink | `muted-plum` | `#543A4B` | Lead paragraphs and subheadings (7.5:1 on `#FAF7F2`) |
| Muted ink | `dusted-fig` | `#755F6D` | Metadata, helper text, and timestamps (4.6:1 on `#FAF7F2`) |
| Inverse ink | `warm-ivory` | `#FAF7F2` | Text on dark plum (`#301728`, `#4D243D`) and pine (`#223631`) surfaces |

### Brand, craft, and status accents

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary CTA | `pickled-beet` | `#4D243D` | Primary buttons, active navigation states, and key links (Pantone 19-2420 TCX) |
| Primary CTA hover | `pressed-beet` | `#63304F` | Hover and active press state for primary buttons |
| Soft plum tint | `blush-linen` | `#EDE1E7` | Selected option pills and soft highlight backgrounds |
| Botanical deep | `pine-grove` | `#223631` | B2B trade badges, craft accents, and dark botanical contrast (Pantone 19-5406 TCX) |
| Botanical mid | `lifted-moss` | `#546652` | **AlmaRise D Organic** and **AlmaRise D Home Decor** accents (evolved from Pantone 19-5918 TCX) |
| Botanical tint | `sage-mist` | `#E2E7DF` | Soft pill background paired with `pine-grove` text |
| Success | `deep-sage` | `#3F6249` | Waitlist confirmation and in-stock indicators |
| Warning | `warm-ochre` | `#9C6B2F` | One-of-a-kind / limited-piece notices |
| Error | `madder-crimson` | `#8E353A` | Form validation and error states |

## Typography

**AlmaRise D Brand** pairs `Syne` (sculptural, wide contemporary display sans) with `Jost` (clean geometric sans) via `next/font/local` (`@fontsource` WOFF2 subsets `latin` and `latin-ext` for deterministic offline builds and full `en-GB` and `es-ES` diacritic support). This pairing is intentionally separate from KarmaRise D Global's `Marcellus` and `Plus Jakarta Sans`.

| Role | Family | Weights | Size / Line height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Display (`h1`) | `Syne` | `600` | `3rem` (`48px`) / `1.16` | Hero headlines and major editorial statements |
| Headline (`h2`) | `Syne` | `600` | `2rem` (`32px`) / `1.2` | Section headings (`AlmaRise D Reborn`, `AlmaRise D Organic`, `AlmaRise D Home Decor`) |
| Title (`h3`, header) | `Syne` | `500`–`600` | `1.25rem` (`20px`) / `1.3` | Card titles and compact header wordmark |
| Body | `Jost` | `400` | `1rem` (`16px`) / `1.6` | Editorial copy, garment descriptions, and form helper text (`45ch`–`75ch` measure) |
| Label & Controls | `Jost` | `500`–`600` | `0.875rem` (`14px`) / `1.4` | Navigation links, buttons, badges, and form labels |

## Do's and Don'ts

- **Do** keep 80% of e-commerce and editorial surfaces in `warm-ivory` (`#FAF7F2`), `soft-parchment` (`#F4EFE5`), and `white-asparagus` (`#E1DBC9`) so colourful **AlmaRise D Reborn** saree fabrics lead visually.
- **Do** reserve `pickled-beet` (`#4D243D`) for primary actions, active states, and accent marks rather than large page backgrounds.
- **Do** use `aubergine-gleam` (`#301728`) instead of pure `#000000` for headings, body copy, and the `AlmaRise D Brand` wordmark on light grounds.
- **Don't** place dark plum or berry text on mid-tone dusty/muted backgrounds where contrast drops below WCAG 2.2 AA (4.5:1).
- **Don't** use `Syne` for dense body paragraphs, small form labels, or long Spanish UI copy; keep `Syne` for display and heading roles (`20px`+) and use `Jost` for reading and controls.
- **Don't** keep display `line-height` below `1.15` when using animated text masks, so descenders (`g`, `y`, `p`) never clip.
- **Don't** inherit KarmaRise D Global's visual tokens, fonts (`Marcellus` / `Plus Jakarta Sans`), or corporate B2B palette.
