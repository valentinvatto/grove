import { defineLoupe } from '@warstones/loupe';
import { Checkbox } from '.';

export default defineLoupe({
	title: 'Checkbox',
	description: 'A yes or no that takes effect with the form around it.',
	category: 'Choices',
	component: Checkbox,
	props: {
		children: { description: 'The label. Pressing it toggles the box too.' },
		'aria-label': { description: 'The name for screen readers when there is no visible label.' },
		description: { description: 'A short hint under the label.' },
		errorMessage: { description: 'Shown under it while it is invalid.' },
		isSelected: { description: 'Whether it is checked, when your app controls it.' },
		defaultSelected: { description: 'Whether it starts checked.' },
		onChange: { description: 'Called with whether it is checked now.' },
		isIndeterminate: { description: 'Shows a dash: some, but not all, of what it stands for is selected.' },
		isDisabled: { description: 'Cannot be used, and looks it.' },
		isInvalid: { description: 'Marks it as wrong and shows errorMessage.' },
		isRequired: { description: 'Has to be filled in before its form submits.' },
		name: { description: 'The name a form submits it under.' },
		value: { description: 'What a form submits, and what a CheckboxGroup reports.' },
	},
	order: ['default'],
});
