# Theme contract

Status: Ready · Depends on: `tokens.css`, `palettes/theme.ts`, `palettes/grove.ts`

The theme is the layer between the design values and the components. Components read tokens only. They never contain a raw colour, size or duration.

## How it works

1. A **palette** (`src/palettes/<id>.ts`) supplies every colour role. The type `Palette` in `palettes/theme.ts` lists the roles. A missing role is a type error.
2. `ThemeProvider` sets the palette's colours as `--gr-*` CSS variables on its own root element (an inline style, so server rendering needs no script and nothing flashes).
3. `tokens.css` (built into `dist/theme.css`) maps those variables to Tailwind 4 utilities and defines every non-colour token.
4. Components use utilities such as `bg-surface`, `text-ink`, `border-edge-strong`, `h-control-md`, `rounded-card`. Anything not in `tokens.css` is not allowed.

There is one palette now (`grove`) and dark mode only: no `mode` prop and no light theme. The contract exists so a second palette (another GTA tool's colours) is one file and no component changes.

## Files to create

| Path | Content |
| --- | --- |
| `src/palettes/types.ts` | Copy of `palettes/theme.ts` (the `Palette` type and `paletteToCssVars`). |
| `src/palettes/grove.ts` | Copy of `palettes/grove.ts`. |
| `src/palettes/index.ts` | `export { grove } from './grove'; export type { Palette, PaletteColors } from './types';` |
| `src/theme/tokens.css` | Copy of `tokens.css`. |
| `src/theme/index.css` | `@import 'tailwindcss'; @import './tokens.css';` plus per-component styles, built to one `dist/theme.css`. |
| `src/fonts/` | The two font files and their licences (see `foundations/typography.md`). |
| `src/provider/` | `index.tsx` (ThemeProvider), `context.ts`, `types.ts`. |
| `src/lib/useMediaQuery.ts` | The hook below. |

## ThemeProvider

```tsx
type ThemeProviderProps = {
  /** Colours to use. Defaults to the Grove palette. */
  palette?: Palette;
  /** Extra class on the root element. */
  className?: string;
  children: React.ReactNode;
};

type ThemeContextValue = { palette: Palette };

function ThemeProvider(props: ThemeProviderProps): JSX.Element;
function useTheme(): ThemeContextValue; // throws a clear error outside a ThemeProvider
```

- Renders one `<div class="gr-root" style={paletteToCssVars(palette)}>` that fills the page: `min-height: 100dvh; background: var(--color-canvas); color: var(--color-ink-soft)`.
- It also renders the app's `RouterProvider` for React Aria **only if** the app passes `navigate` and `useHref` props (both optional): `navigate?: (to: string) => void; useHref?: (to: string) => string;`. This lets links and tabs work with any router. Without them, links are normal anchors.
- The `<html>` background and `color-scheme: dark` come from `tokens.css`, so overscroll and scrollbars are dark too.
- Portals (dialogs, menus, toasts) must render **inside** the `gr-root` element or receive the same variables. Use React Aria's `UNSTABLE_PortalProvider` (or the equivalent in the installed version) with the root as container, so portalled content keeps the palette.
- Exports from the package root: `ThemeProvider`, `useTheme`, `grove`, and the types `Palette`, `PaletteColors`.

```tsx
<ThemeProvider>
  <App />
</ThemeProvider>
```

## useMediaQuery

```ts
/** True while the query matches. Returns `false` on the server and on first render, then updates. */
function useMediaQuery(query: string): boolean;
```

Use `useSyncExternalStore` with `matchMedia`; subscribe and unsubscribe correctly. Exported from the package root along with the constant:

```ts
export const breakpoints = { sm: 640, md: 1024, lg: 1440, xl: 1920 } as const; // px, min-width
```

Prefer CSS (`sm:`, `md:` variants) for layout. Use the hook only when markup must change, for example a mobile menu versus a desktop bar.

## Adding a palette

1. Create `src/palettes/<id>.ts` exporting a `Palette`. Every role is required.
2. Run the palette test (below) to check contrast.
3. Export it from `src/palettes/index.ts`. Apps pass it to `<ThemeProvider palette={...}>`.

## Derived colours (the rule)

Soft tints are not palette roles; `tokens.css` derives them: `--gr-<status>-soft = color-mix(in srgb, <status> 14%, surface)`, for primary, danger, warning, success and info. Hover and pressed colours of the primary are explicit palette roles. Hover and pressed fills of other controls use `raised` and `edge`. See `foundations/states.md`.

## Tests for this layer

- Palette completeness: every key of `PaletteColors` exists and is a valid colour string.
- Contrast: for each palette, `ink`, `inkSoft`, `inkMuted`, `primaryText`, `danger`, `warning`, `success`, `info` against `canvas`, `surface` and `raised` are 4.5:1 or better; `onPrimary` on `primary`, `primaryHover` and `primaryPressed` and `onStatus` on each status colour are 4.5:1 or better; `edgeStrong` on `surface` is 3:1 or better. Failing palettes fail the test.
- ThemeProvider: sets every `--gr-*` variable on the root; defaults to `grove`; `useTheme` outside a provider throws; a custom palette replaces the values.
- `tokens.css` check: every `--gr-<role>` used in `@theme inline` exists in the palette type, or is a derived colour defined in `tokens.css`.

## Done when

- [ ] `<ThemeProvider>` with no props renders the Grove colours.
- [ ] Passing a different palette changes every colour with no component change.
- [ ] A dialog opened from inside the provider has the correct colours.
- [ ] No component file, stylesheet or demo contains a hex or `rgb()` value.
- [ ] `pnpm build` produces one `dist/theme.css`.

## Open

- Nothing. The package is published to GitHub Packages; `dist/` is never committed.
