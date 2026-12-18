import type { FieldBaseProps, WithName } from '../../lib/fieldTypes';

export type NumberFieldOwnProps = FieldBaseProps & {
	value?: number;
	defaultValue?: number;
	onChange?: (value: number) => void;
	minValue?: number;
	maxValue?: number;
	step?: number;
	/** How the number reads, as in `Intl.NumberFormat`. */
	formatOptions?: Intl.NumberFormatOptions;
};

export type NumberFieldProps = WithName<NumberFieldOwnProps>;
