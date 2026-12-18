# Group 2 · Actions

Status: Ready · Depends on: `../tokens.css`, `../layout.md` (Text), `../foundations/states.md`, `../foundations/icons.md`
Build order: Spinner, Button, IconButton, Link.

Shared rules: all states follow `../foundations/states.md`; all sizes and spacing follow `../foundations/space-and-layout.md`. Focus ring on every control. Built on React Aria Components (`Button`, `ToggleButton`, `Link`).

---

## Spinner

**Use.** Shows that something is loading. Used inside Button and by apps.

```tsx
type SpinnerProps = {
  size?: 16 | 20 | 24 | 32; // default 24
  /** Accessible name. Pass `null` when a parent already announces loading (as Button does). Default "Loading". */
  label?: string | null;
  /** 'primary' draws the arc in `primary-text`; 'current' uses the surrounding text colour. Default 'primary'. */
  tone?: 'primary' | 'current';
};
```

- An SVG ring: full circle track in `edge-strong` (opacity 0.5 when tone is `current`), plus a 25% arc in the tone colour. Stroke 2.5 px at sizes 16–24, 3 px at 32; round caps.
- Rotates 360° in 0.8 s, linear, forever. Reduced motion: static (the global reset stops it); the arc stays visible.
- With a `label`: `role="status"` plus visually hidden text. With `label={null}`: `aria-hidden="true"`.

**Done when:** [ ] four sizes in the gallery; [ ] inherits colour with `tone="current"`; [ ] announces "Loading" by default.

---

## Button

**Use.** Triggers an action or navigates. The app supplies the label, handler and meaning.

```tsx
type ButtonProps = {
  variant?: 'primary' | 'outlined' | 'ghost' | 'danger'; // default 'primary'
  size?: 'sm' | 'md' | 'lg'; // default 'md'
  startIcon?: LucideIcon;
  endIcon?: LucideIcon;
  isLoading?: boolean; // default false
  isDisabled?: boolean;
  fullWidth?: boolean; // default false
  /** Renders a link styled as a button. */
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset'; // default 'button'
  onPress?: (e: PressEvent) => void;
  children: React.ReactNode; // the label
};
```

```tsx
<Button startIcon={Play} onPress={tuneIn}>Tune in</Button>
```

### Anatomy and size

| Part | Value |
| --- | --- |
| Height | sm 40 (44 on touch), md 48, lg 56 (`h-control-*`) |
| Padding inline | sm 16, md 24, lg 32 |
| Gap icon to label | 8 |
| Icon size | sm 20, md 20, lg 24 |
| Label | `label` token, 700; sm uses `body-sm` (16) bold |
| Radius | `rounded-control` |
| Min width | md: 6rem (96) so short labels ("OK") do not look tiny |
| Border | 1.5 px on every variant (transparent on primary, ghost and danger) so sizes never shift |

### Variants

| Variant | Fill | Text and icon | Border |
| --- | --- | --- | --- |
| primary | `primary` | `on-primary` | transparent |
| outlined | transparent | `ink` | `edge-strong` |
| ghost | transparent | `ink` | transparent |
| danger | `danger` | `on-status` | transparent |

Hover, pressed, focus and disabled exactly as in `../foundations/states.md` (button-like controls table).

### Behaviour

- **Loading:** the label and icons become invisible (`visibility: hidden`, so the width stays), a Spinner (`tone="current"`, size 20) is centred, the button gets `aria-busy="true"`, ignores presses, and stays in the tab order but is not announced as disabled. The label remains for screen readers.
- `href` renders React Aria `Link` with the same look; `isDisabled` on a link removes `href` semantics via `aria-disabled`.
- Keyboard: Enter and Space press. Touch: the whole height is the target.
- `fullWidth`: `width: 100%`; content stays centred.
- On phones, button groups wrap and keep 12 px gaps.

### Motion
Background and border colour 120 ms ease; primary presses down 1 px. Reduced motion: no press movement.

### Edge cases
Long labels wrap to a second line only if `fullWidth`; otherwise labels never wrap (`white-space: nowrap`) and the app shortens them. An icon-only look must use IconButton. A label is always required.

### Done when
- [ ] 4 variants × 3 sizes × (rest, hover, pressed, focus, disabled, loading) in the gallery.
- [ ] Loading does not change the button width.
- [ ] Targets are 44 px or more on touch at every size.
- [ ] Renders a real `<a>` when `href` is set.

---

## IconButton

**Use.** A button that shows only an icon: close, play, favourite, menu. Also acts as a toggle.

```tsx
type IconButtonProps = {
  icon: LucideIcon;
  /** Required accessible name. */
  'aria-label': string;
  variant?: 'primary' | 'outlined' | 'ghost' | 'danger'; // default 'ghost'
  size?: 'sm' | 'md' | 'lg'; // default 'md'
  isLoading?: boolean;
  isDisabled?: boolean;
  onPress?: (e: PressEvent) => void;
  /** Makes it a toggle (ToggleButton, `aria-pressed`). */
  isSelected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Icon shown while selected (for example a filled heart). Default: same icon. */
  selectedIcon?: LucideIcon;
};
```

| Part | Value |
| --- | --- |
| Size | Square: sm 40 (44 touch), md 48, lg 56 |
| Icon | sm 20, md 24, lg 24 |
| Radius | `rounded-control` |

- Same variants and states as Button.
- **Selected state** (toggle): `aria-pressed="true"`; fill `primary-soft`, icon `primary-text`, and the icon changes to `selectedIcon` when given, drawn with `fill: currentColor`. This is more than colour. On the primary variant, selected keeps `primary` fill and adds a 2 px inner `on-primary` ring.
- Loading replaces the icon with a Spinner.
- Tooltip is the app's choice: wrap with `Tooltip` (group 5). The `aria-label` is mandatory and a TypeScript error if missing.

**Done when:** [ ] a missing `aria-label` fails type-checking; [ ] toggle works by keyboard and announces pressed; [ ] 44 px touch target at every size.

---

## Link

**Use.** Text that navigates, inline or standalone.

```tsx
type LinkProps = {
  href: string;
  /** Opens in a new tab with `rel="noopener noreferrer"`, shows an external icon and tells screen readers. */
  isExternal?: boolean;
  tone?: 'primary' | 'ink'; // default 'primary'
  isDisabled?: boolean;
  onPress?: (e: PressEvent) => void;
  children: React.ReactNode;
};
```

- Looks: text in `primary-text` (or `ink`), underlined (1.5 px, offset 0.2em), `font-weight` inherited (500 in body text, 700 when standalone with `label`). Hover: `primary-text-hover`; pressed: `primary-text-pressed`. The underline never disappears.
- External: appends a 16 px `ExternalLink` icon 4 px from the text, plus visually hidden " (opens in a new tab)".
- Inherits the size of its surroundings; never sets its own font size.
- Visited colour is not used.
- Minimum touch size: inline links inside paragraphs are exempt; standalone links get `min-height: 44px` and vertical padding.

**Done when:** [ ] external link opens in a new tab and has the hidden text; [ ] underline visible in every state; [ ] uses the router when `ThemeProvider` has `navigate`/`useHref`.

## Open
- Button `size="sm"` label size: **default** `body-sm` bold (16 px), never smaller.
