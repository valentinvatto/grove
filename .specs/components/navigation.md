# Group 7 · Navigation

Status: Ready · Depends on: Actions, Overlays (Sheet), Layout (Container, Page), Text
Build order: Tabs, Breadcrumbs, Pagination, Accordion, NavBar, Footer.

Router: links use React Aria `Link`/`RouterProvider` through `ThemeProvider`'s optional `navigate` and `useHref`, so any router works. Current page is always marked with `aria-current="page"`.

---

## Tabs

**Use.** Switch between views of the same content, or filter a list (All / GTA V / GTA IV).

```tsx
type TabsProps = {
  items: { id: string; label: string; icon?: LucideIcon; content?: React.ReactNode }[];
  'aria-label': string; // required
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelectionChange?: (id: string) => void;
  /** 'underline' for page sections; 'pill' for filters. Default 'underline'. */
  variant?: 'underline' | 'pill';
  /** Tab panels render only when content is given. Panels get `tabIndex=0`. */
};
```

| Part | Underline | Pill |
| --- | --- | --- |
| Tab | height 48, padding-inline 20, `label` token 700 | height 48, padding-inline 20, `rounded-control`, 1.5 px border |
| Rest | text `ink-muted` | text `ink`, border `edge-strong` |
| Hover | text `ink` | fill `raised` |
| Selected | text `ink`, 3 px `primary-text` bar under the tab (`rounded-pill`) | fill `primary`, border `primary`, text `on-primary` |
| List | 1 px `edge` bottom line across the full width | gap 12, no line |

- **Scrolling:** the tab list scrolls horizontally when it does not fit (hidden scrollbar, `scroll-snap`), with 24 px fade masks (`mask-image`) at an edge where more content exists. The selected tab scrolls into view on selection and on first render.
- Keyboard: arrows move and select (automatic activation); Home/End; Tab goes to the panel.
- Selected underline slides between tabs in 200 ms (transform); reduced motion: jumps.
- Panel: 24 px above it.

Done when: [ ] both variants; [ ] 12 tabs scroll at 360 px with fade edges and the selected one visible; [ ] arrows and Home/End work.

---

## Breadcrumbs

```tsx
type BreadcrumbsProps = {
  items: { id: string; label: string; href?: string }[]; // the last item is the current page
  'aria-label'?: string; // default "Breadcrumb"
};
```

- `body-sm` size. Separator: a "/" in `ink-muted`, 8 px each side (`aria-hidden`). Links: `ink-soft`, underline on hover/focus, min height 44 (padding 12 vertical). Current item: `ink`, weight 700, not a link, `aria-current="page"`.
- Wraps to multiple lines on narrow screens; each item truncates to 12rem with an ellipsis (`title` shows the full text).
- Done when: [ ] 4-level path in the gallery; [ ] current item is not focusable as a link.

---

## Pagination

```tsx
type PaginationProps = {
  page: number; // 1-based
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Pages shown each side of the current one. Default 1. */
  siblingCount?: number;
  /** Makes each control a real link (server rendering, SEO). */
  getHref?: (page: number) => string;
  'aria-label'?: string; // default "Pagination"
};
```

- Row, gap 8, centred or start (the app decides). Previous and Next: outlined IconButtons (`ChevronLeft`, `ChevronRight`, labels "Previous page", "Next page"), disabled at the ends. Page buttons: 48×48, `label` tabular, `rounded-control`, outlined; current page: `primary` fill, `on-primary`, `aria-current="page"`. Ellipsis: "…" `ink-muted`, 48 wide, non-interactive.
- Always show first, last, current ± siblings; fill gaps with the ellipsis (never hide more than needed).
- Under `sm`: only Previous, a text "Page 3 of 12" (`label`, `ink`), and Next.
- Done when: [ ] 1, 5 and 12 of 12 in the gallery; [ ] phones show the compact form; [ ] `getHref` renders anchors.

---

## Accordion

**Use.** Expandable sections such as FAQs.

```tsx
type AccordionProps = {
  items: { id: string; title: string; content: React.ReactNode }[];
  /** Allow several open at once. Default false. */
  allowsMultiple?: boolean;
  defaultExpandedKeys?: string[];
  expandedKeys?: string[];
  onExpandedChange?: (keys: string[]) => void;
};
```

