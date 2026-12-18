export type SpinnerSize = 16 | 20 | 24 | 32;

export type SpinnerProps = {
	size?: SpinnerSize;
	/** What screen readers announce. `null` when a parent already announces it, as Button does. */
	label?: string | null;
	/** `primary` draws a green arc; `current` uses the colour of the text around it. */
	tone?: 'primary' | 'current';
};
