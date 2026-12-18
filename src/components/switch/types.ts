import type { ReactNode } from 'react';

export type SwitchProps = {
	/** The label: what is on when it is on. */
	children: ReactNode;
	description?: string;
	isSelected?: boolean;
	defaultSelected?: boolean;
	onChange?: (isSelected: boolean) => void;
	isDisabled?: boolean;
	/** The name a form submits it under. */
	name?: string;
};
