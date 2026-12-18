# 08 · When something goes wrong

Back to [Start here](Start%20here.md) · Previous: [07 Routers and Next.js](07%20Routers%20and%20Next.js.md)

The bumps people hit most, and what to do.

## Installing

**`401 Unauthorized` or `403 Forbidden`**
GitHub doesn't know you, or your token may not read packages. Make a new one with `read:packages` and
save it again: [01 Install it](01%20Install%20it.md), step 1. If Grove is private, your GitHub account also
needs access to it.

**`404 Not Found`**
Nearly always the same thing in disguise, or the `@valentinvatto:registry` line is missing from the `.npmrc` next
to your `package.json`.

**It works on your computer, but not on Netlify or Vercel**
Their computers need a token too. Add it as a secret in their settings.

## How it looks

**Everything is plain: no colours, strange fonts**
The stylesheet isn't loaded. `import '@valentinvatto/grove/theme.css'` goes at the top of your site, once.

**The layout is right, but the colours are missing**
`ThemeProvider` isn't around it. It has to be at the very top, around everything.

**My own CSS changes Grove's components**
A rule for a bare element, like `button { ... }` or `a { ... }`, also finds Grove's. Give your own elements
a class, and style that.

**There's no space between two things**
Put them in a `Stack` or an `Inline` with a `gap`. Components never bring their own space:
[03 Space and layout](03%20Space%20and%20layout.md).

## How it behaves

**A toast never shows up**
`ToastRegion` is missing. It goes inside `ThemeProvider`, once.

**`onClick` doesn't exist**
It's `onPress` here, and it does more: mouse, touch, keyboard and screen readers all the same way.

**A link loads the whole page again**
Grove doesn't know your router yet: [07 Routers and Next.js](07%20Routers%20and%20Next.js.md).

**"Functions cannot be passed directly to Client Components"**
That's Next.js, about an icon or a handler in a server component. Start that file with `'use client'`.

**My dialog closes right away when I'm still saving**
Set `isLoading` as soon as `onConfirm` is called. Then `ConfirmDialog` waits, and you close it yourself.

**TypeScript says a `label` or `aria-label` is missing**
It's right! Someone with a screen reader would hear just "button". Give it a short name.

## Still stuck?

Look in the gallery: run `pnpm loupe` in Grove's own repo. Every component has working examples there, with
the code to copy. If it's broken there too, it's our bug, so please open an issue.

Back to [Start here](Start%20here.md)
