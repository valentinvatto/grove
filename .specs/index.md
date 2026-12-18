# Index · what is ready, build order, what is missing

Last updated 17 December 2026. Package name `@valentinvatto/grove`, CSS prefix `gr-`, custom properties `--gr-`.

## Ready to build

| Spec | Status | Notes |
| --- | --- | --- |
| [README](README.md) | Ready | How to build, repository layout, rules, definition of done. |
| [platform](platform.md) | Ready | Website profile. |
| [tokens.css](tokens.css) | Ready | Every non-colour token, Tailwind mapping, base layer. |
| [palettes/theme.ts](palettes/theme.ts), [palettes/grove.ts](palettes/grove.ts) | Ready | The palette contract and the default palette. |
| [foundations/](foundations/) | Ready | colour, typography, space-and-layout, shape-and-depth, motion, icons, states. |
| [theme](theme.md) | Ready | `ThemeProvider`, `useTheme`, `useMediaQuery`, adding a palette, tests. |
| [layout](layout.md) | Ready | Page, Container, Section, Stack, Inline, Grid, Surface, Divider, Text, VisuallyHidden. |

## Components · approved list

Generic components only. Added beyond the original concept sheets: marked **new**.

| # | Group | Components | Status |
| --- | --- | --- | --- |
| 1 | Layout and type | Page, Container, Section, Stack, Inline, Grid, Surface, Divider, Text, VisuallyHidden (**new**) | Ready ([layout.md](layout.md)) |
| 2 | [Actions](components/actions.md) | Button, IconButton, Link, Spinner (**new**, needed by the Button loading state) | Ready |
| 3 | [Fields](components/fields.md) | TextField, SearchField, TextArea, Select, NumberField | Ready |
| 4 | [Choices](components/choices.md) | Checkbox, RadioGroup, Switch, Slider, SegmentedControl, Tag (removable chip) | Ready |
| 5 | [Overlays](components/overlays.md) | Dialog (also the confirm dialog), Sheet (**new**, bottom sheet for phones), Menu, Tooltip, Popover | Ready |
| 6 | [Feedback](components/feedback.md) | Toast and ToastRegion, Alert, Skeleton (**new**), ProgressBar (**new**), EmptyState | Ready |
| 7 | [Navigation](components/navigation.md) | NavBar (with mobile menu), Tabs (scrolling), Breadcrumbs, Pagination, Accordion, Footer | Ready |
| 8 | [Content](components/content.md) | Card, Badge (**new**), Avatar (**new**), Table (**new**), List and ListRow (media, title, meta, actions), Image (fade-in, **new**), Banner (image with overlay text) | Ready |

Not in this library (the app owns them): StationCard, PlayerBar, Live badge, ad slots, anything that knows about radio, audio, archive.org, or a specific page.

## Build order

1. Setup: repository, `package.json`, build, `tokens.css`, palettes, fonts, `ThemeProvider`, `useMediaQuery`, `Icon`, gallery config, palette tests.
2. Group 1 (layout and type), then 2, 3, 4, 5, 6, 7, 8. A group depends on all earlier ones.
3. Dependencies inside groups: Button before IconButton; Surface before Card, Dialog, Sheet, Popover, Menu; Spinner is built first inside group 2, before Button; Text before everything with a title.

## Missing or open

- All component specs are written. The owner chose to go with the designer's judgement for the details of groups 2–8, so they were not reviewed one sheet at a time and no mockups exist. The five original Grand Theft Radio concept sheets are inspiration only. If something looks wrong in the gallery, fix it in the spec first, then in the code.
- Radio features (audio player, archive.org) are out of scope for this library.
