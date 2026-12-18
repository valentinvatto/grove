# Agent instructions

Instructions for AI coding agents working in this repo. Apply them to the work at hand; do not
reformat or reorganize unrelated files.

## This project

- **Name:** `@valentinvatto/grove`; the repo is `valentinvatto/grove` on GitHub.
- **Product:** Grove, a UI framework: a theme and React components that apps install as one built
  package. Apps never compile it and never write its classes.
- **Audience:** developers of websites and tools for games, above all small multiplayer ones.
- **Name and voice:** named after Grove Street in Grand Theft Auto: San Andreas, which the README tells.
  Everything else (gallery, demos, tests) uses made-up games and servers, never a real game's names.
- **Scope:** one look, dark only, one responsive flavour. Only what several sites need; an app's own
  features never belong here.

## Stack and layout

TypeScript, React and React Aria Components, styled with Tailwind CSS 4. Plain Node JavaScript for the
repo's commands. One package, pnpm.

```text
src/
  components/     one folder per component, with its gallery entry and demos
  provider/       ThemeProvider and useTheme
  palettes/       every colour value, one file per palette
  theme/          the tokens, and the styles several components share
  lib/            code two or more components share, named for what it does
  fonts/          the self-hosted fonts and their licences
examples/         whole screens for the gallery, never shipped
scripts/          repo-wide commands run from the root
tests/            checks across the whole repo
assets/           the logos, for the README and wherever Grove is shown; never shipped
patches/          our changes to installed packages, applied by pnpm
```

- Use `pnpm` (never npm/yarn). Pin every dependency to an exact version. React and React DOM are peer
  dependencies. Add a dependency only for a real need, and say why in your report.
- Style with **Tailwind utility classes first**, and one `style.css` per component where they fall
  short. No CSS-in-JS, no Sass. The detailed rules are in the `guidebook-components` skill.
- Generated output (`dist/`, `dist-loupe/`, `.theme/`) is never edited and always ignored by git.
  `dist/` reaches apps only inside the published package.

## The contract with apps

- The contract is what `exports` in `package.json` lists, every component's props and defaults, the
  palette roles, and how an existing variant looks and behaves.
- Prefer adding to changing. Removing or renaming any of it, changing a default, or giving a variant a
  clearly different look is **breaking**: say so in your report and in `CHANGELOG.md`, with what the
  app has to do.
- Components take no class name, style or inherited HTML attributes: each would make their insides
  part of the contract. `ThemeProvider` is the one exception.
- React Aria is an implementation detail. Its types and names stay out of the props wherever a plain
  one of ours will do.

## Tests

Test enough to trust Grove, not to prove every detail of it. These rules win over any skill:

- Name the failure a test would catch and who it would hurt. No clear answer, no test; most changes
  need none.
- Spend effort by damage: thorough where a person could not use a site or an app would stop building,
  the essentials for behaviour we wrote ourselves, nothing for a cosmetic flaw.
- Test what a component does, never how it looks, or that a library does its own job.
- Every demo is checked for accessibility and every palette for contrast. Fix the component or the
  palette; never exclude one from the check.
- When something that worked breaks, first add the test that fails because of it, then fix it.

**Required:** before you write, change, fix, debug, review or run any test (anything under `tests/`, a
`*.test.*` file), load the `guidebook-tests` skill first. Do not work from memory.

## Code quality

Universal principles. The skills in "Skills" make them concrete.

**Structure**

- Organize by responsibility. Name files by role or feature, never `utils.ts` / `lib.ts`: put code in
  the file that owns it.
- Make it clear how code is coupled. A folder whose files work together has one entry file, `index`,
  where a reader starts: the main file the others support. Never add an `index` that only re-exports
  the files beside it; the one exception is the package entry.
- Code stays with the one thing that uses it, and moves up when a second one does.
- Create files only when the responsibility exists. No empty placeholders, extra layers, options or
  settings for cases that do not exist yet. Prefer what the browser, React Aria or an installed package
  already does.
- File and folder names are camelCase, never kebab-case, except names a tool fixes.
- One exported component per file, a PascalCase named export. Default exports only where a tool
  requires one. Hooks are `useXxx`.
- A type others use lives in the `types.ts` of the folder that owns it; a type only one file uses
  stays in that file. Import types with `import type`.

**Imports**

- At the top. A file with six imports or fewer has one sorted list: no headings, no blank lines, npm
  packages (and `node:`) first, then the rest from shortest to longest line.
- Above six, npm packages come first with no heading, then every kind of import under its own heading,
  however few it has, with a blank line between groups: `// Components`, `// Libs`, `// Types`. An
  import never sits under another kind's heading. Demos, examples and tests never use headings.
- Within a group, order from shortest to longest line. Correctness beats sorting where a side-effect
  import depends on its place.
- `src/` uses relative imports. Demos and examples import through the package name, as an app does.

**Comments and docs**

- Comment what the code can't say: why it's done this way, a limit, or a consequence. Keep it as short
  as it can be; one line is fine, and often none is needed. Don't describe what the code already shows.
  Plain prose, wrapped at about 100 characters.
