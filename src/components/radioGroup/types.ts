import type { ReactNode } from 'react';

export type RadioGroupProps = {
	label: string;
	description?: string;
	/** The `value` of the chosen radio. */
	value?: string;
	defaultValue?: string;
	onChange?: (value: string) => void;
	orientation?: 'vertical' | 'horizontal';
	isDisabled?: boolean;
	isInvalid?: boolean;
	errorMessage?: string;
	/** The name a form submits it under. */
	name?: string;
	/** `Radio` items. */
	children: ReactNode;
};

export type RadioProps = {
	value: string;
	/** The label. */
	children: ReactNode;
	description?: string;
	isDisabled?: boolean;
};
