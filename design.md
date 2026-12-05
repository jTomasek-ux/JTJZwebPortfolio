# KUBIC STUDIO — design system

Calm, document-like, digital-first. The site borrows Notion’s *principles* — warm paper, one accent, decorative color only, pill CTAs, a single inverted hero — and keeps Kubic’s identity: Wallnutt for display, Neue Haas Grotesk for UI and body, mint as the structural accent.

`DESIGNnotion.md` is the behavior reference. This file is the source of truth for tokens and do/don’t.

## Brand

- **Name:** Kubic Studio
- **Line:** Digital-first design studio
- **Copyright:** ©2026 All rights reserved
- **Founded lockup:** C.2026
- **Beliefs date:** (Since 2024)

Do not invent a second wordmark. Do not use Notion blue, Notion indigo, Inter, or Notion illustrations.

## Color

| Token | Hex | Use |
| --- | --- | --- |
| Canvas soft | `#F6F5F4` | Default page ground, footer |
| Surface | `#FFFFFF` | Cards, nav, form fields |
| Ink | `#000000` | Headings, body, CTA label on mint |
| Ink secondary | `#31302E` | Supporting copy, footer |
| Ink muted | `#615D59` | Meta |
| Ink faint | `#A39E98` | Captions, placeholders |
| Hairline | `#E6E6E6` | Card borders, dividers |
| Primary | `#71F9A7` | Mint. Primary CTA fill and the only structural accent |
| Primary active | `#4FD48A` | Pressed mint |
| Night | `#111111` | Hero band only |
| On night | `#FFFFFF` | Type on the hero |

Mint CTAs use **ink** labels, not white (contrast). Nav and body links stay ink; mint paints the primary action, not long text.

**Decorative swatches only** — category dots, card header bands, hero chips. Never CTAs or section fills:

| Swatch | Hex | Typical use |
| --- | --- | --- |
| Terracotta | `#C45C26` | Interiors, art direction |
| Brass | `#C4A35A` | Brand identity |
| Sage | `#6B8F71` | Architecture, motion |
| Sky | `#7BA7C9` | Web design |
| Stone | `#8A8178` | Digital products |
| Mint chip | `#71F9A7` | Decorative chip when mint is not acting as a CTA |

No gradients. No heavy drop shadows. No dark-mode inversion. No second inverted band below the hero.

Selection: ink ground, surface type.

## Type

Two families, loaded through `next/font/local`. Do not add a third. Do not add Inter.

**Display — Wallnutt Corps Regular** (`app/fonts/WallnuttCorps-Regular.otf`)

Hero, section titles, card titles. Tracking `-0.055em`. Line-height ~1.05 so sentence-case Czech does not clip. Class: `type-display`. Weight-700 feel comes from size and tracking, not a bold cut.

**UI / body — Neue Haas Grotesk Display Pro** (`NeueHaasDisplayRoman.woff` / `NeueHaasDisplayMedium.woff`)

Nav, body, buttons, captions, eyebrows. Default `font-sans`. Roman (400) for body; Medium (500) for buttons and eyebrows.

Sentence case everywhere except eyebrows (12px, 500, uppercase, slight positive tracking).

| Role | Face | Size | Weight | Line height | Use |
| --- | --- | --- | --- | --- | --- |
| Display 1 | Wallnutt | 64px (clamp) | Regular | 1.05 | Hero |
| Display 2 | Wallnutt | 54px | Regular | 1.04 | Large section titles |
| Heading 1 | Wallnutt | 40px | Regular | 1.1 | Section headlines |
| Heading 3 | Wallnutt | 22px | Regular | 1.27 | Card titles |
| Body md | Neue Haas | 16px | 400 | 1.5 | Default copy |
| Body sm | Neue Haas | 15px | 400 | 1.33 | Nav, dense copy |
| Button | Neue Haas | 16px | 500 | 1.5 | Pill labels |
| Caption | Neue Haas | 14px | 400 | 1.43 | Footer, footnotes |
| Eyebrow | Neue Haas | 12px | 500 | 1.33 | Labels, badges |

## Layout

- **Base unit:** 8px.
- **Container:** centred, max-width 1200px, horizontal padding 24px.
- **Nav:** sticky white bar, hairline bottom. Wordmark left, Work / About / Contact centre-right, mint pill CTA right. Hamburger below 768px.
- **Hero:** full-bleed night band. The only inverted section.
- **Body sections:** warm canvas, large vertical gaps, no rules between sections.
- **Cards:** white on paper, 12px radius, 24px padding, hairline. Optional color-blocked header from the swatch palette.
- **Footer:** same canvas, caption type, lockup / mail / nav. No oversized wordmark.

## Radius

| Token | Value | Use |
| --- | --- | --- |
| xs | 4px | Inputs |
| sm | 5px | Menu rows |
| md | 8px | Utility buttons |
| lg | 12px | Feature cards, image wells |
| xl | 16px | Elevated collaborate card |
| full | 9999px | Marketing pills, swatch dots |

## Elevation

| Level | Treatment | Use |
| --- | --- | --- |
| 0 | Hairline only | Default cards |
| 1 | Soft layered shadow | Secondary pills, collaborate card, focused inputs |

```
0 0.175px 1.041px rgba(0,0,0,0.01),
0 0.8px 2.925px rgba(0,0,0,0.02),
0 2.025px 7.847px rgba(0,0,0,0.027),
0 4px 18px rgba(0,0,0,0.04)
```

## Motion

GSAP only (`gsap` + `@gsap/react` + `useGSAP`).

- Mobile nav: short fade / 8px slide. Not a full-screen takeover.
- Pill press: `scale(0.97)`.
- `prefers-reduced-motion: reduce` skips motion.

Do not add scroll-jacking, smooth-scroll libraries, or hover parallax.

## Components / pages

| Surface | Role |
| --- | --- |
| Header | Sticky surface bar |
| Hero | Night band, first viewport |
| Studio statement | Daylight rewrite of Beliefs |
| Featured work | 2-up project cards |
| Services | 2-up / 3-up swatch cards |
| Collaborate strip | Elevated card + mint pill |
| Footer | Caption lockup |
| `/work` `/about` `/contact` | Document pages on the same canvas |

## Do

- Reserve mint for the primary CTA (and decorative chips when it is not a button).
- Keep the page on warm canvas-soft; white is for cards, nav, and fields.
- Let swatches live only in illustrations, header bands, and category dots.
- Use pill radius for marketing CTAs and 4px for inputs.
- Define surfaces with hairline + the Level-1 shadow, never a hard cast.
- Reserve night for a single hero moment.

## Do not

- Paint a CTA or structural fill in any swatch colour.
- Introduce a second structural accent or Notion blue.
- Repeat the night band below the hero.
- Set body copy in Wallnutt or in all caps.
- Use invert-on-hover lists, 4vw full-bleed chrome, or a giant footer mark.
- Mix in Inter, Geist, or system UI as a design face.
