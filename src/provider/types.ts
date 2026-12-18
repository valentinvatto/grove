import type { ReactNode } from 'react';
import type { Palette } from '../palettes/types';

export type ThemeProviderProps = {
	/** Colours to use. Defaults to the Grove palette. */
	palette?: Palette;
	/** Extra class on the root element. */
	className?: string;
	/** Your router's navigate function, so links change page without a reload. */
	navigate?: (to: string) => void;
	/** Your router's hook that turns a path into a full address. */
	useHref?: (to: string) => string;
	children: ReactNode;
};

export type ThemeContextValue = { palette: Palette };
