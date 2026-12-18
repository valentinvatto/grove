import { defineLoupe } from '@warstones/loupe';
import { RadioGroup } from '.';

export default defineLoupe({
	title: 'Radio group',
	description:
		'Picks one of a few options that should all stay visible. Each Radio takes a value, a label, and optionally description and isDisabled.',
	category: 'Choices',
	component: RadioGroup,
	props: {
		label: { description: 'The visible name.' },
		description: { description: 'A short text under the title or label.' },
		value: { description: 'The `value` of the chosen radio.' },
		defaultValue: { description: 'The value it starts with.' },
		onChange: { description: 'Called with the new value.' },
		orientation: {
			description: 'Which way the items run.',
			default: "'vertical'",
			options: ['vertical', 'horizontal'],
		},
		isDisabled: { description: 'Cannot be used, and looks it.' },
		isInvalid: { description: 'Marks it as wrong and shows `errorMessage`.' },
		errorMessage: { description: 'What is wrong.' },
		name: { description: 'The name a form submits it under.' },
		children: { description: '`Radio` items.' },
	},
	order: ['default'],
});
