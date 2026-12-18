# Group 3 · Fields

Status: Ready · Depends on: Actions (IconButton, Spinner), Text, `../foundations/states.md` (Inputs table)
Build order: shared field shell, TextField, SearchField, TextArea, NumberField, Select.

Built on React Aria Components: `TextField`, `SearchField`, `NumberField`, `Select`, with `Label`, `Input`, `TextArea`, `Text slot="description"`, `FieldError`.

## Shared field anatomy (applies to every field here)

A vertical Stack, gap 8:

1. **Label** (`label` token 17/700, `ink`). Required for all fields (TypeScript requires `label` or `aria-label`). If `isOptional`, append " (optional)" in `ink-muted` weight 500. Required fields get no asterisk; instead `isRequired` sets `aria-required` and the form says so once.
2. **Description** (optional, `caption` 14, `ink-muted`), directly under the label.
3. **Control**: height 48 (`h-control-md`, `lg` size is 56), fill `canvas`, border 1 px `edge-strong`, radius `rounded-control`, padding-inline 16, text `body` ink, placeholder `ink-muted`. States exactly as the Inputs table in `../foundations/states.md`.
4. **Message** (only when invalid): 16 px `OctagonAlert` icon plus `caption` text in `danger`, gap 8, linked by `aria-describedby`. Appears with a 120 ms fade; layout does not jump more than the message's own height.

Common props, shared by all fields:

```tsx
type FieldBaseProps = {
  label?: string;
  'aria-label'?: string;
  description?: string;
  errorMessage?: string; // shown when isInvalid; also accepts a function for validation text
  isInvalid?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  isOptional?: boolean; // adds the "(optional)" mark
  size?: 'md' | 'lg'; // default 'md'
  name?: string;
  autoFocus?: boolean;
};
```

Rules: a field never shrinks below 48 px high; the label is never replaced by the placeholder; the message text is never red alone (icon plus text). Validation runs on blur and on submit (React Aria `validationBehavior="native"` for forms), not on every keystroke.

---

## TextField

```tsx
type TextFieldProps = FieldBaseProps & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  type?: 'text' | 'email' | 'url' | 'tel' | 'search'; // default 'text'
  placeholder?: string;
  maxLength?: number;
  /** Shows "12 / 80" under the field, right-aligned, when maxLength is set. Default true. */
  showCount?: boolean;
  startIcon?: LucideIcon; // 20 px, `ink-muted`, 16 px from the left edge
  /** Small element at the right edge, such as a unit or a button. */
  endContent?: React.ReactNode;
  autoComplete?: string;
  inputMode?: 'text' | 'numeric' | 'email' | 'url' | 'tel';
};
```

- With `startIcon`, the left padding becomes 48.
- Count: `caption`, tabular numbers, `ink-muted`; turns `danger` when over the limit.
- Disabled / read-only per the Inputs table.
- Done when: [ ] all five states in the gallery; [ ] error message is announced; [ ] text never touches the edges (16 px padding).

---

## SearchField

```tsx
type SearchFieldProps = FieldBaseProps & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void; // Enter
  onClear?: () => void;
  placeholder?: string; // default "Search"
  isLoading?: boolean;
};
```

- Same control as TextField, with a 20 px `Search` icon at the left (always) and a clear button at the right: 40×40 `ghost` IconButton, `X` icon, `aria-label="Clear search"`, shown only when there is text. Escape also clears.
- `isLoading` replaces the clear button with a Spinner (size 20).
- `role="search"` on the field wrapper only when used standalone; the app places a `<form role="search">` when needed.
- Done when: [ ] clear button only when text exists; [ ] Escape clears and keeps focus; [ ] the input uses `type="search"` without the browser's own clear icon (hide `::-webkit-search-cancel-button`).

---

## TextArea

```tsx
type TextAreaProps = FieldBaseProps & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  rows?: number; // starting rows, default 3
  /** Grows with its content up to this many rows, then scrolls. Default 8. Set to `rows` to disable growing. */
  maxRows?: number;
  maxLength?: number;
  showCount?: boolean; // default true when maxLength is set
};
```

- Min height = `rows` × 1.6 line + 24 vertical padding (12 top and bottom); padding-inline 16.
- Grows automatically (measure `scrollHeight` in an effect). No manual resize handle (`resize: none`).
- Counter and message as in TextField.
- Done when: [ ] grows from 3 to 8 rows then scrolls; [ ] counter turns `danger` past the limit.

---

## NumberField

```tsx
type NumberFieldProps = FieldBaseProps & {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  minValue?: number;
  maxValue?: number;
  step?: number; // default 1
  formatOptions?: Intl.NumberFormatOptions;
};
```

- Layout (one row, 48 high): [−] [input] [+]. The two buttons are 48×48 `outlined` IconButtons (`Minus`, `Plus`, labels "Decrease" / "Increase") sharing the control's border; the input is centred text with tabular numbers and no spinner arrows. Overall width: 10rem by default (does not stretch); `fullWidth` is not offered.
- Hold the button to repeat (React Aria handles it). Arrow Up/Down and Page Up/Down change the value; the value clamps to min and max; invalid text reverts on blur.
- A button disables at the limit (still focusable alternative: use `aria-disabled`).
- Done when: [ ] clamps at min and max; [ ] hold-to-repeat works; [ ] screen reader announces the value on change.

---

## Select

**Use.** Pick one option from a list.

```tsx
type SelectItem = {
  id: string;
  label: string;
  description?: string;
  icon?: LucideIcon;
  isDisabled?: boolean;
};

type SelectProps = FieldBaseProps & {
  items: SelectItem[];
  selectedKey?: string | null;
  defaultSelectedKey?: string;
  onSelectionChange?: (id: string | null) => void;
  placeholder?: string; // default "Select an option"
};
```

### Anatomy
- **Trigger:** same control as a field (48 high, `canvas` fill, border `edge-strong`), left-aligned value text, `ChevronDown` 20 px at the right (16 px inset) that rotates 180° (200 ms) while open. Placeholder in `ink-muted`.
- **Popover:** `raised`, 1 px `edge`, `rounded-dialog`, `shadow-float`, padding 8, width equal to the trigger (min 12rem), `max-height: min(20rem, available height)`, scrolls inside; opens below, flips above if there is no room, 8 px gap from the trigger. Fade and 8 px rise, 200 ms.
- **Option:** min height 44, padding 12 16, radius `rounded-control`, label `label`-size weight 500 `ink`; optional 20 px icon at the left (gap 12); optional description under it (`caption`, `ink-muted`). Hover and keyboard focus: fill `edge`. Selected: 20 px `Check` icon in `primary-text` at the right, and the label stays `ink` with weight 700 (so it is not colour alone). Disabled: `ink-disabled`.

### Behaviour
- Click, Enter, Space or Arrow Down opens. Type-ahead jumps to a matching option. Escape closes and returns focus to the trigger. Home / End, arrows move.
- Native `<select>` fallback for forms is provided by React Aria's hidden select, so `name` submits normally.
- On phones the popover stays a popover (the app may choose a Sheet for long lists itself).

### Edge cases
Long labels truncate in the trigger (ellipsis) and wrap in the list. An empty `items` shows "No options" in `ink-muted`, non-selectable.

### Done when
- [ ] open, selected, keyboard-focused, disabled option and invalid states in the gallery.
- [ ] popover never exceeds the viewport; it scrolls inside.
- [ ] the form submits the selected id under `name`.
