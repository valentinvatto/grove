# Welcome to Grove 👋

Grove is a box of ready-made parts for websites: buttons, forms, menus, cards, whole page layouts. You
put them together, and the result looks like one design, reads well, and works on every screen. You
don't write any CSS for it.

Never used a UI framework before? Perfect. Each guide below takes a few minutes, and after the first
two you have a real page on your screen.

## The guides

Read them in order, or jump to what you need.

1. [01 Install it](01%20Install%20it.md): get Grove into your site
2. [02 Your first page](02%20Your%20first%20page.md): a header, a title, some cards and a footer
3. [03 Space and layout](03%20Space%20and%20layout.md): put things where you want them, on every screen
4. [04 Forms](04%20Forms.md): ask people for something, and help them get it right
5. [05 Dialogs, menus and messages](05%20Dialogs%2C%20menus%20and%20messages.md): everything that pops up
6. [06 Your own colours](06%20Your%20own%20colours.md): how the green works, and how to change it
7. [07 Routers and Next.js](07%20Routers%20and%20Next.js.md): page changes without a reload
8. [08 When something goes wrong](08%20When%20something%20goes%20wrong.md): the usual bumps, in plain words

Looking for one part? [All the components](All%20the%20components.md) lists every one of them, with
what it's for.

## Good to know

**Every component has its own address.** You import `Button` from `@valentinvatto/grove/button`, `NavBar` from
`@valentinvatto/grove/navBar`, and so on. Your site only loads what it uses.

**Let your editor help.** Hover over a component or a prop and you'll read what it does. If you forget
something important, like the name of an icon button, TypeScript tells you before your visitors do.

**Updating later?** Run `pnpm update @valentinvatto/grove`. What changed is in `CHANGELOG.md`, which also comes
with the package.

**Working on Grove itself?** Start with the README, and
[Releasing Grove](internals/Releasing%20Grove.md) when you want to publish a version.

Stuck? [08 When something goes wrong](08%20When%20something%20goes%20wrong.md) has the answers to the
most common bumps.
