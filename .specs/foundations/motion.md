# Motion

Status: Ready · Tokens: `--duration-*`, `--ease-gr` in `../tokens.css`

Quiet and quick. Motion confirms what happened; it is never the only signal.

| Token | Value | Used for |
| --- | --- | --- |
| duration-fast | 120 ms | Hover, press, focus, check, switch and selection changes |
| duration-base | 200 ms | Menus, popovers and tooltips: fade in and rise 8 px. Image fade-in. Accordion. |
| duration-slow | 320 ms | Dialog fade and scale from 96% to 100%; sheet slide; toast slide-in |
| ease-gr | cubic-bezier(0.2, 0.7, 0.2, 1) | Every transition and animation. |

## Rules

1. **Closing is 30% faster** than opening (menu 140 ms, dialog 220 ms).
2. Animate only `opacity`, `transform`, `background-color`, `border-color`, `color`. Never width, height, top or left (the accordion uses `grid-template-rows: 0fr → 1fr`).
3. No bounce, no spring, no looping decoration. Only loading indicators loop.
4. Loading: Spinner turns 360° in 0.8 s, linear. Skeleton shimmer sweeps in 1.4 s, linear, looping.
5. Press feedback: primary buttons move 1 px down (`translateY(1px)`) while pressed.
6. Menus and popovers rise from the trigger's side: they enter from 8 px toward the trigger and fade. Dialogs scale from 96%. Sheets slide from the bottom edge.
7. Toasts slide in from the edge they are anchored to and fade out. They never push the page.
8. **Reduced motion** (`prefers-reduced-motion: reduce`): no transform, scale, slide or loop; opacity and colour changes stay at 1 ms. The spinner stays a static ring (it keeps its accessible "Loading" name), and the skeleton is a static `raised` block. `tokens.css` contains the global reset; each component must still be checked.

## Check

- [ ] Every transition uses the tokens, not literal times.
- [ ] With reduced motion on, nothing moves or scales.
