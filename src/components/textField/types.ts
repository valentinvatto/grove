import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { FieldBaseProps, WithName } from '../../lib/fieldTypes';

export type TextFieldOwnProps = FieldBaseProps & {
	value?: string;
	defaultValue?: string;
	onChange?: (value: string) => void;
	type?: 'text' | 'email' | 'url' | 'tel' | 'search' | 'password';
	/** Shows the eye that makes a password readable. */
	showReveal?: boolean;
	placeholder?: string;
	/** Counts the characters against this limit. It does not stop typing. */
	maxLength?: number;
	showCount?: boolean;
	startIcon?: LucideIcon;
	/** Anything before the text. */
	startContent?: ReactNode;
	/** Anything after the text, such as a unit or a small button. */
	endContent?: ReactNode;
	/** A fixed part in its own box at the start, such as `USD`. */
	prefix?: ReactNode;
	/** The same at the end, such as `.example.com`. */
	suffix?: ReactNode;
	/** What the browser may fill in, such as `email`. */
	autoComplete?: string;
	/** Which on-screen keyboard phones show. */
	inputMode?: 'text' | 'numeric' | 'email' | 'url' | 'tel';
};

export type TextFieldProps = WithName<TextFieldOwnProps>;
