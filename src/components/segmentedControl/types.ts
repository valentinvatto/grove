import type { LucideIcon } from 'lucide-react';

export type SegmentedControlItem = { id: string; label: string; icon?: LucideIcon };

export type SegmentedControlProps = {
	'aria-label': string;
	/** Two to five short options. */
	items: SegmentedControlItem[];
	/** The chosen item's `id`. */
	value?: string;
	/** Without it, the first item starts chosen: there is always one. */
	defaultValue?: string;
	onChange?: (id: string) => void;
	/** Fills the width, with equal segments. */
	fullWidth?: boolean;
	size?: 'sm' | 'md';
	isDisabled?: boolean;
};
