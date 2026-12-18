# Layout and typography components

Status: Ready · Depends on: `tokens.css`, `theme.md`

Apps arrange pages with these components so nobody invents spacing. They contain no colours of their own beyond tokens. Spacing names map to the scale in `foundations/space-and-layout.md`.

## The spacing names

Every `gap` or `padding` prop takes one of these names:

| Name | `2xs` | `xs` | `sm` | `md` | `lg` | `xl` | `2xl` | `3xl` | `4xl` | `5xl` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| px | 4 | 8 | 12 | 16 | 24 | 32 | 48 | 64 | 96 | 128 |
| Tailwind multiplier | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24 | 32 |

Put the map in `src/lib/space.ts`: `export type Space = '2xs' | ... | '5xl'` and a function returning the class name (so the class names are written out in full and Tailwind can see them, never built with string concatenation).

Responsive props accept either a value or an object: `gap="md"` or `gap={{ base: 'md', md: 'lg' }}`. Keys: `base`, `sm`, `md`, `lg`, `xl`. Type: `type Responsive<T> = T | Partial<Record<'base' | 'sm' | 'md' | 'lg' | 'xl', T>>`.

## Page

The root of a site: skip link, header, main, footer. One per page.

```tsx
type PageProps = {
  header?: React.ReactNode; // e.g. <NavBar>
  footer?: React.ReactNode; // e.g. <Footer>
  children: React.ReactNode; // the page content
};
```

- Layout: `display: flex; flex-direction: column; min-height: 100dvh`. `<main id="main" tabIndex={-1} className="flex-1">`.
- A "Skip to content" link is the first focusable element. It is hidden until focused, then appears top-left as a `primary` button, linking to `#main`.
- Above 1920 px nothing stretches. The canvas colour fills the sides (full-bleed backgrounds such as the header bar may extend; their content is still inside a `Container`).

## Container

```tsx
type ContainerProps = {
  size?: 'content' | 'wide' | 'text'; // default 'content'
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav' | 'main' | 'article'; // default 'div'
  children: React.ReactNode;
  className?: never; // apps do not style it
};
```

- Rule: `width: min(100% - 2 * var(--gutter), <max>); margin-inline: auto`. The side gutter is never part of the max width, so on a wide screen the content is exactly 1280 px (or 1536 px) wide.
- `<max>`: content 80rem (1280), wide 96rem (1536), text 68ch.
- `--gutter` (a local variable on the Container): 1rem (base), 1.5rem (sm), 2rem (md), 3rem (lg and up).
- `text` uses the same gutter and a max of 68ch (about 680 px at 18 px).

## Section

A vertical block of a page, with generous space around it.

```tsx
type SectionProps = {
  spacing?: 'md' | 'lg' | 'xl'; // default 'lg'
  as?: 'section' | 'div' | 'aside';
  'aria-labelledby'?: string;
  children: React.ReactNode;
};
```

Vertical padding (top and bottom each): `md` 48 px base, 64 from `md`; `lg` 64 px base, 96 from `md`; `xl` 96 px base, 128 from `md`. Adjacent sections do not double up: `Section + Section` removes the top padding of the second. A Section does not set a width: put a `Container` inside it.

## Stack

Vertical flow with a fixed gap.

```tsx
type StackProps = {
  gap?: Responsive<Space>; // default 'md'
  align?: 'start' | 'center' | 'end' | 'stretch'; // default 'stretch'
  as?: 'div' | 'ul' | 'ol' | 'li' | 'section' | 'form' | 'nav';
  children: React.ReactNode;
};
```

`display: flex; flex-direction: column`. `ul` and `ol` reset their list style (`list-style: none; margin: 0; padding: 0`) and keep list semantics (`role="list"` for Safari).

## Inline

Horizontal flow that wraps.

```tsx
type InlineProps = {
  gap?: Responsive<Space>; // default 'md'
  align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch'; // default 'center'
  justify?: 'start' | 'center' | 'end' | 'between'; // default 'start'
  wrap?: boolean; // default true
  as?: 'div' | 'ul' | 'ol' | 'nav' | 'span';
  children: React.ReactNode;
};
```

## Grid

