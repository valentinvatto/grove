# Typography

Status: Ready · Tokens: `../tokens.css` (`--font-*`, `--text-*`)

## Fonts

| Role | Family | Weights | Use |
| --- | --- | --- | --- |
| display | **Big Shoulders Display** | 800 (700 allowed) | `display`, `h1`, `h2`, `h3`: always UPPERCASE, `letter-spacing: 0` |
| text | **Figtree** | 500 body, 600 and 700 for emphasis and labels | Everything else |

- Both are open fonts under the SIL Open Font License. Download the variable fonts from Google Fonts (or the upstream repositories), convert or keep as `.woff2`, and **self-host** them in `src/fonts/` as `BigShouldersDisplay-Variable.woff2` and `Figtree-Variable.woff2`. Keep each font's `OFL.txt` next to it and list both in `src/fonts/LICENSE.md`.
- Subset to Latin plus Latin Extended (accented letters) to keep weight low. Total font weight must stay under 150 KB.
- `font-display: swap`. No request goes to Google at runtime.
- Fallbacks: display → `'Arial Narrow', sans-serif`; text → `system-ui, sans-serif`.
- Figtree has no italic: never use `<em>` styling with synthetic italics on display text; `<em>` in body text uses the browser's synthesized italic, which is acceptable.
- Numbers in times, counts and sliders use `font-variant-numeric: tabular-nums`.

## Scale (desktop, rem; 1rem = 16px)

| Variant | Size | Line height | Font and weight | Notes |
| --- | --- | --- | --- | --- |
| display | clamp(2.75rem, 1.667rem + 4.815vw, 6rem) → 44 px at 360 wide, 96 px at 1440 wide and up | 0.95 | display 800 | Hero titles only. |
| h1 | clamp(2.25rem, 1.833rem + 1.852vw, 3.5rem) → 36 to 56 px | 1 | display 800 | One per page. |
| h2 | clamp(1.875rem, 1.667rem + 0.926vw, 2.5rem) → 30 to 40 px | 1.05 | display 800 | Section titles. |
| h3 | clamp(1.5rem, 1.417rem + 0.37vw, 1.75rem) → 24 to 28 px | 1.1 | display 800 | Card group titles. |
| title | 1.375rem (22 px; 20 px under 640) | 1.3 | text 700 | Titles inside cards and rows. |
| body-lg | 1.25rem (20 px) | 1.6 | text 500 | Intro paragraphs. |
| body | 1.125rem (18 px; 16 px under 640) | 1.6 | text 500 | Default text. |
| body-sm | 1rem (16 px) | 1.5 | text 500 | Secondary text: card descriptions, toasts, alerts, table cells, menu descriptions. |
| label | 1.0625rem (17 px) | 1.25 | text 700 | Buttons, tabs, field labels, menu items. |
| caption | 0.875rem (14 px) | 1.45 | text 500 | Hints, metadata, badges. **The minimum size anywhere.** |

## Rules

1. Sizes are in `rem` only, so browser text size and zoom work. Never fix the root `font-size` in pixels. Check 200% zoom.
2. Nothing smaller than 14 px. Never use `text-xs` or an arbitrary size.
3. Line length at most 68 characters (`max-width: 68ch`).
4. Titles use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
5. Display text is uppercase through `text-transform`, not by typing capitals, so screen readers read it normally.
6. Use the `Text` component (`../layout.md`) rather than raw size classes in apps.
7. Links: `primary-text`, underlined (`text-underline-offset: 0.2em`, 1.5 px). Hover brightens to `primary-text-hover`. Never rely on colour alone: the underline stays.

## Check

- [ ] `font-display: swap` and no network request to a font host.
- [ ] `display` measures 44 px at 360 px wide and 96 px at 1440 px wide.
- [ ] Nothing renders below 14 px at 200% zoom or at 360 px wide.
