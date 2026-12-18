# Shape and depth

Status: Ready · Tokens: `--radius-*`, `--shadow-float` in `../tokens.css`

## Radius by role

| Token | px | Tailwind | Used by |
| --- | --- | --- | --- |
| radius-control | 6 | `rounded-control` | Buttons, inputs, selects, textareas, tabs, segmented controls, checkboxes |
| radius-card | 8 | `rounded-card` | Cards, panels, table containers, images, banners, skeleton blocks |
| radius-dialog | 12 | `rounded-dialog` | Dialogs, sheets (top corners), menus, popovers, tooltips, toasts |
| radius-pill | full | `rounded-pill` | Badges, chips, avatars when round, switch track and thumb, progress bar ends |

Radios and sliders thumbs are circles. A nested element's radius is never larger than its container's.

## Borders

- Flat surfaces: 1 px `edge`. Never a shadow.
- Controls: 1 px `edge-strong` for inputs and outlined buttons; a 1.5 px border is used when they are focused or invalid (see `states.md`).
- Floating layers: 1 px `edge`, plus the shadow.

## Depth

| Level | Fill | Edge | Shadow | Examples |
| --- | --- | --- | --- | --- |
| 0 page | canvas | none | none | Page |
| 1 flat | surface | edge | none | Cards, panels, tables |
| 2 floating | raised | edge | `shadow-float` (0 16px 48px, shadow colour) | Menus, popovers, tooltips, toasts, dialogs, sheets |

Overlays that cover the page (dialog, sheet) add a `scrim` layer behind them.

## Image treatment

Images and artwork sit in a `rounded-card` frame with a 1 px `edge` border. While loading they show a `raised` placeholder (the Skeleton block) and fade in over 200 ms.

## Check

- [ ] No flat surface has a shadow.
- [ ] Every radius used comes from the four tokens.
