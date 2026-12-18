import { CheckboxGroup as AriaCheckboxGroup } from 'react-aria-components';
import type { CheckboxGroupProps } from './types';
import { FIELD_STACK, FieldHeader } from '../../lib/fieldParts';

export type { CheckboxGroupProps } from './types';

/** Several checkboxes under one label, reported as one list of values. */
export function CheckboxGroup({
	label,
	description,
	orientation = 'vertical',
	children,
	...group
}: CheckboxGroupProps) {
	return (
		<AriaCheckboxGroup {...group} className={FIELD_STACK}>
			<FieldHeader label={label} description={description} />
			<div className={orientation === 'vertical' ? 'flex flex-col gap-2' : 'flex flex-wrap gap-x-6 gap-y-2'}>
				{children}
			</div>
		</AriaCheckboxGroup>
	);
}
