# Spacing, container and breakpoints

Status: Ready · Tokens: `../tokens.css` · Components: `../layout.md`

**The design must feel spacious.** The original concept sheets were drawn small. Build to the real sizes here, never smaller.

## Spacing scale

One scale, Tailwind's 0.25rem step. Only these multipliers are allowed in components:

| Multiplier | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24 | 32 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| rem | 0.25 | 0.5 | 0.75 | 1 | 1.5 | 2 | 3 | 4 | 6 | 8 |
| px | 4 | 8 | 12 | 16 | 24 | 32 | 48 | 64 | 96 | 128 |
| name | 2xs | xs | sm | md | lg | xl | 2xl | 3xl | 4xl | 5xl |

## Where each step is used

| Situation | Spacing |
| --- | --- |
| Icon to its label (also inside buttons) | 8 |
| Between items of one group (chips, buttons in a row) | 12 |
| Label to its field, title to its text | 8 |
| Between fields in a form | 24 |
| Card padding | 16 on phones, 24 from `sm`, 32 for large cards and dialogs |
| Gap between cards in a grid | 24 (16 on phones) |
| Between groups inside a section | 32 to 48 |
| Between page sections | 64 (phones) to 96 (desktop); heroes up to 128 |
| Side gutter of the page | 16, 24, 32, 48 (see below) |

## Container

| Name | Max width | Use |
| --- | --- | --- |
| content | 1280 px (80rem) | Default page width. |
| wide | 1536 px (96rem) | Heroes, banners, full-width image bands. |
| text | 68ch (about 680 px) | Articles, forms, legal text, anything read in lines. |

The content is **centred**. The side gutter is 16 px (base), 24 (≥640), 32 (≥1024), 48 (≥1440) and sits outside the max width.

## Breakpoints (min-width)

| Name | Width | Typical device |
| --- | --- | --- |
| base | 0 (design floor 360) | Phone |
| sm | 640 px | Large phone, small tablet |
| md | 1024 px | Tablet landscape, small laptop |
| lg | 1440 px | Laptop, desktop |
| xl | 1920 px | Large desktop; 4K at 200% scaling |

Write styles mobile first (`base`, then `sm:`, `md:`, `lg:`, `xl:`).

## Large and 4K screens

A 4K display (3840 px) usually runs at 150–200% scaling, so the browser reports 1920–2560 CSS px. Everything is in `rem`, so scaling works. Above 1920 px nothing grows: the container stays at its max width, centred, and the canvas colour fills the sides. Images and hero artwork must stay sharp at 2x pixel density (supply `srcSet`).

## Control sizes

| Token | Height | Use |
| --- | --- | --- |
| control-sm | 40 px (44 px under a coarse pointer) | Dense places only: table actions, chips |
| control-md | 48 px | **Default** for buttons, inputs, selects, tabs |
| control-lg | 56 px | Hero actions |

Interactive targets are at least 44×44 px on touch with at least 8 px between neighbours. A smaller visible control gets an invisible hit area to reach 44 px.

## Check

- [ ] Default button, input and select are 48 px high.
- [ ] Card padding is 24 px on a 1280 px screen.
- [ ] At 2560 px the content is 1280 px wide and centred.
- [ ] 200% zoom produces no horizontal scrolling and no overlap.
