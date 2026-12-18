---
name: guidebook-scripts
description: How to write and change the repo's own commands in scripts/ (building, the dev server, versions, releasing) and the GitHub workflows in .github/. MUST be loaded before you create, change, fix, debug, explain or review anything under scripts/ or .github/, the scripts and exports in package.json, or the way the package is built, versioned or published. Also load it before answering how dist/ is made, how a release works, or why a build, a pack or a publish fails.
---

# Scripts guidebook

The commands a maintainer or GitHub runs from the root, in plain JavaScript (`.mjs`) with JSDoc types
that `tsc` checks. They follow the root `AGENTS.md` for imports, headings and comments. Read a
sibling first and copy its shape. Nothing here is shipped to apps.

## Which section do I need?

| You are about to...                                | Read                                                        |
| -------------------------------------------------- | ----------------------------------------------------------- |
| add or change a command                            | Layout, Code, then Playbook: add a command                  |
| change how the library is built, or what is in it  | What the build promises, then Playbook: change the build    |
| change how versions or releases work               | A command that changes something outside the repo, Releasing |
| change a workflow                                  | Workflows                                                   |
| review any of the above                            | Everything, then the checklist                              |

## Layout

- One folder per command, `scripts/<command>/`. Its `index.mjs` is the command: it reads the
  arguments, moves to the repo root, runs the stages from top to bottom, and is the one place that
  catches an error, prints it and exits non-zero.
- `steps/` holds stages that run in a fixed order; `parts/` holds helpers with no order. Create
  either only when it is needed. What two commands use is in `scripts/shared/`.
- What a copy of the command in another repo would change sits in one `config.mjs`.
- Types shared by modules are `@typedef`s imported from the folder's `types.ts`; never declared
  twice.
- `package.json` gives each command its short name. People and workflows run that name, never the
  file.

## Code

- Functions are plain, take what they use as arguments, and carry the full verb and noun. No
  module-level state except constants.
- Every function has JSDoc `@param` and `@returns` types: they are what `tsc` checks. A `@type` cast
  is for a value TypeScript cannot know, such as a parsed JSON file, once, where it enters.
- No `try/catch` except to translate or recover from one specific error. An empty `catch` is a bug.
- Run other programs with a list of arguments, never a command string.
- Print what a person needs to act on, and nothing else. An error says what is wrong and what to do
  about it. Never print a token, and never write one to a file.
- Use what Node does itself before adding a dependency. It must work on Windows, macOS and Linux:
  build paths with `node:path`, and expect both kinds of slash.
- A command never deletes a folder to start clean. What has to be clean is made in a fresh checkout.

## What the build promises

- The library is one ES module per source file, with types and source maps, so an app loads only
  what it imports. Packages stay imports, so there is exactly one React and one React Aria: the
  app's.
- The theme is one stylesheet, with everything Tailwind made already in it, and the fonts beside it.
  An app needs no build step for it.
- `exports` in `package.json` is the whole door. A new component folder gets its address by pattern;
  a new *kind* of address is a change of the contract.
- The gallery and the tests use the source, never `dist/`. So a bug in the build shows only in the
  build: check the packed package, not just that the command ends well.
- `dist/` is made right before the package is packed, and is never in git.

## A command that changes something outside the repo

A registry, a remote, a release: do every check, and every step that can fail without leaving
anything behind, before the first change that cannot be undone. Offer `--dry`, which runs those
checks, prints the plan, and exits non-zero when one fails. Such a command never pushes commits, and
never runs without the maintainer having asked for exactly that.

## Releasing

- The version, its changelog section, the tag, the GitHub release and the published package always
  carry the same number. The commands make them agree; never set one by hand.
- The maintainer's PC only makes the tag and the release. GitHub builds, checks and publishes from
  that tag, in a fresh checkout, so a package never holds something from someone's machine.
- A published version is never replaced. A mistake is fixed by the next version.

## Workflows

- A workflow runs the same commands a person runs, by their short names. Logic lives in `scripts/`,
  where it can be run and checked at home.
- Give each job only the permissions it needs, and only where it needs them. Use the token GitHub
  gives the run; add no secret for what it can already do.
- Text from a pull request (a title, a branch name) is untrusted: never put it into a command line.
- Install with the frozen lockfile.

## Playbook: add a command

1. Check that a script in `package.json` or a tool we have does not already do it.
2. Copy the shape of a sibling: `scripts/<command>/index.mjs`, and parts only if there are any.
3. Give it a name in `package.json`, and a line in the README's table of commands.
4. Run it: the good case, a wrong argument, and from another folder.

## Playbook: change the build

1. Say which promise above the change touches, and whether an app will notice.
2. Change it, run `pnpm build`, and read a file or two of what came out.
3. Pack the package and install it in a throwaway app outside the repo. Import a component, the
   theme and the types, and build that app. This is the only real proof.
4. If an app can notice, it belongs in `CHANGELOG.md`.

## Checklist before you finish

- [ ] `index.mjs` is the only place that catches, prints and sets the exit code.
- [ ] Other programs run with argument lists; no token is printed or written.
- [ ] JSDoc types are complete, and `tsc` finds nothing.
- [ ] Nothing deletes a folder, and paths work on Windows too.
- [ ] A command that changes something outside the repo checks everything first and has `--dry`.
- [ ] `pnpm check` and the workflows still run the same checks.
- [ ] A change to the build was proven with the packed package.
- [ ] `pnpm check` passes.
