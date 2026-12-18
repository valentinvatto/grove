# Group 6 · Feedback

Status: Ready · Depends on: Actions (IconButton, Button, Spinner), Text, Overlays tokens (floating layer look)
Build order: Skeleton, ProgressBar, Alert, EmptyState, Toast (+ ToastRegion).

Tone icons (Lucide) are used by Alert and Toast. Never convey tone by colour alone: every tone has its icon and the app's own text.

| Tone | Icon | Colour role | Soft background |
| --- | --- | --- | --- |
| neutral | `Info` | `ink-soft` | `raised` |
| info | `Info` | `info` | `info-soft` |
| success | `CircleCheck` | `success` | `success-soft` |
| warning | `TriangleAlert` | `warning` | `warning-soft` |
| danger | `OctagonAlert` | `danger` | `danger-soft` |

---

## Skeleton

**Use.** A placeholder while content loads, shaped like the content.

```tsx
type SkeletonProps = {
  variant?: 'text' | 'rect' | 'circle'; // default 'rect'
  /** text only: number of lines. Default 3. The last line is 60% wide. */
  lines?: number;
  /** rect only: share of the parent's width. */
  width?: 'full' | '1/2' | '1/3' | '2/3' | '3/4'; // default 'full'
  height?: 'sm' | 'md' | 'lg' | 'xl'; // 1rem, 3rem, 6rem, 12rem. Default 'md'
  /** circle only. */
  size?: 24 | 32 | 40 | 48 | 64 | 96;
};
```

- Fill: a horizontal gradient from `raised` to `edge` and back (shimmer), sweeping in 1.4 s linear, looping. Reduced motion: static `raised`.
- Radius: `text` lines `rounded-control` (height 1 rem, gap 12); `rect` `rounded-card`; `circle` full.
- `aria-hidden="true"`. The loading container sets `aria-busy="true"` (the app does this).
- Done when: [ ] shimmer stops under reduced motion; [ ] text lines vary the last line to 60%.

---

## ProgressBar

```tsx
type ProgressBarProps = {
  label: string; // required (may be visually hidden with `hideLabel`)
  hideLabel?: boolean;
  value?: number; // 0 to maxValue
  minValue?: number; // default 0
  maxValue?: number; // default 100
  isIndeterminate?: boolean;
  showValue?: boolean; // percent text at the right of the label. Default false
  size?: 'sm' | 'md'; // track 4 or 8 px. Default 'md'
  formatOptions?: Intl.NumberFormatOptions; // default percent
};
```

- Track `edge`, fill `primary-text`, both `rounded-pill`, full width. The fill grows in 200 ms using `transform: scaleX` with its origin at the left (never animate `width`).
- Indeterminate: a `primary-text` bar 40% wide slides left to right in 1.4 s, linear, looping. Reduced motion: a static 40% bar.
- Header row (when label visible): label `label` token ink left, value `label` tabular `ink-soft` right, gap 8 to the track.
- `role="progressbar"` with `aria-valuenow/min/max` (React Aria).
- Done when: [ ] determinate and indeterminate in the gallery; [ ] value text readable by screen readers.

---

## Alert

**Use.** An inline message inside a page or form. Not a toast.

```tsx
type AlertProps = {
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'; // default 'info'
  title?: string;
  children?: React.ReactNode; // body text
  action?: React.ReactNode; // a Button (outlined, size sm) or Link
  onDismiss?: () => void; // shows an X IconButton when set
  icon?: LucideIcon; // overrides the tone icon
};
```

| Part | Value |
| --- | --- |
| Container | fill = tone soft background, 1 px border = tone colour mixed 40% into `surface` (`color-mix`), `rounded-card`, padding 16 (24 from `sm`), gap 16 |
| Icon | 24 px, tone colour, top-aligned with the first line |
| Title | `label` token, `ink` |
| Body | `body-sm`, `ink-soft`, 4 px under the title |
| Action | below the text on phones, right side from `md` |
| Dismiss | ghost IconButton size sm, `aria-label="Dismiss"` |
| Role | `alert` for danger and warning, `status` for the rest |

Done when: [ ] all five tones; [ ] dismiss removes it and keeps focus sensible (moves to the container's previous focusable); [ ] contrast 4.5:1 on each soft background.

---

## EmptyState

**Use.** When there is nothing to show: no favourites, no results, an error loading.

```tsx
type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode; // Button or Link
  tone?: 'neutral' | 'danger'; // default 'neutral'. danger tints the icon
  /** Heading element. Default 'h2'. */
  headingLevel?: 2 | 3 | 4;
};
```

- Centred Stack, gap 16, vertical padding 48 (64 from `md`), horizontal padding 24, max-width 28rem for the text.
- Icon: 32 px `ink-soft` (danger: `danger`) inside a 64×64 `raised` circle with a 1 px `edge` border.
- Title: `Text variant="h3"`. Description: `body`, `ink-soft`, balanced. Action: gap 8 below.
- Not interactive itself. Done when: [ ] neutral and danger; [ ] works inside a Surface and on the bare page.

---

## Toast and ToastRegion

**Use.** A brief message after an action ("Station saved"). Not for blocking errors.

```tsx
// Place once, inside ThemeProvider:
function ToastRegion(): JSX.Element;

// Anywhere:
const toast: {
  show(options: ToastOptions): string; // returns the id
  dismiss(id: string): void;
  clear(): void;
};

type ToastOptions = {
  title: string;
  description?: string;
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info'; // default 'neutral'
  icon?: LucideIcon; // overrides the tone icon
  action?: { label: string; onPress: () => void }; // e.g. Retry (outlined Button, size sm)
  /** ms before it closes; 0 keeps it until dismissed. Default 6000 (danger: 0). */
  timeout?: number;
};
```

Built on React Aria's toast queue (`UNSTABLE_ToastQueue` / `UNSTABLE_ToastRegion`, or the stable names of the installed version).

| Part | Value |
| --- | --- |
| Region | fixed, bottom-end with 24 px margin from `sm`; full width minus 16 px, bottom-centre on phones. `z-index` above dialogs. Safe-area inset respected. |
| Toast | `raised`, 1 px `edge`, `rounded-dialog`, `shadow-float`, width `min(100%, 26rem)`, padding 16 (20 inline start), gap 16 |
| Icon | 24 px, tone colour |
| Divider | 1 px `edge`, full height, between icon and text |
| Title | `label` token, `ink`. Description `body-sm` `ink-soft`, 4 px below |
| Action | outlined Button size sm at the end |
| Close | ghost IconButton size sm, `X`, `aria-label="Dismiss"` |
| Stack | newest at the bottom; at most 3 visible (older ones wait in the queue); gap 12 |

Behaviour: the timer pauses on hover and while focus is inside; Escape or the X closes the focused toast; a toast with an action never auto-closes under 10 s. Announced politely (`aria-live="polite"`; danger assertive). Motion: slide in from the anchored edge and fade, 320 ms; leaving 220 ms; reduced motion: opacity only.

Done when: [ ] show, stack and dismiss in the gallery; [ ] timer pauses on hover; [ ] a screen reader announces the title and description; [ ] the region does not block the page behind it (pointer events only on toasts).
