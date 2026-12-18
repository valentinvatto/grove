# Interaction states and accessibility

Status: Ready

## State rules for every interactive component

| State | Rule |
| --- | --- |
| Rest | The variant's own look. |
| Hover | Only on pointers that hover (`@media (hover: hover)`). Nothing is ever hover-only. 120 ms. |
| Pressed | Darker fill than hover; primary also moves 1 px down. |
| Focus | `:focus-visible` only: 2 px `focus-ring` outline, 2 px offset, on every interactive element. Never remove it. Never hide it behind another element. |
| Selected | Per component, always more than colour (fill plus check, underline or weight). |
| Disabled | `raised` fill (or no fill for ghost and text), `ink-disabled` text and icons, border `edge`, `cursor: not-allowed`, no hover or press reaction. Use `aria-disabled` or the native `disabled` through React Aria. |
| Loading | Content replaced by a Spinner of the same size; width does not change; the control ignores presses; `aria-busy="true"`. |
| Invalid | `danger` border (1.5 px) and message in `danger` with a 16 px icon, linked with `aria-describedby`. |

When states combine, priority is: disabled > loading > invalid > pressed > focus > hover > rest. Focus ring always shows on top of any state, even invalid.

## Button-like controls

| Variant | Rest | Hover | Pressed |
| --- | --- | --- | --- |
| primary | fill `primary`, text `on-primary` | fill `primary-hover` | fill `primary-pressed`, 1 px down |
| outlined | transparent, border `edge-strong`, text `ink` | fill `raised`, border `ink-soft` | fill `edge` |
| ghost | transparent, text `ink` | fill `raised` | fill `edge` |
| danger | fill `danger`, text `on-status` | `danger` mixed 12% with white | `danger` mixed 12% with black |
| link | text `primary-text`, underline | text `primary-text-hover` | text `primary-text-pressed` |

Mixing for the danger states uses `color-mix(in srgb, var(--gr-danger) 88%, white)` and `... 88%, black`. These live in `tokens.css`-level rules in the component style, not in the palette.

## Inputs

| State | Border | Fill | Other |
| --- | --- | --- | --- |
| rest | 1 px `edge-strong` | `canvas` | placeholder `ink-muted` |
| hover | 1 px `ink-soft` | `canvas` | none |
| focus | 1.5 px `primary-text` | `canvas` | plus the focus ring is the border: no extra outline |
| invalid | 1.5 px `danger` | `canvas` | message below in `danger` |
| disabled | 1 px `edge` | `raised` | text `ink-disabled` |
| read-only | 1 px `edge` | `surface` | text `ink`; focusable |

## Accessibility baseline (applies to everything)

1. Built on **React Aria Components** for behaviour, focus, keyboard, touch and screen readers. Do not hand-build what it provides.
2. Every interactive element has an accessible name, a visible focus style, and works by keyboard alone.
3. Touch targets at least 44 px.
4. Text contrast at least 4.5:1; borders of controls and icons that carry meaning at least 3:1.
5. Never meaning by colour alone.
6. Respect `prefers-reduced-motion`.
7. Respect text size and zoom: `rem` units, 200% zoom works with no loss of content or function.
8. Dialogs trap focus and return it to the trigger on close; menus and popovers close on Escape; toasts are announced politely (`aria-live="polite"`, errors `assertive`).
9. Page language is set by the app (`<html lang>`); components never hard-code a language except where the text comes from the app.
10. The library depends on no shell: no browser-specific APIs outside `useMediaQuery`.

## Check

- [ ] Every gallery demo passes automated axe checks.
- [ ] Every component can be fully operated with the keyboard alone.
