import type { Palette } from '../palettes/types';

export function paletteToCssVars(palette: Palette): Record<string, string> {
	return Object.fromEntries(Object.entries(palette.colors).map(([role, value]) => [toVariable(role), value]));
}

// Internals
function toVariable(role: string): string {
	return `--gr-${role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}
