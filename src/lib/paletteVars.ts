import type { Palette } from '../palettes/types';

/** Maps every colour role of a palette to its CSS custom property, ready for an inline style. */
export function paletteToCssVars(palette: Palette): Record<string, string> {
	return Object.fromEntries(Object.entries(palette.colors).map(([role, value]) => [toVariable(role), value]));
}

// Internals
/** Turns `edgeStrong` into `--gr-edge-strong`. */
function toVariable(role: string): string {
	return `--gr-${role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}
