---
name: loupe
description: Write and maintain this UI library's gallery with @warstones/loupe - a `name.loupe.ts` and a `demos/` folder per component or example screen. Use when adding or changing a component, its demos or props table, an example screen, a section, or loupe.config.json.
---

# Loupe

`pnpm loupe` serves the gallery at http://localhost:4747; `pnpm loupe:build` writes `dist-loupe/`. The
gallery finds entries on its own: there is no registry, index or route file to update. It only
reads this repo, never writes to it; the one exception is `loupe init`, which creates
`loupe.config.json` (never over an existing one) and refreshes this skill.

`loupe build` expects the gallery at the root of a domain. When the host serves it from a folder
(GitHub Pages serves a repo from `/<repo>/`), build it with that folder, a slash at both ends:
`loupe build --base /my-ui/`. Never patch Loupe or rewrite its output for this. The host must also
answer unknown addresses with `index.html`; on GitHub Pages, copy it to `404.html`. `loupe dev`
always serves from the root.

After updating Loupe, read `node_modules/@warstones/loupe/CHANGELOG.md`: it says what changed in
each version and, for a major one, what this repo must change.

An **entry** is one page: a component (default) or an example screen. A **demo** is one file in
the entry's `demos/` folder, rendered in an isolated frame and shown as code exactly as written.

## Folder rules

```text
src/web/components/button/
  button.tsx  types.ts
  button.loupe.ts      the entry: metadata and props table, beside types.ts
  demos/
    variants.tsx         one demo per file, default-exports a component
    withIcon.tsx         title "With icon", address .../with-icon
    _icons.tsx           starts with _: a helper, never a demo
```

- One `.loupe.ts` per folder, always with a `demos/` folder beside it, and no `demos/` folder
  without one. Breaking this fails the build with the file named; fix that file.
- Demo titles and addresses come from file names: name files in camelCase for what they show.
- A demo is what developers copy: import the component from its real path, keep it
  self-contained, no gallery code in it. Shared bits go in a `_` helper.

## A component entry

```ts
// button/button.loupe.ts
import { defineLoupe } from '@warstones/loupe';

import { Button } from './button';

export default defineLoupe({
  title: 'Button',
  description: 'Triggers an action.',
  category: 'Forms',            // sidebar group; optional
  section: 'web',               // only when loupe.config.json has sections
  component: Button,
  props: {
    variant: { description: 'Visual weight.', default: "'primary'", options: ['primary', 'ghost'] },
    disabled: { description: 'Blocks interaction.', default: 'false' },
    onClick: { description: 'Called on press.' },
  },
  order: ['variants'],          // optional: these demos first, the rest alphabetically
});
```

```tsx
// button/demos/variants.tsx
import { Button } from '../button';

export default function Variants() {
  return (
    <div className="flex gap-2">
      <Button>Primary</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  );
}
```

## Props table

- Every prop must be listed, optional ones included. A missing, unknown or misspelled prop, or
  an `options` value the prop's type does not allow, fails `tsc`: run the typecheck after edits.
- `default` is written as code (`"'primary'"`, `"false"`). Leave out `options` when the values
  are not a short list.
- Keep the props type a plain type: `extends HTMLAttributes<...>` makes every DOM prop
  required in the table. Use `Pick<...>` for the few DOM props the component really takes.

## Example screens

A full screen built with the library (login page, dashboard), for inspiration. It has its own
folder, never inside a component's folder, and no props table:

```text
src/web/examples/loginPage/
  loginPage.loupe.ts   defineLoupe({ title: 'Login page', kind: 'example', section: 'web' })
  demos/default.tsx      the whole screen in one file, so the copy is complete
```

Example frames have a fixed, screen-like height and scroll inside.

## Sections

Sections are separate designs (`web`, `mobile`), set in `loupe.config.json`. With sections, every
entry needs `section`; without them, no entry may have one. `src/web/` and `src/mobile/` never
import each other; both may import `src/shared/`.

## Dark, light and palettes

The gallery's Settings menu (the gear) has a Light/Dark choice that puts `class="dark"` on each
demo's `<html>` (and removes it in light). The library's main CSS must use Tailwind's class-based dark mode, once, right after
`@import "tailwindcss"`:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Components keep using `dark:` as usual. If `palettes` is set in the config, the Palette menu puts
the chosen id on each demo's `<html>` as `data-palette` (the first palette is the default), so a
library styles it with `:root[data-palette='scarlet'] { ... }`. Never add theme classes, palette
attributes or providers inside demos. A demo
with no background shows the gallery's faint canvas; give it one if the design needs it.

## Mobile-sized demos

To show a phone-shaped demo, wrap it: `<div className="mx-auto max-w-[390px]">`. Breakpoints
(`sm:`, `md:`) still see the frame's full width; use container queries (`@container`, `@sm:`)
when a component must react to the wrapper.

## loupe.config.json (optional, repo root)

```json
{
  "title": "Warstones UI",
  "theme": "light",
  "css": "src/styles/index.css",
  "port": 4747,
  "sections": [{ "id": "web", "label": "Web" }, { "id": "mobile", "label": "Mobile" }],
  "palettes": [{ "id": "peach", "label": "Peach" }, { "id": "scarlet", "label": "Scarlet" }]
}
```

- `theme`: the starting theme, `dark` (default) or `light`; readers can still switch.
- `palettes`: optional colour palettes, `{ id, label }` with unique lowercase ids; the first is the
  default. Two or more add a Palette menu to Settings; the id reaches demos as `data-palette`.
- `css`: the library's stylesheet, loaded inside demo frames only. It is compiled with this repo's
  PostCSS config, so Tailwind needs `@tailwindcss/postcss` in `postcss.config.mjs`.
- An unknown key or a wrong value fails with a message. Restart `pnpm loupe` after editing.

## Keep gallery files out of the library

Library code never imports a `.loupe.ts` or anything in `demos/`. If the library build runs
`tsc` over `src/`, its build tsconfig excludes `**/*.loupe.ts` and `**/demos/**`; the normal
typecheck keeps them, since it is what checks the props tables.
