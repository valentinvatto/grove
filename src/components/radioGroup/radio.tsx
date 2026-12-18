import { RadioButton, RadioField } from 'react-aria-components';
import type { RadioProps } from './types';
import { ChoiceDescription } from '../../lib/choiceParts';

/** One option of a `RadioGroup`. */
export function Radio({ value, children, description, isDisabled }: RadioProps) {
	return (
		<RadioField value={value} isDisabled={isDisabled} className="flex flex-col">
			<RadioButton className="gr-choice">
				<span className="gr-choice__mark gr-radio__circle" />
				{children}
			</RadioButton>
			<ChoiceDescription>{description}</ChoiceDescription>
		</RadioField>
	);
}
