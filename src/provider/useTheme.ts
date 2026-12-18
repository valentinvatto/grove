import { use } from 'react';
import { ThemeContext } from './context';
import type { ThemeContextValue } from './types';

/** Reads the palette in use. Throws outside a ThemeProvider, where there is none. */
export function useTheme(): ThemeContextValue {
	const value = use(ThemeContext);
	if (!value) throw new Error('useTheme must be used inside <ThemeProvider>.');

	return value;
}
