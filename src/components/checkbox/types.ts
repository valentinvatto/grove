import type { ReactNode } from 'react';

export type CheckboxProps = {
	/** The label. Pressing it toggles the box too. */
	children?: ReactNode;
	/** The name for screen readers when there is no visible label. */
	'aria-label'?: string;
	/** A short hint under the label. */
	description?: string;
	/** Shown under it while it is invalid. */
	errorMessage?: string;
	isSelected?: boolean;
	defaultSelected?: boolean;
	onChange?: (isSelected: boolean) => void;
	/** Shows a dash: some, but not all, of what it stands for is selected. */
	isIndeterminate?: boolean;
	isDisabled?: boolean;
	isInvalid?: boolean;
	isRequired?: boolean;
	/** The name a form submits it under. */
	name?: string;
	/** What a form submits, and what a `CheckboxGroup` reports. */
	value?: string;
};
