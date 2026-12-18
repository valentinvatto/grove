<div align="center">
  <img src="assets/monogram.svg" alt="" width="96" height="96">
  <h1>Grove</h1>
  <p>A dark, spacious React UI framework for <strong>multiplayer game websites and tools</strong>.</p>
  <p>
    <a href="https://github.com/valentinvatto/grove/actions/workflows/check.yml"><img alt="Checks" src="https://github.com/valentinvatto/grove/actions/workflows/check.yml/badge.svg?branch=main"></a><br>
  </p>
  <br>
</div>

Grove gives your site a finished look and the parts to build it from: layout, text, forms, dialogs,
menus, navigation, cards and tables. They share one dark theme, fit a phone as well as a 4K screen, and
work by mouse, touch, keyboard and screen reader.

Use it for a server list, a community page, a stats tracker, an admin panel, or whatever your game needs
next.

You need React 19. The stylesheet comes ready-made, so your site needs no Tailwind of its own.

## Why "Grove"?

The name and the green come from Grove Street, the well-known street in *Grand Theft Auto: San Andreas*.
Grove is our love letter to the small multiplayer games, and to the websites and tools their players build
around them. It isn't tied to any one game.

## How it's built

- **Components** (`src/components`): React and TypeScript on top of
  [React Aria](https://react-aria.adobe.com), which takes care of focus, keyboard and screen readers.
  Each has its own address, so a site loads only what it uses.
- **Theme** (`src/theme`): one stylesheet with the colours, sizes and fonts in it. Nothing is loaded from
  somewhere else.
- **Palettes** (`src/palettes`): every colour, in one object you can replace with your own.
- **Gallery**: every component live, with its props and the code to copy, made with
  [Loupe](https://gitlab.com/warstones/loupe).

## Setup

Grove is a package on GitHub, which asks everyone for a token, even for public packages.

1. **Make a token**, once per computer: on GitHub, **Settings → Developer settings → Personal access
   tokens → Tokens (classic)**, with only `read:packages`. Save it outside your project:

   ```bash
   npm config set --location=user //npm.pkg.github.com/:_authToken YOUR_TOKEN
   ```

2. **Tell your site where Grove is**, in the `.npmrc` beside its `package.json`. This line holds no
   secret, so commit it:

   ```text
   @valentinvatto:registry=https://npm.pkg.github.com
   ```

3. **Install it**, with the icons:

   ```bash
   pnpm add @valentinvatto/grove lucide-react
   ```

4. **Wrap your site** in `ThemeProvider` and load the stylesheet, once:

   ```tsx
   import '@valentinvatto/grove/theme.css';
   import { Play } from 'lucide-react';
   import { ThemeProvider } from '@valentinvatto/grove';
   import { Button } from '@valentinvatto/grove/button';
   import { ToastRegion } from '@valentinvatto/grove/toast';

   export function App() {
   	return (
   		<ThemeProvider>
   			<Button startIcon={Play}>Start playing</Button>
   			<ToastRegion />
   		</ThemeProvider>
   	);
   }
   ```

`ToastRegion` is where messages from `toast.show()` appear; leave it out if you don't use them. A
`401`, `403` or `404` while installing means the token or the `.npmrc` line is missing. Netlify, Vercel
and other build servers need a token too, as a secret in their settings.

## Your own colours

Start from Grove's palette, change what you like, and pass it to `ThemeProvider`:

```tsx
import { grove, ThemeProvider } from '@valentinvatto/grove';
import type { Palette } from '@valentinvatto/grove';

const violet: Palette = {
	id: 'violet',
	name: 'Violet',
	colors: {
		...grove.colors,
		primary: '#7B2FBE',
		primaryHover: '#8539C8',
		primaryPressed: '#6A24A8',
		primaryText: '#C58BF2',
	},
};

export function App() {
	return <ThemeProvider palette={violet}>…</ThemeProvider>;
}
```

`primary` is for filled things, with `onPrimary` on top. `primaryText` is the same colour made lighter,
for text, icons and lines on the dark page. Keep both pairs at a contrast of 4.5 or more.

## Routers and Next.js

Links work without any setup. To change pages without a reload, give `ThemeProvider` your router's
`navigate` function, and every link, button and card uses it.

In Next.js, pages can stay server components. A server component can't pass an icon or a handler to
Grove, though, so a file that does starts with `'use client'`.

## Development

You need Node 22.18 or newer. Run `pnpm install`, then `pnpm loupe`, and open `http://localhost:4747`.
The gallery follows your changes.

## Scripts

Run from the repo root.

| Command | What it does |
| ------- | ------------ |
| `pnpm install` | Installs everything. |
| `pnpm loupe` | Starts the gallery on port 4747, reloading on change. |
| `pnpm check` | Runs every check below and both builds; GitHub runs the same. |
| `pnpm lint` | Lints everything. |
| `pnpm typecheck` | Typechecks the components, demos, tests and scripts. |
| `pnpm test` | Runs the tests. |
| `pnpm format` | Formats every file; `pnpm format:check` only reports. |
| `pnpm build` | Builds the package into `dist/`, which is never committed. |
| `pnpm loupe:build` | Builds the gallery into `dist-loupe/`. |
| `pnpm loupe:deploy` | Builds the gallery and puts it on the `loupe` branch, for GitHub Pages; `--dry` only builds. |
| `pnpm bump <version>` | Sets the new version and dates the notes in `CHANGELOG.md`; see [AGENTS.md](AGENTS.md#versioning). |
| `pnpm version:check` | Checks that a change to what ships has a bigger version than main. |
| `pnpm ship` | From `main`: checks, releases the version and updates the online gallery; GitHub then publishes the package. `--dry` only checks. Needs [`gh`](https://cli.github.com), logged in. |

## Contributing

Code conventions are in [AGENTS.md](AGENTS.md). They are written for AI agents, but work for people
too.

## 👋 Heads up: AI agents work here too

AI coding agents are guided here, so their code keeps the same quality:

- **`AGENTS.md`**: how we code. Quality, structure, the stack. General enough to reuse in another
  project.
- **Guidebooks** ([.claude/skills/](.claude/skills/)): how we work in this repo. Detailed rules
  and playbooks, written as **patterns, not specific files**, so they don't go stale.
- **The [hook](.claude/hooks/guidebooks.mjs)** makes it work: an agent can't edit the code until it
  has loaded the matching guidebook.

---

Grove is fan-made. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