- A function gets a doc comment only when its name and types leave something out; the comment says that
  thing. No JSDoc tags except where they do something: in `.mjs` files, `@param`, `@returns` and `@type`
  are the types `tsc` checks.
- A component gets no doc comment. A "why" goes as a short comment beside the line it explains; what
  the component is for goes in its gallery entry.
- Never put a comment above a type declaration itself; it describes itself. A property inside it gets a
  comment only when that adds what its name and type don't say (a unit, a limit, what `null` means): a
  one-line `/** */` above it, so it shows on hover in the app.
- For a variable or a single line, a short trailing comment beats a block above it. Consecutive
  variables that each need one all use trailing comments.

**Order inside a file**

- A file reads top-down: what it uses, what it offers, then the private details. Related code stays
  together under short headings named for its content. No comment at the top saying what the file is;
  its name does that.
- Imports, re-exported types, `// Constants`, what the file offers, then `// Internals`: the small parts
  and helpers only this file needs. Functions a file offers are headed `// Functions` when it also has
  internals; a component needs no heading.
- Component: `// State` (state, refs, ids, custom hooks), `// Derived values`, `// Effects`,
  `// Handlers`, then the `return` after a blank line. Skip a heading with nothing under it, and all of them in a component
  with only a line or two before its `return`.
- Functions inside a component are `handleSomething`; the props they are passed to are `onSomething`.
- Never nest one ternary in another. Use separate conditions, an early `return`, or a small function.
- Same kind of file, same order, so a reader always knows where to look.

**Safety**

- Secrets live in env variables or GitHub's own secrets, never in a committed file, and are never
  printed.
- Text from an app renders as text, never through `dangerouslySetInnerHTML`.
- Components never call the network or write to storage. Fonts ship in the package, never from a CDN.
- No install scripts (`prepare`, `postinstall`): they would run on the machine of everyone who installs
  Grove.

## Behaviour the code must keep

- Every interactive element has a name, works by keyboard, shows its focus and is at least 44 px to a
  finger. Text has a contrast of at least 4.5:1, lines that matter 3:1. Colour never carries meaning
  alone.
- Every component works from 320 px to 4K and at 200% zoom without scrolling the page sideways. Only
  a table, tabs and code scroll sideways, inside their own box.
- Sizes are in `rem`, and no height cuts off text, so a person's own text size always works.
- Loading, errors, hover and focus never move what is around them. Motion is decoration, and is off
  for people who ask for less.
- Components render on a server: no `window` or `document` while rendering, and the first paint has its
  colours and layout.
- Every colour comes from a palette role, floating layers included.
- Grove never depends on a router, a framework or a bundler; an app passes those in as props.

## Versioning

- `package.json` holds the one version. Never edit it by hand; set it with `pnpm bump <version>`.
- When developing several features, work on a `release/<version>` branch, and bump the version once,
  just before merging it.
- `CHANGELOG.md` lists what changed for the developers of apps, newest first. `pnpm bump` turns
  `## Unreleased` into the version, and the section becomes the GitHub release notes.
- Before the done report, run `pnpm version:check`. If it asks for a new version: propose a
  `CHANGELOG.md` line written for the developers of apps and the next version, **major** for a breaking
  change (**minor** while Grove is below 1.0.0), **minor** for a new feature, **patch** for anything
  else; ask the developer to confirm both, then add the line and run `pnpm bump <version>`.
- `pnpm ship` (from `main`, on the maintainer's PC) checks, makes the tag and the GitHub release, and
  puts the gallery online; the tag's workflow publishes the package. Run it, or `pnpm loupe:deploy`,
  only when the developer asks for exactly that; `--dry` only checks.

## Before you finish

- Check every point a change affects (the props, the gallery entry and demos, the README, other
  components that use it), and run what exists:
  - `pnpm check`: lint, format, types, tests and both builds. GitHub runs the same; keep them equal.
  - A visible change: also run `pnpm loupe` and look at it, at phone width and wide, by keyboard too.
    Report anything you could not run or look at as unverified.
- Fix the cause of every error, warning, or failing test; never silence it (disable comments, casts,
  skipped tests, empty catches, loosened config).
  - One exception: a cast, or a `@ts-expect-error`, is allowed where TypeScript cannot express something
    the code guarantees. Keep it to one place and comment why it is true.
- Say plainly what failed or could not be verified. Never end work with a free-form "all done".
- Never touch git state (commits, branches, tags, remotes) unless asked.

## Skills

Skills live in `.claude/skills/`. Load the one that matches before you touch the code, every time: the
rules are too long to hold from memory.

- Work in `src/` or `examples/`, except tests: load the `guidebook-components` skill first. Required.
- Work on a gallery entry, a demo, an example or `loupe.config.json`: also load the `loupe` skill first.
  Required. It ships with Loupe and `pnpm exec loupe init` refreshes it; never edit it.
- Work in `scripts/`, `.github/` or `patches/`: load the `guidebook-scripts` skill first. Required.
- Any test work: load the `guidebook-tests` skill first. Required.
