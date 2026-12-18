# Releasing Grove

Back to [Start here](../Start%20here.md)

For whoever looks after Grove. A release is two commands, and GitHub does the rest.

## Once, before the first release

1. **Make the repo** `valentinvatto/grove` on GitHub, empty: no README, no licence, or the first push is refused.
   The name before the slash matters. GitHub only accepts a package called `@valentinvatto/...` from the account
   or organization called `valentinvatto`.
2. **Push what's here:**

   ```sh
   git remote add origin https://github.com/valentinvatto/grove.git
   git push -u origin main
   ```

   GitHub now runs the checks. Watch them under **Actions**, and wait for the green tick.
3. **Install GitHub's command,** which `pnpm ship` uses to make the release, and log in:

   ```sh
   winget install GitHub.cli
   gh auth login
   ```

   Open a new terminal in between, or it won't find `gh`.

The version is already `0.1.0` and its notes are in `CHANGELOG.md`, so the first time you can skip the
next part and go straight to [Ship it](#ship-it).

## Give it a version

On a branch, with your change:

1. Write what changed under `## Unreleased` in `CHANGELOG.md`, for the people who build sites with Grove.
2. Run `pnpm bump 0.2.0` (with your version). It sets the number and dates the notes.
3. Open a pull request, and merge it when it's green.

Which number? A fix is a small step (`0.1.1`). Something new is a middle step (`0.2.0`). Something that asks
people to change their site is a big one (`2.0.0`), or a middle one while we're still below `1.0.0`.

## Ship it

From `main`, up to date:

```sh
pnpm ship --dry
```

It goes through a list and changes nothing: are you on `main`, is everything pushed, is the version new, did
GitHub's checks pass, may you release. Each line that fails says how to fix it. All ticks? Then:

```sh
pnpm ship
```

That makes the tag and the GitHub release. The tag starts the **Publish** workflow, which checks everything
once more, builds `dist/` from scratch and publishes the package. A few minutes later it's there.

## After the first one

- **Who may install it?** A new package starts private. Open it from the repo's page, under **Packages**, then
  **Package settings**: change its visibility there, or give people and repos access one by one.
- **Try it like a stranger would:** follow [01 Install it](../01%20Install%20it.md) in an empty Vite project.

## When it goes wrong

- **The Publish workflow failed.** Nothing was published. If GitHub just had a bad moment, press **Re-run**.
  If it's our mistake, fix it and release the next version; don't move the tag.
- **The wrong thing was published.** A published version can't be replaced. Release the next one with the
  fix, and say so in `CHANGELOG.md`.

## Where `dist/` is

It's what people actually install, and it's never in the repo. `pnpm build` makes it on your computer, to
look at; the workflow makes its own. Old files can stay behind in yours, because the build never deletes
anything. They can't reach anyone, and you can throw the folder away whenever you like.
