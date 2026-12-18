import type { ValidationResult } from 'react-aria-components';

export type FieldSize = 'md' | 'lg';

/** What every field takes. */
export type FieldBaseProps = {
	/** The visible name, above the field. */
	label?: string;
	/** The name for screen readers when there is no visible label. One of the two is required. */
	'aria-label'?: string;
	/** A short hint under the label. */
	description?: string;
	/** Shown while the field is invalid. A function gets the browser's own reasons. */
	errorMessage?: string | ((validation: ValidationResult) => string);
	isInvalid?: boolean;
	isDisabled?: boolean;
	isReadOnly?: boolean;
	isRequired?: boolean;
	/** Adds "(optional)" to the label. */
	isOptional?: boolean;
	size?: FieldSize;
	/** The name a form submits it under. */
	name?: string;
	autoFocus?: boolean;
};

/** Makes a field without any name a type error. */
export type WithName<Props> = Props & ({ label: string } | { 'aria-label': string });
