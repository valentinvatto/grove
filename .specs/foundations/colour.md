# Colour

Status: Ready · Values live in `../palettes/grove.ts`. Components use role names, never hex values.

Dark only. A near-black, slightly green canvas with warm off-white text and one accent: Grove Street green.

## Roles and use

| Role | Value | Use | Tailwind |
| --- | --- | --- | --- |
| canvas | #0E100C | The page. Also the fill of inputs. | `bg-canvas` |
| surface | #171A14 | Cards, panels, table rows area | `bg-surface` |
| raised | #1F2319 | Menus, dialogs, popovers, hover fills | `bg-raised` |
| edge | #2A2E22 | Card borders, dividers, table lines | `border-edge` |
| edge-strong | #70765F | Borders of inputs, outlined buttons, checkboxes (3.7:1 on surface) | `border-edge-strong` |
| ink | #F3F0E5 | Titles, labels, text on dark, icons | `text-ink` |
| ink-soft | #C9C7B8 | Body text (the page default) | `text-ink-soft` |
| ink-muted | #A3A695 | Captions, hints, placeholders | `text-ink-muted` |
| ink-disabled | #7A7E6C | Text of disabled controls only | `text-ink-disabled` |
| primary | #008000 | Fills only: the main action, selected states | `bg-primary` |
| primary-hover | #008A00 | Hover of a primary fill | `bg-primary-hover` |
| primary-pressed | #006B00 | Pressed primary fill | `bg-primary-pressed` |
| on-primary | #FFFFFF | Text and icons on a primary fill (5.1:1) | `text-on-primary` |
| primary-text | #4CC24C | Green drawn thin on dark: links, icons, lines and bars up to 8 px (7:1 or better) | `text-primary-text`, `border-primary-text` |
| primary-text-hover, -pressed | derived | `primary-text` mixed 25% with white, 12% with black | `text-primary-text-hover`... |
| danger | #FF8A6B | Destructive actions and error text, borders and icons | `bg-danger`, `text-danger` |
| warning | #F6C453 | Cautions | `bg-warning` |
| success | #6FE3A5 | Confirmation | `bg-success` |
| info | #7CC4FF | Neutral information | `bg-info` |
| on-status | #12140B | Text and icons on a filled status colour | `text-on-status` |
| *-soft | derived | 14% of the colour mixed into `surface`: tinted backgrounds of alerts and badges | `bg-danger-soft`... |
| focus-ring | #F3F0E5 | Focus outline | `outline-focus-ring` |
| scrim | rgba(6,7,5,.72) | Dim layer behind dialogs and sheets | `bg-scrim` |

## Rules

1. Text on `canvas`, `surface` or `raised` is `ink`, `ink-soft` or `ink-muted`, or `primary-text` or a status colour. All pass 4.5:1. **Never `primary` as text:** it is 3.1 to 3.7:1 on dark, so it is a fill only.
2. Every filled colour has its `on-` colour: primary → on-primary; any status fill → on-status.
3. **Never carry meaning by colour alone.** Errors have an icon and a message; selected items have a fill and a check or underline; status badges have a word.
4. Green is for the one most important thing in view. At most one primary button per section.
5. Hover and pressed on non-primary controls use `raised` and `edge` fills (see `states.md`).
6. Selected state of tabs, segmented controls, menu items, radio and checkbox is `primary` fill with `on-primary` content, or a `primary-text` indicator on a plain surface where the spec says so.
7. Never use a Tailwind default colour (`zinc`, `lime`...). `tokens.css` removes them.

## Check

- [ ] The palette test in `../theme.md` passes.
- [ ] No hex, `rgb()` or `hsl()` appears outside `src/palettes/`.
