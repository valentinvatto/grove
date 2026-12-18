# Grove · build instructions

> **Changed from the original Vinewood specs (18 December 2026, agreed with the owner)**
>
> - The library is **Grove**, package `@valentinvatto/grove`, prefix `gr-`.
> - The accent is Grove Street green (`#008000`) with white on it, not lime. It is a fill only. A new role, `primaryText` (`#4CC24C`), is the green for text, icons and thin lines, because `#008000` is too dark to read on the dark surfaces. Tooltip text is `canvas`.
> - The gallery is **Loupe** (`@warstones/loupe`), laid out as its skill says: `<name>.loupe.ts` and `demos/` beside `types.ts`.
> - `dist/` is built by the release and never committed. The package is published to GitHub Packages by `pnpm ship`.
> - The house rules are in `AGENTS.md` and the guidebooks in `.claude/skills/`. They win over the working rules below; these specs own the design values.

**Read this file first, then `index.md`.** Implement exactly what the specs say. Do not change a design value (colour, size, spacing, radius, time, wording of a rule). If a value is missing or something conflicts, stop and ask the owner. Where a spec has an **Open** section, build the stated default.

## What this is

A small, themeable React component library for **GTA tools websites** made by small developers. The first app that uses it is a Grand Theft Radio website (fan radio stations streamed from archive.org). Other small GTA tool sites may follow. Apps install the package, wrap their root in `ThemeProvider`, and use components. They never write Tailwind classes and never compile the library.

- Website only. Responsive from a 360 px phone to 4K screens. No native mobile app, so there is **one flavour** and no `platform` setting.
- Dark only. One palette (`grove`), swappable by contract (`theme.md`).
- Generic components only. Radio-specific parts (station card, player bar, live badge, ad slot) belong to the app and are **not** in this library.

## Stack

| Topic | Choice |
| --- | --- |
| Language | TypeScript (strict), React 19 as a peer dependency |
| Styling | Tailwind CSS 4, used inside the library only, built into one `dist/theme.css` |
| Behaviour | React Aria Components (`react-aria-components`) for every interactive part |
| Icons | `lucide-react` through the `Icon` wrapper (`foundations/icons.md`) |
| Gallery | `@warstones/loupe` (one page per component, demos per state) |
| Tests | Vitest, Testing Library, axe-core |
| Package manager | pnpm. Pin every dependency to an exact version (no `^` or `~`). React and React DOM are peer dependencies. |

**Reference project (read-only):** if available, `C:\Projects\warstones\garnet` is a finished library built the same way. Copy its structure and discipline for: `package.json` (`exports`, scripts, `check`), the theme build script, `loupe.config.json`, `eslint` and `vitest` setup, the gallery skill in `.claude/skills/loupe/`, and its `AGENTS.md` rules on file names, comments and tests. Do **not** copy its colours, shapes, fonts, flavours (`web`/`mobile`), SCSS, or its Phosphor icons. Never modify it. Use its pinned dependency versions as a starting point.

## Repository layout to create

```text
src/
  theme/              tokens.css (from specs), index.css, gallery.css
  palettes/           types.ts, grove.ts, index.ts   (the only place colour values appear)
  fonts/              the two font files, OFL licences, LICENSE.md
  lib/                shared code, one role per file (space.ts, useMediaQuery.ts, classNames.ts ...)
  provider/           ThemeProvider and useTheme (exported from the package root)
  components/<name>/  index.tsx, types.ts, optional style.css, <name>.loupe.ts, demos/
tests/                checks across the whole repo (every gallery demo's accessibility, palette contrast)
scripts/              Node build scripts
dist/                 generated; never edited by hand
.specs/               these specs, kept in the repo
```

- File and folder names are camelCase (`iconButton/`). Fixed names: `index.tsx`, `types.ts`, `style.css`, `package.json`, `README.md`, `*.loupe.ts`.
- One exported component per file, PascalCase, named exports. Hooks are `useXxx`. Props types live in the folder's `types.ts`.
- Inside `src/`, import with relative paths. Apps import from `@valentinvatto/grove` (root: `ThemeProvider`, `useTheme`, `useMediaQuery`, `breakpoints`, `grove`), `@valentinvatto/grove/theme.css`, `@valentinvatto/grove/icons`, and `@valentinvatto/grove/<name>` for each component folder.
- Name files by role, never `utils.ts` or `helpers.ts`.
- Library code builds to plain ES modules with `.d.ts` files and source maps; no CSS or asset imports from TypeScript; `react`, React Aria and Lucide stay external.
- No `prepare` or `postinstall` scripts.
- Every function and component has a short doc comment saying what it does and any non-obvious why.

## Styling rules

1. Tailwind first, with the token utilities from `tokens.css` (`bg-surface`, `text-ink`, `rounded-card`, `h-control-md`). No Tailwind default colours, no arbitrary values (`w-[13px]`). A value computed at runtime may use an inline style.
2. Every colour, size, radius, shadow and duration is a token. If one is missing, ask; do not hard-code.
3. Colour values (hex, `rgb()`) appear only in `src/palettes/`.
4. CSS only when Tailwind cannot express it: at most one `style.css` per component folder, class names `gr-block__element--modifier`, no ids, no element selectors outside `src/theme/`.
5. Custom properties use the `--gr-` prefix; classes written by hand use `gr-`.
6. Never go smaller than the spec. The design is **spacious**; if a sheet or screenshot looks tight, follow the numbers in the specs.

## How to work

1. Build in the order in `index.md`. One group at a time; each group is complete (all components, all states, gallery, tests) before the next starts.
2. For each component: read its spec in `components/<group>.md` (one file per group; each component has its own section) and the foundations it names. Implement the API exactly as typed. Cover every variant and state in the table.
3. For each component write its gallery page and demos (use the loupe skill and Garnet's `.claude/skills/loupe/SKILL.md` as the pattern; this library has one flavour, so no `web`/`mobile` sections: confirm the exact folder layout for a single-flavour project against the skill shipped inside `@warstones/loupe`). Demos import only from the package name, show every variant and state, and the props table matches `types.ts`.
4. Run `pnpm check` (lint, typecheck, tests, build, gallery build) before saying anything is done. Fix every error; never silence one.
5. Look at the gallery at 360, 1024, 1440 and 2560 px wide, and at 200% zoom.
6. Report what you could not run or look at as unverified. Never touch git state unless asked.

## Definition of done (every component)

- [ ] Matches its spec: API, anatomy, every variant and state.
- [ ] Only token classes; no raw values.
- [ ] Keyboard-operable; visible focus; accessible name; passes axe in every demo.
- [ ] Targets at least 44 px on touch; text at least 14 px.
- [ ] Reduced motion respected.
- [ ] Gallery page with demos for each variant, state and responsive behaviour.
- [ ] Tests for logic we wrote (not for what React Aria already guarantees).
