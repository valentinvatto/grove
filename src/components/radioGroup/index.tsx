import { RadioGroup as AriaRadioGroup } from 'react-aria-components';
import type { RadioGroupProps } from './types';
import { FIELD_STACK, FieldHeader, FieldMessage } from '../../lib/fieldParts';

export { Radio } from './radio';
export type { RadioGroupProps, RadioProps } from './types';

/** Picks one of a few options that should all stay visible. For many, use `Select`. */
export function RadioGroup({
	label,
	description,
	orientation = 'vertical',
	errorMessage,
	children,
	...group
}: RadioGroupProps) {
	return (
		<AriaRadioGroup {...group} orientation={orientation} className={FIELD_STACK}>
			<FieldHeader label={label} description={description} />
			<div className={orientation === 'vertical' ? 'flex flex-col gap-1' : 'flex flex-wrap gap-x-6 gap-y-1'}>
				{children}
			</div>
			<FieldMessage errorMessage={errorMessage} />
		</AriaRadioGroup>
	);
}
