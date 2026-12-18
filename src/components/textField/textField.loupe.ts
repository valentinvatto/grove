import { defineLoupe } from '@warstones/loupe';
import { TextField } from '.';

export default defineLoupe({
	title: 'Text field',
	description: 'One line of text, with its label, hint and error message.',
	category: 'Fields',
	component: TextField,
	props: {
		label: { description: 'The visible name, above the field.' },
		'aria-label': {
			description: 'The name for screen readers when there is no visible label. One of the two is required.',
		},
		description: { description: 'A short hint under the label.' },
		errorMessage: { description: "Shown while the field is invalid. A function gets the browser's own reasons." },
		isInvalid: { description: 'Marks it as wrong and shows errorMessage.' },
		isDisabled: { description: 'Cannot be used, and looks it.' },
		isReadOnly: { description: 'Can be read and copied, not changed.' },
		isRequired: { description: 'Has to be filled in before its form submits.' },
		isOptional: { description: 'Adds "(optional)" to the label.' },
		size: { description: 'How big it is.', default: "'md'", options: ['md', 'lg'] },
		name: { description: 'The name a form submits it under.' },
		autoFocus: { description: 'Takes the focus when it appears.' },
		value: { description: 'The value, when your app controls it.' },
		defaultValue: { description: 'The value it starts with.', default: "''" },
		onChange: { description: 'Called with the new value.' },
		type: {
			description: 'What people type. Phones then show the right keyboard, and browsers check it.',
			options: ['text', 'email', 'url', 'tel', 'search', 'password'],
		},
		showReveal: { description: 'Shows the eye that makes a password readable.', default: 'true' },
		placeholder: { description: 'An example, shown while it is empty. Never the only label.' },
		maxLength: { description: 'Counts the characters against this limit. It does not stop typing.' },
		showCount: { description: 'Shows the count.', default: 'true' },
		startIcon: { description: 'An icon before the text.' },
		startContent: { description: 'Anything before the text.' },
		endContent: { description: 'Anything after the text, such as a unit or a small button.' },
		prefix: { description: 'A fixed part in its own box at the start, such as USD.' },
		suffix: { description: 'The same at the end, such as .example.com.' },
		autoComplete: { description: 'What the browser may fill in, such as email.' },
		inputMode: {
			description: 'Which on-screen keyboard phones show.',
			options: ['text', 'numeric', 'email', 'url', 'tel'],
		},
	},
	order: ['default', 'states', 'password', 'prefixAndSuffix'],
});
