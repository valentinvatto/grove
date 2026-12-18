export type ProgressBarProps = {
	label: string;
	/** Keeps the label for screen readers only. */
	hideLabel?: boolean;
	value?: number;
	minValue?: number;
	maxValue?: number;
	/** For work whose end is unknown. */
	isIndeterminate?: boolean;
	/** Shows the value beside the label. */
	showValue?: boolean;
	/** How thick the bar is: 4 or 8 px. */
	size?: 'sm' | 'md';
	/** How the value reads, as in `Intl.NumberFormat`. A percentage by default. */
	formatOptions?: Intl.NumberFormatOptions;
};
