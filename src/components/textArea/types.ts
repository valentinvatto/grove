import type { FieldBaseProps, WithName } from '../../lib/fieldTypes';

export type TextAreaOwnProps = FieldBaseProps & {
	value?: string;
	defaultValue?: string;
	onChange?: (value: string) => void;
	placeholder?: string;
	/** The rows it starts with. */
	rows?: number;
	/** It grows up to this many rows, then scrolls. The same as `rows` stops it growing. */
	maxRows?: number;
	/** Counts the characters against this limit. It does not stop typing. */
	maxLength?: number;
	showCount?: boolean;
};

export type TextAreaProps = WithName<TextAreaOwnProps>;
