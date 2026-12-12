# Design System — "Dark Ocean / Detection Frame"

Identity: a computer-vision developer. Recurring motif = **detection-frame corners** (`.frame-corners`) and **labelled bounding boxes** (avatar label `person · KibanDev`, project placeholders). Reveals are a top-down "scan" wipe.

## Colour tokens (CSS vars → Tailwind `bg-bg`, `text-muted`, `border-line`, …)
| Token | Dark | Light |
|---|---|---|
| bg | #050B14 | #F6F8FB |
| bg-2 | #0B1424 | #EDF1F7 |
| card | #101C2E | #FFFFFF |
| primary | #2563EB | #1D4ED8 |
| accent | #38BDF8 | #0369A1 |
| highlight | #22D3EE | #0E7490 |
| fg | #F8FAFC | #0B1424 |
| muted | #94A3B8 | #475569 |
| line (border) | #1E293B | #D5DDE8 |

Light values are darkened for WCAG AA contrast on light backgrounds.

## Typography
- Display / headings: Space Grotesk Variable (`font-display`), tight tracking.
- Body: Inter Variable (`font-sans`).
- Technical labels, chips, eyebrows: JetBrains Mono Variable (`font-mono`, `font-display: optional` → never shifts layout).
- Only `latin` + `vietnamese` subsets are loaded (`src/styles/fonts.css`).

## Components & rules
- Radius: cards 10px, buttons/chips 6–8px. No pill-everything.
- Section header: `index — EYEBROW` in mono + h2 + optional lead (`SectionHeading`).
- Bento grids for About and Skills; alternating split cards for Projects.
- Gradients only as soft background light (blurred blobs) — never on text or buttons.
- No neon glows, emoji, percentage bars, stock photos, fake metrics.

## Motion
- Hero: CSS keyframes (`anim-rise`, `anim-mask-up`) so it runs before hydration.
- Sections: `<Reveal>` / stagger (clip-path + 18px rise; text never faded).
- Nav indicator via shared `layoutId`; scroll progress bar; back-to-top; pointer glow only on fine-pointer, non-low-power devices.
- `prefers-reduced-motion`: CSS durations → 0, `MotionConfig reducedMotion="user"`, reveal skipped.
