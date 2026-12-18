# Platform rules (website)

| Topic | Rule |
| --- | --- |
| Screens | Responsive is required: 360 px phone, tablet, laptop, wide desktop, and every width between. Large and 4K screens: content stays 1280 px wide and centred; nothing stretches. |
| Scaling | Sized in `rem` so the user's text size and zoom work. 200% zoom is checked. |
| Input | Mouse, keyboard and touch. Targets at least 44 px on touch. Nothing works by hover alone. |
| Modes | Dark only. One flavour. No `mode` and no `platform` prop. |
| Background | The page is a surface of its own: the `canvas` colour, set by `ThemeProvider` and on `<html>`. |
| Browser | Current evergreen browsers (Chrome, Edge, Firefox, Safari). Uses `color-mix`, `dvh`, container-free CSS and CSS `clamp()`. |
| Stack | React, TypeScript, Tailwind 4, React Aria Components, Lucide. |
| Assets | Fonts and icons are self-hosted or bundled. Watch page weight: fonts under 150 KB, no icon set imported as a whole. |
| Content | Never invent claims or text. Sample text in demos is filler only. |
| Language | Left-to-right only. The app sets `<html lang>`. |
