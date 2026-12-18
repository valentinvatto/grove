import type { ReactNode } from 'react';

export type CheckboxGroupProps = {
	label: string;
	description?: string;
	/** The `value` of every checkbox that is on. */
	value?: string[];
	defaultValue?: string[];
	onChange?: (value: string[]) => void;
	orientation?: 'vertical' | 'horizontal';
	/** `Checkbox` items, each with a `value`. */
	children: ReactNode;
};
