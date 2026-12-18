import { defineLoupe } from '@warstones/loupe';
import { RadioGroup } from '.';

export default defineLoupe({
	title: 'Radio group',
	description:
		'Picks one of a few options that should all stay visible. Each Radio takes a value, a label, and optionally description and isDisabled.',
	category: 'Choices',
	component: RadioGroup,
	props: {
		label: { description: 'The question, above the options.' },
		description: { description: 'A short hint under the label.' },
		value: { description: 'The value of the chosen option, when your app controls it.' },
		defaultValue: { description: 'The value it starts with.' },
		onChange: { description: 'Called with the value of the chosen option.' },
		orientation: {
			description: 'Under each other, or next to each other.',
			default: "'vertical'",
			options: ['vertical', 'horizontal'],
		},
		isDisabled: { description: 'Cannot be used, and looks it.' },
		isInvalid: { description: 'Marks it as wrong and shows errorMessage.' },
		errorMessage: { description: 'Shown while it is wrong: what is wrong, and how to fix it.' },
		name: { description: 'The name a form submits it under.' },
		children: { description: 'Radio items.' },
	},
	order: ['default'],
});
