# 06 · Your own colours

Back to [Start here](Start%20here.md) · Previous: [05 Dialogs, menus and messages](05%20Dialogs%2C%20menus%20and%20messages.md)

Skip this one if you like the green. You can always come back.

## How the green works

Grove Street's green is `#008000`. White on it reads perfectly, so it's the colour of a **filled** button.
But the other way around, as thin text or a line on a dark page, it nearly disappears. So there are two:

| Role | Colour | Used for |
| --- | --- | --- |
| `primary` | `#008000` | things filled with green, with white on them |
| `primaryText` | `#4CC24C` | green text, icons, lines and thin bars |

Components pick the right one by themselves. You only think about it when you make a palette.

## Make a palette

A palette is an object with every colour in it. Start from `grove`, and change what you like:

```tsx
import type { ReactNode } from 'react';
import type { Palette } from '@valentinvatto/grove';
import { grove, ThemeProvider } from '@valentinvatto/grove';

const ballas: Palette = {
	id: 'ballas',
	name: 'Ballas',
	colors: {
		...grove.colors,
		primary: '#7B2FBE',
		primaryHover: '#8539C8',
		primaryPressed: '#6A24A8',
		primaryText: '#C58BF2',
	},
};

export function Root({ children }: { children: ReactNode }) {
	return <ThemeProvider palette={ballas}>{children}</ThemeProvider>;
}
```

Everything follows: buttons, sliders, menus, dialogs, all of it.

## The colours

| Colours | What they are |
| --- | --- |
| `canvas`, `surface`, `raised` | the page, a card on it, a menu above that |
| `edge`, `edgeStrong` | a quiet line, and the border of a field |
| `ink`, `inkSoft`, `inkMuted`, `inkDisabled` | titles, body text, hints, things that are off |
| `primary`, `primaryHover`, `primaryPressed` | your colour as a fill |
| `onPrimary` | text on that fill |
| `primaryText` | your colour as text or a line |
| `danger`, `warning`, `success`, `info` | what went wrong, or right |
| `onStatus` | text on a status colour |
| `focusRing`, `scrim`, `shadow` | the ring around what you're on, the dim behind a dialog, shadows |

## Keep it readable

Check your colours with a [contrast checker](https://webaim.org/resources/contrastchecker/). You want
**4.5 or more** for:

- `onPrimary` on `primary`, `primaryHover` and `primaryPressed`
- every text colour on `canvas`, `surface` **and** `raised`
- `primaryText` on those same three

And **3 or more** for `edgeStrong` on `surface`.

Grove is dark only. A light palette would turn its shadows and its layers upside down, so it isn't
supported.

Next: [07 Routers and Next.js](07%20Routers%20and%20Next.js.md)
