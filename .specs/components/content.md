# Group 8 · Content

Status: Ready · Depends on: Layout (Surface, Text, Stack), Actions, Feedback (Skeleton), `../foundations/shape-and-depth.md`
Build order: Image, Avatar, Badge, Card, ListRow and List, Table, Banner.

These are generic content blocks. Radio pieces (station cards, a player) are built by the app from them.

---

## Image

**Use.** Any picture: fades in, reserves its space, copes with failure.

```tsx
type ImageProps = {
  src: string;
  /** Required. Pass "" only for purely decorative images. */
  alt: string;
  srcSet?: string; // supply 1x and 2x so 4K screens stay sharp
  sizes?: string;
  aspectRatio?: '1/1' | '4/3' | '16/9' | '21/9' | 'auto'; // default '1/1'
  fit?: 'cover' | 'contain'; // default 'cover'
  radius?: 'none' | 'control' | 'card'; // default 'card'
  /** 1 px `edge` border. Default true. */
  bordered?: boolean;
  /** Loads at once (above-the-fold images). Default false: loading="lazy". */
  priority?: boolean;
  /** Shown if the image fails. Default: a `raised` block with an `ImageOff` icon (32, `ink-muted`). */
  fallback?: React.ReactNode;
  onLoad?: () => void;
  onError?: () => void;
};
```

- A box with the chosen aspect ratio (reserves the space, no layout jump), `overflow: hidden`, `raised` fill behind the image. The image fades in over 200 ms when loaded (`opacity` 0 → 1); reduced motion: no fade.
- `object-fit` from `fit`; `contain` images get a `raised` backdrop and 8 px padding.
- `decoding="async"`. `width: 100%`; height from the ratio.
- Done when: [ ] fade-in; [ ] fallback after an error; [ ] no layout shift; [ ] `alt` is required by the type.

---

## Avatar

```tsx
type AvatarProps = {
  src?: string;
  /** Alt text for the image. Use "" when a name is shown next to it. */
  alt?: string;
  /** Used for the initials fallback. */
  name?: string;
  size?: 32 | 40 | 48 | 64 | 96; // default 40
  shape?: 'circle' | 'square'; // default 'circle'. square uses rounded-card
};
```

- Image via Image internals (fade-in), cover. Fallback when there is no `src` or it fails: `raised` fill, 1 px `edge` border, initials (first letters of the first two words, uppercase) in `ink`, text `label` token weight 700 at 40% of the size (rounded, never below 14 px), centred; with no name an `User` icon at 50% of the size, `ink-muted`.
- Decorative unless `alt` is non-empty. Done when: [ ] fallback initials; [ ] circle and square; [ ] 5 sizes.

---

## Badge

**Use.** A small label of status or category ("Sponsored", "GTA V", "Live").

```tsx
type BadgeProps = {
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'; // default 'neutral'
  variant?: 'soft' | 'solid' | 'outline'; // default 'soft'
  icon?: LucideIcon; // 16 px
  /** A small coloured dot before the text, for live status. It pulses once every 2 s. */
  dot?: boolean;
  children: React.ReactNode; // text is required: a badge is never colour alone
};
```

| Variant | Fill | Text | Border |
| --- | --- | --- | --- |
| soft | tone soft background (`neutral`: `raised`) | tone colour (`primary`: `primary-text`) (`neutral`: `ink-soft`) | none (`neutral`: 1 px `edge`) |
| solid | tone colour | `on-primary` / `on-status` | none |
| outline | transparent | tone colour (`primary`: `primary-text`) (`neutral`: `ink`) | 1 px tone colour (`neutral`: `edge-strong`) |

Height 28, padding-inline 12 (8 at the start when there is an icon or dot), `rounded-pill`, `caption` token weight 700, gap 8, never wraps (`white-space: nowrap`). The dot is 8 px; the pulse is opacity 1 → 0.4 → 1, 2 s, looping; reduced motion: static. Not interactive (a clickable one is a TagGroup). Done when: [ ] 6 tones × 3 variants; [ ] contrast 4.5:1 for every combination.

---

## Card

**Use.** A bordered block with optional media, title, text and actions. Can be a whole-card link.

```tsx
type CardProps = {
  media?: React.ReactNode; // usually an <Image>; the Card gives it a 1:1 or chosen ratio
  mediaAspect?: '1/1' | '4/3' | '16/9'; // default '1/1'
  title: string;
  /** Heading element for the title. Default 'h3'. */
  headingLevel?: 2 | 3 | 4;
  description?: string;
  meta?: React.ReactNode; // small line under the description: genre, year, counts
  /** Buttons or IconButtons at the bottom (they stay separately clickable inside a linked card). */
  actions?: React.ReactNode;
  /** Makes the whole card a link. */
  href?: string;
  onPress?: () => void;
  isSelected?: boolean; // 2 px `primary-text` border and a hidden "selected" text
  isDisabled?: boolean;
};
```

| Part | Value |
| --- | --- |
| Container | `surface`, 1 px `edge`, `rounded-card`, padding 16, Stack gap 16, `overflow: hidden` |
| Media | full width of the content box, radius `rounded-control` (nested radius is smaller), no border |
| Title | `Text variant="title"` ink, 2 lines max (`truncate={2}`), weight 700 |
| Description | `body-sm`, `ink-soft`, 3 lines max |
| Meta | `caption`, `ink-muted` |
| Actions | row at the bottom, gap 12, aligned to the end |
| Link | the title is the link (anchor with a stretched `::after` covering the card); actions sit above it (`position: relative; z-index: 1`) |
| Hover (linked) | border `edge-strong`, fill `raised`, 120 ms; no lift |
| Selected | border 2 px `primary-text` (compensate padding so nothing shifts) |
| Focus | focus ring around the whole card when the stretched link is focused |
| Disabled | `ink-disabled` text, media at 50% opacity |

