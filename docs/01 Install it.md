# 01 · Install it

Back to [Start here](Start%20here.md)

You'll do this once per site. It takes about five minutes, most of it on GitHub's website.

You'll need a React 19 site. Anything that runs React is fine: Vite, Next.js, Astro, React Router.

## 1. Get a token from GitHub

Grove is a package on GitHub, and GitHub wants to know who is asking before it hands out a package.
So you need a token: a password that can do only one thing. You make it **once per computer**.

1. On GitHub, open **Settings → Developer settings → Personal access tokens → Tokens (classic)**.
2. Choose **Generate new token (classic)**, and tick only **`read:packages`**.
3. Copy the token, and save it on your computer:

```sh
npm config set --location=user //npm.pkg.github.com/:_authToken YOUR_TOKEN
```

That puts it in the `.npmrc` in your home folder. Never put a token in your site's own folder, where it
could end up on GitHub.

## 2. Tell your site where Grove lives

Add this line to a file called `.npmrc` next to your `package.json` (create it if you don't have one).
It holds no secrets, so it's fine to commit:

```text
@valentinvatto:registry=https://npm.pkg.github.com
```

## 3. Install it

```sh
pnpm add @valentinvatto/grove lucide-react
```

`lucide-react` has the icons. You choose one by name and hand it to a component.

## 4. Wrap your site

At the very top of your site, load the stylesheet and put `ThemeProvider` around everything. In a Vite
project, that's `src/main.tsx`:

```tsx
import '@valentinvatto/grove/theme.css';
import { createRoot } from 'react-dom/client';
import { Text } from '@valentinvatto/grove/text';
import { ThemeProvider } from '@valentinvatto/grove';

const root = document.getElementById('root');

if (root) {
	createRoot(root).render(
		<ThemeProvider>
			<Text variant="h1">It works!</Text>
		</ThemeProvider>
	);
}
```

Start your site. A dark page with a big title? You're done. 🎉

## When your site is built somewhere else

Netlify, Vercel or GitHub Actions install Grove too, so they need a token as well. Give them one as a
secret in their settings, never in a file. On GitHub Actions the built-in token is enough, once Grove's
package settings allow your repo (**Package settings → Manage Actions access**).

Next: [02 Your first page](02%20Your%20first%20page.md)
