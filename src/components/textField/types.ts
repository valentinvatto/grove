import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { FieldBaseProps, WithName } from '../../lib/fieldTypes';

export type TextFieldOwnProps = FieldBaseProps & {
	value?: string;
	defaultValue?: string;
	onChange?: (value: string) => void;
	type?: 'text' | 'email' | 'url' | 'tel' | 'search';
	placeholder?: string;
	/** Counts the characters against this limit. It does not stop typing. */
	maxLength?: number;
	showCount?: boolean;
	startIcon?: LucideIcon;
	/** A small element at the end, such as a unit or a button. */
	endContent?: ReactNode;
	/** What the browser may fill in, such as `email`. */
	autoComplete?: string;
	/** Which on-screen keyboard phones show. */
	inputMode?: 'text' | 'numeric' | 'email' | 'url' | 'tel';
};

export type TextFieldProps = WithName<TextFieldOwnProps>;
