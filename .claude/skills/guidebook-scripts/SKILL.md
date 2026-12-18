---
name: guidebook-scripts
description: How to write and change the repo's own commands in scripts/ (building, the dev server, versions, releasing, putting the gallery online), the GitHub workflows in .github/ and the package patches in patches/. MUST be loaded before you create, change, fix, debug, explain or review anything under scripts/, .github/ or patches/, the scripts and exports in package.json, or the way the package is built, versioned or published. Also load it before answering how dist/ is made, how a release works, or why a build, a pack or a publish fails.
---

# Scripts guidebook

The commands in `scripts/` are plain Node (`.mjs`) with JSDoc types that `tsc` checks. They follow the
root `AGENTS.md` for imports, headings and comments. Read a sibling command first and copy its shape.

## Layout

- One folder per command, `scripts/<command>/`. Its `index.mjs` holds the main code: it reads the
  arguments, moves to the repo root, runs the stages from top to bottom, and is the one place that
  catches an error, prints it and exits non-zero.
- `steps/` holds stages that run in a fixed order; `parts/` holds helpers with no order. Create a folder
  only when it is needed. What two commands use is in `scripts/shared/`.
- Settings that a copy of the command in another repo would change sit in one `config.mjs`.
- Types shared by modules are `@typedef`s imported from the folder's `types.ts`.
- People and workflows run a command by its name in `package.json`, never by its file.

## Code

- Functions are plain, take what they use as arguments, and carry the full verb and noun. No
  module-level state except constants.
- Every function has `@param` and `@returns` types. A `@type` cast is for a value TypeScript cannot know
  (a parsed JSON file), once, where it enters.
- No `try/catch` except to translate or recover from one specific error.
- Run other programs with an argument list, never a command string.
- An error says what is wrong and what to do about it. Never print a token, and never write one to a file.
- Use what Node does itself before adding a dependency. Commands run on Windows, macOS and Linux.
- A command never deletes `dist/` to start clean; a release is built in a fresh checkout.

## What the build promises

- One ES module per source file, with types and source maps. Packages stay imports, so there is exactly
  one React and one React Aria: the app's.
- One stylesheet with everything Tailwind made already in it, and the fonts beside it.
- `exports` in `package.json` is the whole door: a new kind of address changes the contract.
- The gallery and the tests use the source, so a build bug shows only in the build. Prove a build change
  by packing the package and building a throwaway app outside the repo with it.

## A command that changes something outside the repo

A registry, a remote, a release: do every check, and every step that can fail without leaving anything
behind, before the first change that cannot be undone. Offer `--dry`, which runs those checks and prints
the plan, and exits non-zero when one fails. Such a command never pushes source branches, and never
force-pushes.

## Releasing

- The version, its changelog section, the tag, the GitHub release and the package carry the same number.
- The maintainer's PC makes the tag, the release and the gallery's branch. GitHub builds and publishes
  the package from the tag, in a fresh checkout.
- A published version is never replaced; a mistake is fixed by the next one.
- The gallery's branch holds only built files, and only the command writes to it.

## Workflows

- A workflow runs the commands a person runs. Logic lives in `scripts/`.
- Each job gets only the permissions it needs, and GitHub's own token rather than a new secret.
- Text from a pull request (a title, a branch name) is untrusted: never put it into a command line.
- Actions are pinned to a commit, and installs use the frozen lockfile.

## Patches

A patch is the last resort, for what a package cannot do and Grove needs. Keep it small, make it with
`pnpm patch`, and propose the change to the package itself. When the package is updated, check whether
the patch can go.

## Checklist before you finish

- [ ] `index.mjs` is the only place that catches, prints and sets the exit code.
- [ ] Other programs run with argument lists; no token is printed or written.
- [ ] A command that changes something outside the repo checks everything first and has `--dry`.
- [ ] A build change was proven with the packed package.
- [ ] `pnpm check` and the workflows still run the same checks.
- [ ] A new or changed command is in the README's table.
- [ ] `pnpm check` passes.
