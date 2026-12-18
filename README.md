<div align="center">
  <img src="docs/grove.svg" alt="" width="96" height="96">
  <h1>Grove</h1>
  <p>A dark, spacious <strong>React UI framework</strong> for websites and tools around GTA.</p>
  <p><a href="docs/Start%20here.md"><strong>Read the docs →</strong></a></p>
  <br>
</div>

Named after Grove Street, and just as green. You install one package, add one stylesheet, and put
your pages together from components that already look good, read easily and work for everyone, on a
phone as much as on a 4K screen. You never write CSS for them, and you don't need Tailwind.

You need React 19.

## What you get

- **51 components**: layout, text, buttons, forms, dialogs, menus, toasts, navigation, cards, tables
  and more. [See them all](docs/All%20the%20components.md).
- **One look**: dark, calm, with big type and room to breathe. The colours, sizes and fonts are in the
  package; nothing is loaded from somewhere else.
- **Your own colours** if you want them: a palette is one small object.
- **Accessible from the start**: keyboard, touch, screen readers, contrast and reduced motion are
  taken care of, on top of [React Aria](https://react-aria.adobe.com).
- **TypeScript that helps**: plain props, each with a short explanation when you hover over it.
- **A gallery** with live examples of everything, and the code to copy.

## How it looks in code

```tsx
import '@valentinvatto/grove/theme.css';
import { Play } from 'lucide-react';
import { Text } from '@valentinvatto/grove/text';
import { ThemeProvider } from '@valentinvatto/grove';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Container } from '@valentinvatto/grove/container';

export function App() {
	return (
		<ThemeProvider>
			<Container>
				<Stack gap="lg" align="start">
					<Text variant="h1">Welcome to Los Santos</Text>
					<Button size="lg" startIcon={Play}>
						Find a server
					</Button>
				</Stack>
			</Container>
		</ThemeProvider>
	);
}
```

## Setup

Grove is a package on GitHub, and GitHub asks everyone for a token before it hands out a package.
You do that part once per computer:

1. **Make a token** on GitHub (Settings → Developer settings → Personal access tokens → Tokens
   (classic)) with only the `read:packages` scope, and save it on your computer:

   ```bash
   npm config set --location=user //npm.pkg.github.com/:_authToken YOUR_TOKEN
   ```

2. **Tell your site where Grove lives.** Add this line to the `.npmrc` next to your `package.json`. It
   holds no secret, so it's fine to commit:

   ```text
   @valentinvatto:registry=https://npm.pkg.github.com
   ```

3. **Install it**, with the icons:

   ```bash
   pnpm add @valentinvatto/grove lucide-react
   ```

Then follow [02 Your first page](docs/02%20Your%20first%20page.md).

Update later with `pnpm update @valentinvatto/grove`. `CHANGELOG.md` says what changed, and what to do in the
rare case that something needs your attention.

## Docs

The guide is in [`docs/`](docs/Start%20here.md): installing it, your first page, spacing, forms,
dialogs, your own colours, routers and Next.js, and what to do when something goes wrong. Begin with
**Start here**.

## 👋 Heads up: AI agents work here too

AI coding agents are guided here, so their code keeps the same quality:

- **`AGENTS.md`**: how we code. Quality, structure, comments, tests, and what must never break.
- **Guidebooks** ([.claude/skills/](.claude/skills/)): how we work in this repo. Detailed rules and
  playbooks, written as **patterns, not specific files**, so they don't go stale.
- **The [hook](.claude/hooks/guidebooks.mjs)** makes it work: an agent can't edit `src/`, `examples/`,
  `scripts/` or the tests until it has loaded the matching guidebook.

## Working on Grove itself

This part is only for changing Grove, not for using it. The house rules are in `AGENTS.md`.

```bash
pnpm install
pnpm loupe        # the gallery on http://localhost:4747
```

You need Node 22.18 or newer and pnpm.

| Command | What it does |
| --- | --- |
| `pnpm loupe` (or `pnpm dev`) | Serves the gallery, and follows your changes |
| `pnpm check` | Everything below that checks, then both builds. GitHub runs the same |
| `pnpm lint` | Oxlint, type-aware |
| `pnpm typecheck` | `tsc` over the components, the demos, the tests and the scripts |
| `pnpm format`, `pnpm format:check` | Prettier |
| `pnpm test` | The tests, with every demo checked for accessibility and every palette for contrast |
| `pnpm build` | Builds the library into `dist/`, which is never committed |
| `pnpm loupe:build` | Builds the gallery as a website into `dist-loupe/` |
| `pnpm bump <version>` | Sets the version and turns `## Unreleased` into its changelog section |
| `pnpm version:check` | Fails when a change to what ships has no new version |
| `pnpm ship` | From `main`: checks, then tags and releases; GitHub then publishes the package |

## Releasing

1. On a branch, run `pnpm bump <version>`, and merge it to `main`.
2. From `main`, run `pnpm ship --dry` to see if everything is ready, then `pnpm ship`.

That's it: it makes the tag and the GitHub release, and GitHub builds and publishes the package. The
first time needs a little setup; [Releasing Grove](docs/internals/Releasing%20Grove.md) walks you
through it.

---

Grove is fan-made. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
