# Group 5 · Overlays

Status: Ready · Depends on: Actions, Text, Surface, `../foundations/shape-and-depth.md`, `../foundations/motion.md`
Build order: Popover (base), Tooltip, Menu, Dialog, ConfirmDialog, Sheet.

Built on React Aria Components: `Popover`, `Tooltip`, `Menu`, `Modal` + `Dialog`. All floating layers: fill `raised`, 1 px `edge`, `shadow-float`, radius `rounded-dialog` (tooltips `rounded-card`). They render inside the `ThemeProvider` root (see `../theme.md`) so the palette applies. Escape closes. Focus returns to the trigger on close.

---

## Popover

**Use.** A floating panel with any content, attached to a trigger.

```tsx
type PopoverProps = {
  trigger: React.ReactElement; // a pressable element, e.g. <Button> or <IconButton>
  children: React.ReactNode;
  'aria-label': string; // required
  placement?: 'top' | 'bottom' | 'start' | 'end'; // default 'bottom'
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  /** Panel padding: 'md' 16, 'lg' 24. Default 'lg'. */
  padding?: 'md' | 'lg';
};
```

- Width: fits content, min 12rem, max `min(24rem, 100vw - 2rem)`. Offset 8 px from the trigger. Flips when there is no room; never leaves the viewport (16 px margin).
- Opens with a fade and 8 px rise from the trigger side, 200 ms (closing 140 ms). Reduced motion: opacity only.
- Click outside or Escape closes. Not a dialog: no scrim, no focus trap beyond React Aria's defaults.
- Done when: [ ] flips at screen edges; [ ] focus returns to the trigger.

---

## Tooltip

**Use.** A short, non-interactive hint for an icon-only control or truncated text.

```tsx
type TooltipProps = {
  children: React.ReactElement; // the focusable trigger
  content: string; // short text, one line preferably
  placement?: 'top' | 'bottom' | 'start' | 'end'; // default 'top'
  delay?: number; // ms, default 500
};
```

- Panel: fill `ink`, text `canvas` (dark on light), `caption` weight 600, padding 8 12, `rounded-card`, no border, a small 8 px arrow. Max width 20rem; wraps. Light on dark so it stands out from the dark page.
- Opens after 500 ms of hover or on keyboard focus, closes instantly (warm-up: once one is open, neighbours open with no delay). Never appears on touch; so it must never be the only label (the trigger has its own `aria-label`).
- Contains no links or buttons. Linked by `aria-describedby` (React Aria).
- Motion: fade 120 ms, no rise.
- Done when: [ ] shows on keyboard focus; [ ] hides on Escape; [ ] text contrast at least 4.5:1.

---

## Menu

**Use.** A list of actions from a trigger (a "more" button, an account button).

```tsx
type MenuItem =
  | {
      id: string;
      label: string;
      icon?: LucideIcon;
      description?: string;
      href?: string;
      tone?: 'default' | 'danger'; // default 'default'
      isDisabled?: boolean;
    }
  | { type: 'separator' }
  | { type: 'section'; title: string; items: MenuItem[] };

type MenuProps = {
  trigger: React.ReactElement; // a pressable element
  items: MenuItem[];
  onAction?: (id: string) => void;
  placement?: 'bottom start' | 'bottom end' | 'top start' | 'top end'; // default 'bottom start'
  /** Optional single selection (shows a check). Default 'none'. */
  selectionMode?: 'none' | 'single';
  selectedKey?: string;
  onSelectionChange?: (id: string) => void;
  'aria-label'?: string;
};
```

| Part | Value |
| --- | --- |
| Panel | padding 8, min-width 14rem (and at least the trigger width), max-width 20rem, max-height `min(24rem, available)` scrolls |
| Item | height 48 (44 min), padding 12, radius `rounded-control`, gap 12, icon 20 (`ink-soft`), label `label` token weight 600 `ink`, optional description `caption` `ink-muted` under it |
| Hover and keyboard focus | fill `edge` |
| Danger tone | icon and label `danger` |
| Disabled | `ink-disabled`, skipped by pointer |
| Separator | 1 px `edge`, 8 px vertical margin |
| Section title | `caption` weight 700, `ink-muted`, uppercase tracking 0.08em, padding 8 12 |
| Selected (single) | `Check` 20 px `primary-text` at the right, label weight 700 |

Keyboard: Enter or Arrow Down opens from the trigger; arrows move; type-ahead; Escape closes. Items with `href` are real links. Menu closes after an action. No hotkey hints, no submenus.

