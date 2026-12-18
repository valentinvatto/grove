# Changelog

What changed in each version of Grove, for the developers of the sites that use it. Every change a
site can notice adds its line under **Unreleased**; a release turns them into that version's section.

## Unreleased

## 0.3.0 - 2026-12-18

Grove now gives you the blocks of a page and you arrange them, so an admin panel is as easy as a home page.
**`NavBar`, `Page` and `Footer` changed in a way that breaks your site**; the rest is new or looks better.

**What you have to change**

- **`NavBar` is only the bar.** `brand`, `items`, `currentId`, `actions`, `aria-label` and `menuLabel` are
  gone. Put a `Container` with an `Inline` inside, and your links in the new `NavBarItems` and `NavBarItem`.
  The type `NavBarItem` is now that component; its props are `NavBarItemProps`.
- **The phone menu is yours to place.** The bar no longer makes one, nor when the links do not fit. Copy the
  "Phone menu" demo of `NavBar`.
- **`Page` takes children.** Instead of `header` and `footer`, put the `NavBar`, the new `PageContent` and
  the `Footer` inside, in that order. Without a `PageContent` the skip link leads nowhere.
- **`Footer` is only the bar,** and less tall. `brand`, `links`, `legal`, `aria-label` and the type
  `FooterLink` are gone. Put a `Container` inside with what you want.

**New components**

- **`Sidebar`**, from blocks: `SidebarHeader`, `SidebarSection`, `SidebarItem`, `SidebarSubItem` and
  `SidebarFooter`. On narrow screens it is a drawer, opened by a `SidebarButton` you place.
- **`ActionBar`** floats over the page while something is selected.
- **`ComboBox`** picks one of many by typing, also with a search on your server.
- **`Stat`** and **`DescriptionList`** for numbers and facts.
- **`Show`** shows something only on some screen widths, right from the first paint.
- **`TitleBar`** for the window of a desktop app.

**New in what you have**

- **`Table`** can select rows with `selectionMode`, sit in a `Surface` with `bordered={false}`, and be
  narrower with `minWidth`.
- **`TextField`** takes passwords, with an eye to show them, a `prefix` and a `suffix` in their own box, and
  `startContent`.
- **`Sheet`** also opens from the left with `placement="start"`, and `size` limits its width.
- **`IconButton`** can be a link with `href`.
- **`Grid`** has a `GridItem` that takes several columns.
- **`Stack`** and **`Inline`** can `grow`, have no gap with `gap="none"`, and take an `aria-label`.
- **`Container`** has the size `full`.

**Looks better**

- The current page in a menu has a short straight bar, and a selected `List` row only its outline. Both had
  a bent green edge.
- A `Sheet` at the side has square corners, and an `Accordion` lights up as a whole.

The gallery has an admin dashboard among its examples, ready to copy.

## 0.2.2 - 2026-12-18

Nothing to change in your site. The gallery is built with Loupe 2.1.0, and Grove no longer patches any
package.

## 0.2.1 - 2026-12-18

Nothing to change in your site.

- **Clearer texts.** The README, the package description and the gallery's examples now speak to any
  multiplayer game website or tool.

## 0.2.0 - 2026-12-18

- **Your own palette now reaches everything.** Tabs, sliders, selected cards and other parts kept Grove's
  green whatever palette you passed to `ThemeProvider`. If you copied your colours to `:root` to get
  around that, you can remove it.
- **`Banner` can fill the width of the page** with `fullWidth`, its text in line with your `Container`.
  Place it outside one.
- **`Banner` can show another picture on narrow screens** with `narrowImage`, also on a page that is
  rendered on a server.
- **`Card` has a `plain` variant** without a box, for a grid of covers: the picture shows which one is
  selected, and the actions sit beside the title.

## 0.1.1 - 2026-12-18

Nothing to change in your site.

- **The gallery goes online with every release**, so you can try each component and copy its code
  without cloning the repo.
- **One README instead of a docs folder.** Installing, your own colours, routers and Next.js are all in
  there, and the package no longer carries `docs/`.
- **Shorter hints in your editor.** Hovering a component no longer shows a description; hovering a prop
  still does. What each component is for is in the gallery.

## 0.1.0 - 2026-12-18

The first version: a dark, spacious theme in Grove Street green, and all the components a tools
website needs.

- **The look.** One stylesheet with the colours, the type and the fonts in it. Colours can be swapped
  with a palette of your own.
- **Components** for layout, text, actions, forms, choices, overlays, feedback, navigation and
  content, each built for phones, big screens, keyboards and screen readers.
- **Icons** from Lucide, through `@valentinvatto/grove/icons`.
