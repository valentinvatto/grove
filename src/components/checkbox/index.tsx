import { Check, Minus } from 'lucide-react';
import { CheckboxButton, CheckboxField } from 'react-aria-components';
import { Icon } from '../icon';
import type { CheckboxProps } from './types';
import { FieldMessage } from '../../lib/fieldParts';
import { ChoiceDescription } from '../../lib/choiceParts';

export type { CheckboxProps } from './types';

/** A yes or no that takes effect with the form around it. For an immediate setting, use `Switch`. */
export function Checkbox({ children, 'aria-label': ariaLabel, description, errorMessage, ...field }: CheckboxProps) {
	return (
		<CheckboxField {...field} aria-label={ariaLabel} className="flex flex-col">
			<CheckboxButton className="gr-choice">
				{({ isIndeterminate }) => (
					<>
						<span className="gr-choice__mark gr-checkbox__box">
							<span className="gr-checkbox__check">
								<Icon icon={isIndeterminate ? Minus : Check} size={16} />
							</span>
						</span>
						{children}
					</>
				)}
			</CheckboxButton>
			<ChoiceDescription>{description}</ChoiceDescription>
			<FieldMessage errorMessage={errorMessage} />
		</CheckboxField>
	);
}
