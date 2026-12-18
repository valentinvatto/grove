import type { LucideIcon } from 'lucide-react';

export type SliderProps = {
	label: string;
	/** Keeps the label for screen readers only. */
	hideLabel?: boolean;
	value?: number;
	defaultValue?: number;
	/** Called while dragging. */
	onChange?: (value: number) => void;
	/** Called once, when the thumb is let go. */
	onChangeEnd?: (value: number) => void;
	minValue?: number;
	maxValue?: number;
	step?: number;
	/** How the value reads, as in `Intl.NumberFormat`. */
	formatOptions?: Intl.NumberFormatOptions;
	/** Shows the value beside the label. */
	showValue?: boolean;
	/** At the left of the track, such as a quiet speaker. */
	startIcon?: LucideIcon;
	/** At the right of the track, such as a loud speaker. */
	endIcon?: LucideIcon;
	isDisabled?: boolean;
};
