# 07 · Routers and Next.js

Back to [Start here](Start%20here.md) · Previous: [06 Your own colours](06%20Your%20own%20colours.md)

Links in Grove are real links: they work without any of this. But a site with a router can change pages
without loading everything again. Hand Grove your router's `navigate`, once, and every link, button, card
and menu item uses it.

## React Router

```tsx
import type { ReactNode } from 'react';
import { useHref, useNavigate } from 'react-router';
import { ThemeProvider } from '@valentinvatto/grove';

export function Root({ children }: { children: ReactNode }) {
	const navigate = useNavigate();

	return (
		<ThemeProvider navigate={(to) => void navigate(to)} useHref={useHref}>
			{children}
		</ThemeProvider>
	);
}
```

`Root` has to be *inside* your router. `useHref` is only needed when your site lives in a folder, like
`example.com/tools/`.

## Next.js

A router only exists in the browser, so this goes in a file of its own that starts with `'use client'`.
Call it `app/providers.tsx`:

```tsx
'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ThemeProvider } from '@valentinvatto/grove';
import { ToastRegion } from '@valentinvatto/grove/toast';

export function Providers({ children }: { children: ReactNode }) {
	const router = useRouter();

	return (
		<ThemeProvider navigate={(to) => router.push(to)}>
			{children}
			<ToastRegion />
		</ThemeProvider>
	);
}
```

And in `app/layout.tsx`:

```tsx
import '@valentinvatto/grove/theme.css';
import type { ReactNode } from 'react';
import { Providers } from './providers';

export default function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
```

Your pages can stay server components. One thing to know: **a server component can't hand an icon to
Grove**. Next.js only lets plain values across, and an icon is code. If a page uses `startIcon={Play}`,
start that file with `'use client'`, or move that part to a small file that does. The same goes for
handlers like `onPress`.

## Good to know

- **The first paint is right.** The colours and the layout are in the HTML the server sends, so nothing
  flashes.
- **Links to other sites** go there as usual. With `isExternal`, a `Link` opens a new tab and says so.

Next: [08 When something goes wrong](08%20When%20something%20goes%20wrong.md)
