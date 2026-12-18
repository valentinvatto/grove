export type PaletteColors = {
	// Surfaces
	/** The page, and the fill of inputs. */
	canvas: string;
	/** Cards and panels. */
	surface: string;
	/** Menus, dialogs, hover fills. */
	raised: string;
	/** Quiet dividers and card borders. */
	edge: string;
	/** Borders of inputs and outlined buttons; 3:1 or better on `surface`. */
	edgeStrong: string;

	// Text
	/** Titles and labels. */
	ink: string;
	/** Body text. */
	inkSoft: string;
	/** Captions, hints, placeholders. */
	inkMuted: string;
	/** Disabled controls only. */
	inkDisabled: string;

	// Brand
	/** Fills only: it is too dark to read as text on a dark surface. */
	primary: string;
	primaryHover: string;
	primaryPressed: string;
	/** Text and icons on `primary`. */
	onPrimary: string;
	/** The brand colour drawn thin on dark: text, icons and lines; 4.5:1 or better. */
	primaryText: string;

	// Status
	danger: string;
	warning: string;
	success: string;
	info: string;
	/** Text and icons on a filled status colour. */
	onStatus: string;

	// Effects
	focusRing: string;
	/** The dim layer behind dialogs and sheets, with alpha. */
	scrim: string;
	/** The shadow of floating layers, with alpha. */
	shadow: string;
};

export type Palette = {
	id: string;
	name: string;
	colors: PaletteColors;
};
