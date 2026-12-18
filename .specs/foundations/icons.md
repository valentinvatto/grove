# Icons

Status: Ready

## Library

**Lucide**, through the `lucide-react` package. Icons are never imported by apps from `lucide-react` directly in demos; everything goes through one wrapper so the style stays identical.

## Icon wrapper

```tsx
import type { LucideIcon } from 'lucide-react';

type IconProps = {
  /** A Lucide icon component, for example `Play` from lucide-react. */
  icon: LucideIcon;
  /** 16 inline in text, 20 in buttons (default), 24 icon buttons and navigation, 32 empty states. */
  size?: 16 | 20 | 24 | 32;
  /** Text for screen readers. Omit for decorative icons, which are hidden from them. */
  label?: string;
};
```

- Stroke width 2, `strokeLinecap="round"`, `strokeLinejoin="round"`, colour `currentColor`.
- Decorative icon: `aria-hidden="true"`, `focusable="false"`. With `label`: `role="img"` and `aria-label`.
- `flex-shrink: 0`. No fill.
- Export `Icon` from `@valentinvatto/grove/icons` together with a re-export of the Lucide icons the library itself uses, so apps may import them from one place.

## Sizes

| Size | Used in |
| --- | --- |
| 16 | Inline with text, badges, field message icons |
| 20 | Inside buttons (default), menu items, input adornments, toasts |
| 24 | Icon-only buttons (the button is 48 px), navigation, alerts |
| 32 | Empty states and error pages |

## Rules

1. An icon-only control **always** has an accessible name (`aria-label`).
2. Icons never carry meaning alone: pair with text, or give the control a name and a tooltip.
3. Icon colour follows the text colour of its control (`currentColor`).
4. Directional icons (arrows, chevrons) do not flip; Grove is left-to-right only.
5. Bundle only icons that are used (named imports; no namespace import).

## Check

- [ ] Every icon renders with a 2 px stroke and round ends at all four sizes.
- [ ] An icon-only IconButton without a name is a TypeScript error.