Done when: [ ] 6 items with icons, a separator and a danger item in the gallery; [ ] scrolls when tall; [ ] items are 44 px or more.

---

## Dialog

**Use.** A modal window that asks for attention or input. The app supplies content and buttons.

```tsx
type DialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title: string; // required, becomes the accessible name
  description?: string; // under the title, body-sm ink-soft
  children?: React.ReactNode; // body
  /** Buttons row. Usually a primary and an outlined Button. */
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg'; // default 'md'. max widths 28rem, 36rem, 48rem
  /** Show the close X in the corner. Default true. */
  showClose?: boolean;
  /** Click on the scrim or Escape closes. Default true. */
  isDismissable?: boolean;
  /** 'alertdialog' for confirmations that need an explicit choice. Default 'dialog'. */
  role?: 'dialog' | 'alertdialog';
};
```

### Anatomy
- **Scrim:** `scrim`, fades in 320 ms, covers the page, page behind does not scroll.
- **Panel:** `raised`, 1 px `edge`, `rounded-dialog`, `shadow-float`. Width `min(100% - 2rem, max)`; max-height `100dvh - 4rem`; centred. Padding 24 on phones, 32 from `sm`.
- **Header:** title with `Text variant="h3"` as `h2`; close button = `ghost` IconButton `X`, `aria-label="Close"`, 48×48, top-right (negative margin so its icon aligns to the padding). Description under the title, gap 8.
- **Body:** gap 24 from the header; scrolls inside the panel when too tall (header and footer stay visible).
- **Footer:** gap 32 from the body, no background band, actions right-aligned, gap 12. On phones (< `sm`) buttons stack full width, the primary on top.

### Behaviour and motion
- Opens: fade and scale from 96% to 100%, 320 ms. Closes 30% faster. Reduced motion: opacity only.
- Focus moves inside on open (first focusable, or the panel); focus is trapped; Tab cycles; focus returns to the trigger on close. `role="alertdialog"` focuses the least destructive button first (the app marks it with `autoFocus`).
- Scroll lock on the page. Nested dialogs are not supported.

### Done when
- [ ] sm, md, lg, a scrolling body and a stacked footer at 360 px in the gallery.
- [ ] Escape and scrim close it unless `isDismissable={false}`; the close X still works.
- [ ] Focus is trapped and returns to the trigger.

---

## ConfirmDialog

**Use.** "Are you sure?" with a clear choice. Built on Dialog (`role="alertdialog"`, size `sm`).

```tsx
type ConfirmDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string; // e.g. "Clear favorites"
  cancelLabel?: string; // default "Cancel"
  /** 'danger' uses the danger Button and focuses Cancel first. Default 'primary'. */
  tone?: 'primary' | 'danger';
  confirmIcon?: LucideIcon;
  onConfirm: () => void;
  isLoading?: boolean; // shows the loading state on the confirm button
};
```

Footer: outlined cancel then confirm (`primary` or `danger`). `isDismissable` is true; confirm closes the dialog after `onConfirm` unless `isLoading`. Done when: [ ] danger tone focuses Cancel first; [ ] confirm shows loading.

---

## Sheet

**Use.** A panel that slides in from the bottom (phones) or the side (menus, filters).

```tsx
type SheetProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title: string; // required accessible name; shown unless hideTitle
  hideTitle?: boolean; // visually hidden title
  children: React.ReactNode;
  footer?: React.ReactNode;
  placement?: 'bottom' | 'end'; // default 'bottom'
  isDismissable?: boolean; // default true
};
```

| Part | Bottom | End |
| --- | --- | --- |
| Size | full width, max-height `90dvh`, grows to its content | full height, width `min(100% - 3rem, 24rem)` |
| Shape | top corners `rounded-dialog` | left corners `rounded-dialog` |
| Surface | `raised`, 1 px `edge` (top / left), `shadow-float` | same |
| Handle (bottom only) | 40×4 px `edge-strong` pill centred, 12 px from the top, decorative | none |
| Padding | 24, plus the safe-area bottom inset | 24 |
| Header | title `h3` at the left, `X` close button at the right | same |

Slide from its edge in 320 ms (closing 220 ms); scrim as in Dialog. Same focus trap, scroll lock and Escape rules. No drag gestures in this version. Done when: [ ] bottom and end placements in the gallery; [ ] body scrolls inside, header stays; [ ] respects the safe-area inset (`env(safe-area-inset-bottom)`).

## Open
- Drag-to-dismiss for Sheet. **Default:** not included.
- Tooltip colour: light on dark as specified; revisit only if the owner dislikes it.