| Part | Value |
| --- | --- |
| Item | 1 px `edge` border, `rounded-card`, fill `surface`, gap 12 between items |
| Trigger | full width button, min-height 64, padding 16 24, title `body-lg` weight 700 `ink` (left), `ChevronDown` 24 `ink-soft` (right) |
| Hover | fill `raised` |
| Open | chevron rotates 180° (200 ms); trigger and panel share the border |
| Panel | padding 0 24 24, `body`, `ink-soft`, max 68ch |
| Motion | height animates via `grid-template-rows: 0fr → 1fr`, 200 ms; reduced motion: instant |

Built on React Aria `Disclosure` / `DisclosureGroup`. Each trigger is a `button` with `aria-expanded`; the panel is `role="region"` labelled by it. Done when: [ ] single and multiple modes; [ ] Enter and Space toggle; [ ] long content does not cut off.

---

## NavBar

**Use.** The site header: brand, main links and a few actions. Becomes a menu on phones.

```tsx
type NavBarProps = {
  /** Logo and site name, usually wrapped in a link to the home page. */
  brand: React.ReactNode;
  items: { id: string; label: string; href: string; icon?: LucideIcon }[];
  currentId?: string; // marks the current link
  /** Buttons at the right (a Button, an IconButton). */
  actions?: React.ReactNode;
  /** Accessible name of the navigation landmark. Default "Main". */
  'aria-label'?: string;
  /** Label of the phone menu button. Default "Menu". */
  menuLabel?: string;
};
```

### From `md` (1024 px) up
- `<header>` sticky at the top, full-bleed `canvas` fill (solid), 1 px `edge` bottom border, height 80. Content in a `wide`-capped Container (1280).
- Layout: brand at the left (a link, min-height 48), then links with 8 px gap starting 48 px from the brand, then `actions` pushed to the end, gap 12.
- Link: height 48, padding-inline 16, `label` token 700, `ink-soft`, hover `ink` plus a 3 px `edge-strong` bar under it, current `ink` plus a 3 px `primary-text` bar under it (`aria-current="page"`). The bar sits 4 px above the header's bottom edge.

### Under `md`
- Height 72. Brand at the left, `actions` hidden (they move into the menu), a `Menu` IconButton (outlined, 48, `aria-label` = `menuLabel`, `aria-expanded`) at the right.
- Opens a **Sheet** (`placement="end"`, title = `menuLabel`): links as a vertical list of rows, 56 high, padding-inline 16, optional 24 px icon at the left (gap 16), `label` token 700; current row: fill `primary-soft`, text `ink`, a 4 px `primary-text` bar at the left edge, `aria-current="page"`; hover `raised`. `actions` appear at the bottom of the sheet, stacked and full width, 12 px gap. Choosing a link closes the sheet.
- The sheet closes automatically if the window grows past `md`.

### Behaviour
- Landmark: `<header>` containing `<nav aria-label>`. Skip link lives in Page.
- The sticky header never covers focused content: `scroll-padding-top: 6rem` on the page.
- Done when: [ ] desktop and phone layouts in the gallery; [ ] current link marked on both; [ ] the menu Sheet traps focus and returns it to the menu button; [ ] 20 links never break the layout: when the links do not fit in one line, all of them move into the menu Sheet (see Open).

## Footer

```tsx
type FooterProps = {
  brand?: React.ReactNode;
  links?: { id: string; label: string; href: string }[];
  /** Fine print: copyright, "fan-made" notice. */
  legal?: React.ReactNode;
  /** Extra content on the right, such as social links. */
  children?: React.ReactNode;
  'aria-label'?: string; // name of the footer navigation. Default "Footer"
};
```

- `<footer>`, full-bleed `canvas`, 1 px `edge` top border, vertical padding 48 (64 from `md`), content in a Container.
- From `md`: a row: brand (start), links (centred), children (end); `legal` on a second row, 32 px below, `body-sm` `ink-muted`. Under `md`: everything stacked, gap 24; links wrap with 12 px row gap and 24 px column gap.
- Links: `label` token 600, `ink-soft`, hover `ink` with underline, min-height 44.
- Done when: [ ] desktop and 360 px layouts; [ ] links are in a `nav` with its own label.

## Open
- NavBar overflow behaviour (too many links for the width): **default** move all links into the menu Sheet whenever they do not fit in one line (measure with a `ResizeObserver`).
