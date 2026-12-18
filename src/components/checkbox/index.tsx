import { CheckboxButton, CheckboxField } from 'react-aria-components';
import type { CheckboxProps } from './types';
import { FieldMessage } from '../../lib/fieldParts';
import { CheckboxMark, ChoiceDescription } from '../../lib/choiceParts';

export type { CheckboxProps } from './types';

export function Checkbox({ children, 'aria-label': ariaLabel, description, errorMessage, ...field }: CheckboxProps) {
	return (
		<CheckboxField {...field} aria-label={ariaLabel} className="flex flex-col">
			<CheckboxButton className="gr-choice">
				{({ isIndeterminate }) => (
					<>
						<CheckboxMark isIndeterminate={isIndeterminate} />
						{children}
					</>
				)}
			</CheckboxButton>
			<ChoiceDescription>{description}</ChoiceDescription>
			<FieldMessage errorMessage={errorMessage} />
		</CheckboxField>
	);
}