Done when: [ ] with and without media, description and actions; [ ] linked, selected and disabled; [ ] four in a Grid at 1280 px; [ ] title never overlaps actions.

---

## List and ListRow

**Use.** A vertical list of similar items with a picture, text and actions (stations, servers, results).

```tsx
type ListProps = { 'aria-label': string; children: React.ReactNode }; // a <ul>, gap 12

type ListRowProps = {
  media?: React.ReactNode; // an Image or Avatar, shown 56 px square (64 from `md`)
  title: string;
  description?: string;
  meta?: React.ReactNode; // right-aligned small text or Badge
  actions?: React.ReactNode; // IconButtons or Buttons at the end
  href?: string; // makes the row a link (stretched link on the title)
  onPress?: () => void;
  isSelected?: boolean;
  isDisabled?: boolean;
};
```

| Part | Value |
| --- | --- |
| Row | `li`, `surface`, 1 px `edge`, `rounded-card`, min-height 80, padding 12 16 (16 24 from `md`), gap 16, aligned centre |
| Media | 56 px square (64 from `md`), `rounded-control` |
| Text | grows; title `Text variant="title"` truncated to 1 line (ellipsis, `title` attribute); description `body-sm` `ink-soft` 1 line; both `min-width: 0` |
| Meta | `body-sm` `ink-muted`, no wrapping, hidden under `sm` unless it is a Badge |
| Actions | end of the row, gap 8; stay clickable above the stretched link |
| Hover (linked) | fill `raised`, border `edge-strong`, 120 ms |
| Selected | 2 px `primary-text` border and a 4 px `primary-text` bar at the left inside the row; `aria-current="true"` |
| Focus | ring on the row |

Done when: [ ] 5 rows with media, actions and meta; [ ] long titles truncate at 360 px; [ ] actions do not trigger the row link.

---

## Table

**Use.** Tabular data (server lists, comparisons). Sortable, keyboard-navigable.

```tsx
type TableColumn = {
  id: string;
  header: string;
  align?: 'start' | 'center' | 'end'; // default 'start'
  isSortable?: boolean;
  /** Minimum width in rem (prevents squashing on phones, which then scroll sideways). */
  minWidth?: number;
  isRowHeader?: boolean; // the first column usually
};

type TableProps<T> = {
  'aria-label': string; // required
  columns: TableColumn[];
  rows: (T & { id: string })[];
  renderCell: (row: T, columnId: string) => React.ReactNode;
  sortDescriptor?: { column: string; direction: 'ascending' | 'descending' };
  onSortChange?: (descriptor: { column: string; direction: 'ascending' | 'descending' }) => void;
  onRowAction?: (id: string) => void; // makes rows interactive
  emptyState?: React.ReactNode; // shown when rows is empty, e.g. <EmptyState/>
  isLoading?: boolean; // shows 5 Skeleton rows
};
```

| Part | Value |
| --- | --- |
| Container | `surface`, 1 px `edge`, `rounded-card`, `overflow-x: auto` (scrolls sideways on phones; the table has `min-width: 36rem`) |
| Header cell | height 56, padding 16, `caption` weight 700, uppercase tracking 0.08em, `ink-muted`; bottom border 1 px `edge-strong` |
| Sortable header | a button; `ChevronUp` / `ChevronDown` 16 px after the text; the sorted column text is `ink` and shows the arrow; `aria-sort` |
| Cell | min-height 56, padding 12 16, `body-sm`, `ink-soft`; first column `ink` weight 600 |
| Row separator | 1 px `edge` between rows |
| Hover (interactive rows) | fill `raised` |
| Focus | ring on the focused row or cell (React Aria grid navigation) |

Done when: [ ] sorting by keyboard; [ ] sideways scroll with no page overflow at 360 px; [ ] empty and loading states; [ ] header cells are real `<th>` with `scope`.

---

## Banner

**Use.** A wide hero or promotion block: picture, title, text, actions.

```tsx
type BannerProps = {
  /** Background picture. Decorative unless `imageAlt` is given. */
  image: { src: string; srcSet?: string; sizes?: string };
  imageAlt?: string;
  title: string;
  /** Heading level of the title. Default 1 on a page's first banner: the app decides. */
  headingLevel?: 1 | 2 | 3;
  description?: string;
  actions?: React.ReactNode; // Buttons
  size?: 'md' | 'lg'; // min heights, see below. Default 'lg'
  align?: 'start' | 'center'; // default 'start'
};
```

| Part | Value |
| --- | --- |
| Container | width of the parent Container (use `wide` for a hero), `rounded-card`, `overflow: hidden`, 1 px `edge`, `canvas` fill behind the picture |
| Height | `md`: min 20rem (320); `lg`: min 24rem (384) under `md`, 32rem (512) from `md`, 36rem from `lg` |
| Picture | `object-fit: cover`, fills the block; fades in as Image does |
| Overlay | from `md`: horizontal gradient from `canvas` at 90% on the text side to transparent at about 70% of the width; under `md`: vertical gradient from `canvas` at 90% at the bottom to 20% at the top. Gives the title at least 4.5:1 contrast on any picture |
| Content | padding 24 (32 from `sm`, 64 from `md`), max-width 36rem (centred when `align="center"`), aligned to the bottom-start, Stack gap 16 |
| Title | `Text variant="display"` (fluid 44–96 px) `ink`, balanced; actions 32 px below the description |

Done when: [ ] hero with a busy picture still has readable text; [ ] phone layout puts the text at the bottom over the gradient; [ ] the image is decorative by default (empty alt).