```tsx
type GridProps = {
  /** Fixed number of columns, per breakpoint. Ignored when `minItemWidth` is set. */
  columns?: Responsive<1 | 2 | 3 | 4 | 5 | 6>;
  /** Auto-fill as many columns as fit, each at least this wide. */
  minItemWidth?: 'sm' | 'md' | 'lg'; // sm 12rem (192), md 16rem (256), lg 22rem (352)
  gap?: Responsive<Space>; // default 'lg'
  as?: 'div' | 'ul' | 'ol';
  children: React.ReactNode;
};
```

With `minItemWidth`, use `grid-template-columns: repeat(auto-fill, minmax(min(100%, <width>), 1fr))`. Default (no props): `minItemWidth="md"`. Items never overflow; children get `min-width: 0`.

## Surface

A flat panel. The base of cards, panels and dialogs bodies.

```tsx
type SurfaceProps = {
  tone?: 'surface' | 'raised'; // default 'surface'
  padding?: 'none' | 'md' | 'lg'; // default 'lg'. md 16 px, lg 24 px base and 32 px from sm
  radius?: 'card' | 'dialog'; // default 'card'
  bordered?: boolean; // default true: 1px border-edge
  as?: 'div' | 'section' | 'article' | 'aside' | 'li';
  children: React.ReactNode;
};
```

No shadow (only floating layers have one).

## Divider

```tsx
type DividerProps = { orientation?: 'horizontal' | 'vertical'; /* default horizontal */ };
```

1 px `edge`. Uses React Aria `Separator`. A vertical one stretches to its container's height (`align-self: stretch`).

## Text

One component for every text style, so sizes are never typed by hand.

```tsx
type TextProps = {
  variant?: 'display' | 'h1' | 'h2' | 'h3' | 'title' | 'body-lg' | 'body' | 'body-sm' | 'label' | 'caption'; // default 'body'
  tone?: 'ink' | 'soft' | 'muted'; // default: ink for display to title, soft for body-lg, body and body-sm, muted for caption, ink for label
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'strong' | 'em' | 'label';
  align?: 'start' | 'center' | 'end';
  /** Single line with an ellipsis, or clamp to a number of lines. */
  truncate?: boolean | 1 | 2 | 3;
  children: React.ReactNode;
};
```

| Variant | Font | Weight | Case | Default element |
| --- | --- | --- | --- | --- |
| display, h1, h2, h3 | display | 800 | UPPERCASE | h1, h1, h2, h3 |
| title | text | 700 | as written | h3 |
| body-lg, body, body-sm | text | 500 | as written | p |
| label | text | 700 | as written | span |
| caption | text | 500 | as written | span |

Sizes and line heights are the `--text-*` tokens. Headings never skip levels by themselves: `as` is chosen by the app; the variant only changes the look. `text-wrap: balance` on display to h3 and `text-wrap: pretty` on body variants. Long unbroken strings wrap (`overflow-wrap: anywhere`) unless `truncate` is set.

## VisuallyHidden

Hides content visually but keeps it for screen readers. Re-export React Aria's `VisuallyHidden`.

## Layout rules (apply to every page and every component spec)

1. **Spacious by default.** Never go below the sizes in `foundations/`. When unsure, use the larger spacing.
2. **Page structure:** Page → Section → Container → content. Never put a Container inside a Container.
3. **Content width:** page content is 1280 px at most, centred. Reading text is 68 characters at most. Only heroes and banners may use `wide`.
4. **Vertical rhythm:** 12 px inside a component group, 16–24 px between related components, 32–48 px between groups, 64–128 px between page sections.
5. **Equal gaps:** inside a Grid, row and column gaps are the same.
6. **No fixed pixel widths** for text columns; use the Container sizes or `minItemWidth`.
7. **Touch:** controls are at least 44 px high and have at least 8 px between them.
8. **Check widths:** 360, 640, 1024, 1440, 1920 and 2560 px, and 200% browser zoom.

## Done when

- [ ] At 2560 px wide, the Container content is exactly 1280 px, centred, with canvas on both sides.
- [ ] At 360 px there is no horizontal scrollbar for any layout component.
- [ ] `Grid minItemWidth="md"` shows 4 columns at 1280 px content width and 1 column at 360 px.
- [ ] `Text variant="display"` is 44 px at 360 px wide and 96 px at 1440 px wide and above.
- [ ] `Section` spacing doubles correctly between base and `md` and does not double between neighbours.
- [ ] No layout component accepts `className` or `style`.
- [ ] Every component is in the gallery with demos for each prop value and the responsive behaviour.

## Open

- Whether `Page` offers an optional subtle background glow on very wide screens. **Default:** no, flat canvas.
