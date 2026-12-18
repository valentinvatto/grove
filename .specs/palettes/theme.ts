// The palette contract. Every colour the library uses is one of these roles.
// A palette file that misses a role fails to type-check. Colour values are written ONLY in
// src/palettes/<name>.ts, never in a component, a stylesheet or tokens.css.

export type PaletteColors = {
  // Surfaces
  canvas: string; // the page
  surface: string; // cards, panels
  raised: string; // menus, dialogs, hover fills
  edge: string; // quiet dividers and card borders
  edgeStrong: string; // borders of inputs and outlined buttons (3:1 or better on surface)

  // Text
  ink: string; // titles, text on dark
  inkSoft: string; // body text
  inkMuted: string; // captions, hints
  inkDisabled: string; // disabled controls only

  // Brand
  primary: string;
  primaryHover: string;
  primaryPressed: string;
  onPrimary: string; // text and icons placed on `primary`
  primaryText: string; // the brand colour drawn thin on dark: text, icons, lines (4.5:1 or better)

  // Status (also used as the fill of status badges, toasts and alerts)
  danger: string;
  warning: string;
  success: string;
  info: string;
  onStatus: string; // text and icons placed on a filled status colour

  // Effects
  focusRing: string;
  scrim: string; // the dim layer behind dialogs and sheets (with alpha)
  shadow: string; // shadow colour of floating layers (with alpha)
};

export type Palette = {
  id: string; // 'grove'
  name: string; // 'Grove'
  colors: PaletteColors;
};

/** Turns `edgeStrong` into `--gr-edge-strong`. */
function toVar(key: string): string {
  return `--gr-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
}

/** Maps every colour role of a palette to its CSS custom property, ready for an inline style. */
export function paletteToCssVars(palette: Palette): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(palette.colors)) vars[toVar(key)] = value;
  return vars;
}
