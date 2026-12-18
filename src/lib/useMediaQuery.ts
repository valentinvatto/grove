import { useCallback, useSyncExternalStore } from 'react';

/** Minimum widths in px, the same as the theme's breakpoints. */
export const breakpoints = { sm: 640, md: 1024, lg: 1440, xl: 1920 } as const;
export const IS_WIDE = `(min-width: ${breakpoints.md / 16}rem)`; // In rem like the theme, so text size counts

/** True while the query matches; `false` on the server and while hydrating, then it updates. */
export function useMediaQuery(query: string): boolean {
	const subscribe = useCallback(
		(onChange: () => void) => {
			const list = window.matchMedia(query);
			list.addEventListener('change', onChange);

			return () => list.removeEventListener('change', onChange);
		},
		[query]
	);

	return useSyncExternalStore(
		subscribe,
		() => window.matchMedia(query).matches,
		() => false
	);
}
