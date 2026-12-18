import { RouterProvider } from 'react-aria-components';
import { UNSAFE_PortalProvider } from 'react-aria/PortalProvider';
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react';

// Libs
import { ThemeContext } from './context';
import { DEFAULT_PALETTE } from '../palettes';
import { classNames } from '../lib/classNames';
import { paletteToCssVars } from '../lib/paletteVars';

// Types
import type { ThemeProviderProps } from './types';

// Constants
const CANVAS = '--gr-canvas';

export function ThemeProvider({
	palette = DEFAULT_PALETTE,
	className,
	navigate,
	useHref,
	children,
}: ThemeProviderProps) {
	// State
	const rootRef = useRef<HTMLDivElement>(null);

	// Derived values
	const value = useMemo(() => ({ palette }), [palette]);
	const getContainer = useCallback(() => rootRef.current, []);

	// Effects
	// The page behind the root shows when scrolling past the end, so it takes the same canvas
	useLayoutEffect(() => {
		const page = document.documentElement;
		page.style.setProperty(CANVAS, palette.colors.canvas);

		return () => {
			page.style.removeProperty(CANVAS);
		};
	}, [palette]);

	return (
		<ThemeContext value={value}>
			{/* Dialogs, menus and toasts open inside the root, where they inherit the palette */}
			<UNSAFE_PortalProvider getContainer={getContainer}>
				{/* An inline style, so a server-rendered page never flashes */}
				<div ref={rootRef} className={classNames('gr-root', className)} style={paletteToCssVars(palette)}>
					{navigate ? (
						<RouterProvider navigate={navigate} useHref={useHref}>
							{children}
						</RouterProvider>
					) : (
						children
					)}
				</div>
			</UNSAFE_PortalProvider>
		</ThemeContext>
	);
}
