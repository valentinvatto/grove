# Changelog

What changed in each version of Grove, for the developers of the sites that use it. Every change a
site can notice adds its line under **Unreleased**; a release turns them into that version's section.

## Unreleased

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
