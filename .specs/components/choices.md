# Group 4 · Choices

Status: Ready · Depends on: Text, Actions, `../foundations/states.md`
Build order: Checkbox, RadioGroup/Radio, Switch, Slider, SegmentedControl, TagGroup/Tag.

Built on React Aria Components: `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `ToggleButtonGroup`, `TagGroup`. Every choice row is at least 44 px high and the whole row (control + label) is the target.

---

## Checkbox

```tsx
type CheckboxProps = {
  children: React.ReactNode; // the label (required, or aria-label)
  description?: string; // caption, ink-muted, under the label
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isIndeterminate?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  name?: string;
  value?: string;
};
```

| Part | Value |
| --- | --- |
| Box | 24×24, `rounded-control`, 1.5 px border `edge-strong`, fill `canvas` |
| Checked / indeterminate | fill `primary`, border `primary`, 16 px `Check` (or `Minus`) in `on-primary`, stroke 3 |
| Row | min-height 44, gap 12, label `body` `ink-soft` (selected label `ink`) |
| Hover | border `ink-soft` |
| Invalid | border `danger` (1.5 px) and an error message under the label |
| Disabled | border `edge`, fill `raised`, label `ink-disabled` |
| Focus | focus ring around the box |

Motion: check fades and scales from 80% in 120 ms. Done when: [ ] label click toggles; [ ] indeterminate shows a dash; [ ] 44 px row.

Also export **CheckboxGroup** (`label`, `description`, `value`, `onChange`, `orientation`) that renders a labelled `role="group"` with a Stack of gap 8.

---

## RadioGroup and Radio

```tsx
type RadioGroupProps = {
  label: string; // required
  description?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  orientation?: 'vertical' | 'horizontal'; // default 'vertical'
  isDisabled?: boolean;
  isInvalid?: boolean;
  errorMessage?: string;
  name?: string;
  children: React.ReactNode; // Radio items
};

type RadioProps = {
  value: string;
  children: React.ReactNode; // label
  description?: string;
  isDisabled?: boolean;
};
```

| Part | Value |
| --- | --- |
| Circle | 24×24, 1.5 px border `edge-strong`, fill `canvas` |
| Selected | border `primary-text`, inner dot 12×12 `primary-text` (centred) |
| Row | min-height 44, gap 12, label `body` |
| Group layout | label (field label style) then a Stack, gap 4 vertical (rows are already 44) or an Inline gap 24 horizontal (wraps) |

Behaviour: one tab stop for the group; arrows move and select; Home/End. Done when: [ ] arrow keys move selection; [ ] selected radio is distinguishable without colour (the dot).

---

## Switch

**Use.** Turns one setting on or off immediately.

```tsx
type SwitchProps = {
  children: React.ReactNode; // label (required)
  description?: string;
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  name?: string;
};
```

| Part | Value |
| --- | --- |
| Track | 48×28, `rounded-pill`, 1.5 px border `edge-strong`, off fill `edge`, on fill `primary` (border `primary`) |
| Thumb | 20×20 circle, 4 px inset; off `ink-muted`, on `on-primary`; travels 20 px in 120 ms |
| Row | min-height 44, label to the right, gap 12, `body` ink-soft |
| On state extra | A 12 px `Check` icon inside the thumb (`primary`) so on/off is not colour alone |
| Disabled | `raised` track, `ink-disabled` thumb, label `ink-disabled` |

Role `switch`. Space toggles. Reduced motion: thumb jumps. Done when: [ ] toggles by keyboard; [ ] the thumb shows the check when on.

---

## Slider

**Use.** Choose a number in a range, such as volume.

```tsx
type SliderProps = {
  label: string; // required (may be visually hidden with `hideLabel`)
  hideLabel?: boolean;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  onChangeEnd?: (value: number) => void;
  minValue?: number; // default 0
  maxValue?: number; // default 100
  step?: number; // default 1
  formatOptions?: Intl.NumberFormatOptions; // default plain number
  /** Show the value to the right of the label. Default true. */
  showValue?: boolean;
  startIcon?: LucideIcon; // 20 px at the left of the track, e.g. Volume1
  endIcon?: LucideIcon; // 20 px at the right, e.g. Volume2
  isDisabled?: boolean;
};
```

| Part | Value |
| --- | --- |
| Header row | label (`label` token, ink) left, value (`label`, tabular, `ink-soft`) right |
| Track | 8 px high, `rounded-pill`, `edge`; filled part `primary-text` |
| Thumb | 24×24 circle, fill `ink`, 3 px `canvas` border; 44 px hit area |
| Hit area | The slider is at least 44 px high |
| Hover | thumb grows to 28 px (120 ms) |
| Focus | focus ring around the thumb |
| Disabled | fill `ink-disabled`, track `edge` |

Behaviour: drag, click the track, arrows (step), Page Up/Down (10 steps), Home/End. `aria-valuetext` from `formatOptions`. Single thumb only. Done when: [ ] 44 px high; [ ] arrow keys step; [ ] value text updates while dragging.

---

## SegmentedControl

**Use.** Pick one of 2–5 short options that change a view or a setting (Low / Standard / High).

```tsx
type SegmentedControlProps = {
  'aria-label': string; // required
  items: { id: string; label: string; icon?: LucideIcon }[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  fullWidth?: boolean; // segments share the width equally. Default false
  size?: 'sm' | 'md'; // default 'md'
  isDisabled?: boolean;
};
```

| Part | Value |
| --- | --- |
| Container | inline-flex, 1.5 px border `edge-strong`, `rounded-control`, overflow hidden |
| Segment | height 48 (sm 40, 44 touch), padding-inline 24, `label` token, 1 px `edge-strong` divider between segments |
| Selected | fill `primary`, text `on-primary`; also `aria-checked` / `aria-pressed` |
| Hover | fill `raised` (not on the selected) |
| Focus | focus ring inset by 2 px so it is not clipped by the container |

One option is always selected (`disallowEmptySelection`). Arrow keys move and select. Done when: [ ] an option is always selected; [ ] icons optional; [ ] focus ring not clipped.

---

## TagGroup and Tag

**Use.** Filter chips (select one or many) and removable tags.

```tsx
type TagGroupProps = {
  'aria-label': string; // required
  items: { id: string; label: string; icon?: LucideIcon }[];
  selectionMode?: 'none' | 'single' | 'multiple'; // default 'none'
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  /** Adds a remove button to each tag. */
  onRemove?: (id: string) => void;
  /** Called when the user wants to add another (renders a dashed "Add" chip). Optional. */
  onAdd?: () => void;
  addLabel?: string; // default "Add"
  isDisabled?: boolean;
};
```

| Part | Value |
| --- | --- |
| Tag | height 40 (44 on touch), `rounded-pill`, padding-inline 16, gap 8, `label` token weight 600, border 1.5 px `edge-strong`, fill transparent, text `ink` |
| Hover | fill `raised` |
| Selected | fill `primary`, border `primary`, text `on-primary`, plus a 16 px `Check` icon at the left |
| Remove button | 20 px `X` icon in a 28×28 hit target inside the tag (extended to 44 px invisibly), `aria-label="Remove {label}"` |
| Add chip | dashed border `edge-strong`, `Plus` 16 px, text `ink-soft` |
| Layout | wrap, gap 12 |

Keyboard: arrows move between tags; Delete or Backspace removes a removable tag; Space toggles selection. Removing returns focus to the next tag. Done when: [ ] multi-select works; [ ] remove announces; [ ] no tag clipped on a 360 px screen (wrap).
