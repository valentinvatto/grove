import { grove } from './grove';
import type { Palette } from './types';

export { grove };
export type { Palette, PaletteColors } from './types';

/** The palette the theme puts on `:root`, so components look right before a provider mounts. */
export const DEFAULT_PALETTE: Palette = grove;

/** Every palette Grove ships. The contrast tests run on each of them. */
export const palettes: Palette[] = [grove];
