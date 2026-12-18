import { Check } from 'lucide-react';
import { SwitchButton, SwitchField } from 'react-aria-components';
import type { SwitchProps } from './types';
import { ChoiceDescription } from '../../lib/choiceParts';

export type { SwitchProps } from './types';

export function Switch({ children, description, ...field }: SwitchProps) {
	return (
		<SwitchField {...field} className="flex flex-col">
			<SwitchButton className="gr-choice">
				<span className="gr-choice__mark gr-switch__track">
					<span className="gr-switch__thumb">
						<Check className="gr-switch__check" aria-hidden="true" />
					</span>
				</span>
				{children}
			</SwitchButton>
			<ChoiceDescription isWide>{description}</ChoiceDescription>
		</SwitchField>
	);
}
