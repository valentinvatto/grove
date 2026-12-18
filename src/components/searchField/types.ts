import type { FieldBaseProps, WithName } from '../../lib/fieldTypes';

export type SearchFieldOwnProps = FieldBaseProps & {
	value?: string;
	defaultValue?: string;
	onChange?: (value: string) => void;
	/** Called on Enter. */
	onSubmit?: (value: string) => void;
	/** Called after the clear button or Escape empties it. */
	onClear?: () => void;
	placeholder?: string;
	/** Shows a spinner in place of the clear button. */
	isLoading?: boolean;
};

export type SearchFieldProps = WithName<SearchFieldOwnProps>;
