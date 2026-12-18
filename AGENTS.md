# Agent instructions

Instructions for AI coding agents working in this repo. Apply them to the work at hand; do not
reformat or reorganize unrelated files.

## This project

- **Name:** `@valentinvatto/grove`; the repo is `valentinvatto/grove` on GitHub.
- **Product:** Grove, a dark, spacious UI framework: a theme and React components that apps install
  as one built package. Apps never compile it, never write its classes, and never need its tools.
- **Audience:** developers of websites and tools around Grand Theft Auto. What they build must work
  for anyone, on a phone as well as on a 4K screen, by mouse, touch, keyboard and screen reader.
- **Scope:** what several of those sites need. One look, dark only, one flavour that is responsive.
  Colours can be swapped with a palette. An app's own features never belong here.

## Stack and layout

TypeScript and React, built on React Aria Components, styled with Tailwind CSS 4 compiled into one
stylesheet. Plain Node JavaScript for the repo's own commands. One package, pnpm.

```text
src/
  components/     one folder per component, with its gallery entry and demos
  provider/       ThemeProvider and useTheme
  palettes/       every colour value, one file per palette
  theme/          the tokens, and the styles several components share
  lib/            code that two or more components share, named for what it does
  fonts/          the self-hosted fonts and their licences
examples/         whole screens for the gallery, never shipped
scripts/          the commands run from the root, one folder each
tests/            checks across the whole repo
docs/             the guide for people who use Grove, read on GitHub and shipped in the package
.specs/           the design Grove was built from; read it for intent, the code wins
```

- Use `pnpm` (never npm/yarn). Pin every dependency to an exact version. React and React DOM are
  peer dependencies. Add a dependency only for a real need, and say why in your report.
- Style with Tailwind's utilities first, and one `style.css` per component where they are not
  enough. No CSS-in-JS, no Sass. The detailed rules are in the `guidebook-components` skill.
- `docs/` is plain Markdown with relative links, so they work on GitHub; never MDX, never
  `[[wikilinks]]`.
- Generated output (`dist/`, `dist-loupe/`, `.theme/`) is never edited and always ignored by git.
  `dist/` reaches apps only inside the published package; never commit it.

## The contract with apps

Everything an app can see is a promise. Keep it small, and keep it.

- The contract is: what `exports` in `package.json` lists, every component's props and their
  defaults, the palette roles, and how an existing variant looks and behaves.
- Prefer adding to changing. A removed or renamed export, prop, option or palette role, a changed
  default, or a clearly different look of an existing variant is **breaking**: say so in your
  report and in `CHANGELOG.md`, with what the app has to do.
- A component takes plain props with plain names, the same name for the same idea everywhere. It
  never takes a class name, a style or a bag of HTML attributes: that would make every detail inside
  it part of the contract. `ThemeProvider` is the one exception, for an app's own root.
- Never expose a type or a name of React Aria where a plain one of ours will do. An app should not
  notice if we replace what is inside.

## Tests

Test enough to change Grove without fear, not to prove every detail of it. These rules win over
any skill:

- Name the failure a test would catch and who it would hurt. No clear answer, no test.
- Spend effort by damage: thorough where a person could not use a site at all or an app would stop
  building, the essentials for behaviour we wrote ourselves, nothing for a cosmetic flaw.
- Test what a person does and gets, through roles and names; never class names, internal state, or
  what React Aria already guarantees.
- Every gallery demo is checked for accessibility, and every palette for contrast, by itself. A
  failure is fixed in the component or the palette, never by excluding it from the check.

When something that worked breaks, first add the test that fails because of it, then fix it.

**Required:** before you write, change, fix, debug, review or run any test (anything under
`tests/` or a `*.test.*` file), load the `guidebook-tests` skill first. Do not work from memory.

## Code quality

Universal principles. The skills in "Skills" make them concrete: the anatomy of a component, where
a style goes, and the playbooks for each kind of change.

**Structure**

- Organize by responsibility. Name files by role or feature, never `utils`, `helpers`, `common` or
  `lib`: put code in the file that owns it.
- Make it clear how code is coupled. A folder whose files work together has one entry file,
  `index`, where a reader starts: it is the main thing, and the others support it. Never add an
  `index` that only re-exports the files beside it; the one exception is the package entry.
- Code lives as close as possible to the one thing that uses it. It moves up only when a second
  user exists, not when one is imagined.
- Create files only when the responsibility exists. No empty placeholders, extra layers, options or
  settings for cases that do not exist yet. Prefer what the browser, React Aria or an installed
  package already does; write our own code only when they cannot do the job.
- File and folder names are camelCase, never kebab-case. Fixed names keep their spelling:
  `package.json`, `AGENTS.md`, `README.md`, `CHANGELOG.md`, `SKILL.md` and the like.
- One exported component per file, a PascalCase named export. Hooks are `useXxx`. No default
  exports, except where a tool requires one (a demo, a config file).
- Types that others use live in the `types.ts` of the folder that owns them, and are imported with
  `import type`. A type only one file uses stays in that file.

**Imports**

- At the top. A file with six imports or fewer has one sorted list: no headings, no blank lines,
  npm packages (and `node:`) first, then the rest from shortest to longest line.
- Above six, npm packages come first with no heading, then each kind of import under its own
  heading with a blank line between groups: `// Components`, `// Libs`, `// Types`. Leave out a
  heading with nothing under it. An import never sits under another kind's heading; every type
  import goes under `// Types`.
- Within a group, order from shortest to longest line. Demos, examples and tests have no headings,
  however many imports they have.
- Inside `src/`, import with relative paths and never through the package's own name. Demos,
  examples and nothing else import through the package name, exactly as an app does.

**Comments and docs**

- Comment what the code can't say: why it's done this way, a limit, or a consequence. Keep it as
  short as it can be; one line is fine, and often none is needed. Don't describe what the code
  already shows. Plain prose, wrapped at about 100 characters.
- An exported component gets a doc comment of one to three lines: what it is for, then what a
  person choosing it needs to know. Developers read it on hover, so write it for them. The same
  goes for everything else an app can import.
- A prop gets a one-line doc comment when its name and type leave something out: a unit, a limit, a
  default that surprises, what happens because of it.
- Any other function gets a doc comment only when its name and types leave something out. No JSDoc
  tags, except in `scripts/`, where `@param`, `@returns` and `@type` are the types `tsc` checks.
- Never put a comment above a type declaration itself, or at the top of a file to say what it is;
  their names do that.
- For a variable or a single line, a short trailing comment beats a block above it.

**Order inside a file**

- A file reads top-down: what it uses, what it offers, then the private details. Related code stays
  together.
- Imports, re-exported types, `// Constants`, what the file offers, then `// Internals`: the small
  parts and helpers only this file needs. Write a heading only when its section has code. Where a
  file offers functions and has internals, what it offers is headed `// Functions`; a component
  needs no such heading.
- Inside a component: `// State` (state, refs, ids, custom hooks), `// Derived values`,
  `// Effects`, `// Handlers`, then the `return`, with a blank line before it. A component with only
  a line or two before its `return` needs no headings.
- Functions inside a component are `handleSomething`; the props they are passed to are
  `onSomething`. A boolean starts with `is`, `has`, `shows` or `allows`.
- No question inside a question: never nest one ternary in another. Use separate conditions, an
  early `return`, or a small function.
- Same kind of file, same order, so a reader always knows where to look.

**Safety**

- Secrets (a GitHub token, a registry token) live in the environment or in GitHub's own secrets,
  never in a committed file, and are never printed.
- Text from an app renders as text, never as markup: no `dangerouslySetInnerHTML`.
- A component never calls the network, writes to storage, or reads anything outside its own element
  beyond what its job needs. Fonts are shipped in the package, never fetched from a CDN.
- Never add an install script (`prepare`, `postinstall` and their kin): it would run on the machine
  of everyone who installs Grove.

## Behaviour the code must keep

- **Everyone can use it.** Every interactive element has a name, works by keyboard, shows where the
  focus is, and is at least 44 px to a finger. Meaning is never carried by colour alone. Text has a
  contrast of at least 4.5:1, and lines that matter 3:1.
- **It reads large and calm.** Nothing is set smaller than the smallest type token, and people's own
  text size always works: sizes are in `rem`, and nothing has a height that cuts off its text.
- **It fits every screen**, from 320 px to 4K and at 200% zoom, without scrolling sideways. Only a
  table, tabs and code may scroll sideways, inside their own box.
- **Motion is decoration.** Nothing depends on it, and people who ask for less motion get none.
- **Nothing moves by itself.** Loading, an error, a hover or a focus never shifts what is around it.
- **It renders on a server.** No component touches `window` or `document` while rendering, and the
  first paint already has its colours and its layout.
- **It follows the palette.** Every colour comes from a palette role, so an app's own palette reaches
  every corner, floating layers included.
- **It works in any React app.** Grove never depends on a router, a framework or a bundler; an app
  hands those in as props.

## Versioning

- `package.json` holds the one version. Never edit it by hand; set it with `pnpm bump <version>`.
- `CHANGELOG.md` lists what changed for the developers of apps, newest first. Every change an app
  can notice adds its line under `## Unreleased`; `pnpm bump` turns that heading into the version,
  and the section becomes the GitHub release notes.
- Before the done report, run `pnpm version:check`. If it asks for a new version: propose a
  `CHANGELOG.md` line written for the developers of apps and the next version, **major** for a
  breaking change (**minor** while Grove is below 1.0.0), **minor** for a new feature, **patch** for
  anything else; ask the developer to confirm both, then add the line and run `pnpm bump <version>`.
- `pnpm ship` (from `main`, on the maintainer's PC) checks, then makes the tag and the GitHub
  release; the tag's workflow publishes the package. `pnpm ship --dry` only checks. Never run
  `pnpm ship` without `--dry` unless the developer asked for exactly that.

## Before you finish

- Check every point a change affects (the props, the gallery entry and demos, the docs, the
  changelog, other components that use it), and run what exists:
  - `pnpm check` runs everything: lint, format, types, tests, the build and the gallery build.
    GitHub runs the same; keep them equal. Also `pnpm version:check`, which runs on pull requests.
  - A change anyone can see: also run `pnpm loupe` and look at it, at phone width and wide, by
    keyboard too. Report anything you could not run or look at as unverified.
- Fix the cause of every error, warning or failing test; never silence it (disable comments, casts,
  skipped tests, empty catches, loosened config).
  - One exception: a cast, or a `@ts-expect-error`, is allowed where TypeScript cannot express
    something the code guarantees. Keep it to one place and comment why it is true.
- Say plainly what failed or could not be verified. Never end work with a free-form "all done".
- Never touch git state (commits, branches, tags, remotes) unless asked.

## Skills

Skills live in `.claude/skills/`. Load the one that matches before you touch the code, every time:
the rules are too long to hold from memory.

- Work in `src/` or `examples/`: load the `guidebook-components` skill first. Required.
- Work on a gallery entry, a demo, an example or `loupe.config.json`: also load the `loupe` skill
  first. Required. It comes from Loupe and is refreshed with `pnpm exec loupe init`; never edit it.
- Work in `scripts/` or `.github/`: load the `guidebook-scripts` skill first. Required.
- Any test work: load the `guidebook-tests` skill first. Required.
