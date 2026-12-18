import { defineLoupe } from '@warstones/loupe';
import { TextArea } from '.';

export default defineLoupe({
	title: 'Text area',
	description: 'Several lines of text. It grows with what is typed, then scrolls.',
	category: 'Fields',
	component: TextArea,
	props: {
		label: { description: 'The visible name, above the field.' },
		'aria-label': {
			description: 'The name for screen readers when there is no visible label. One of the two is required.',
		},
		description: { description: 'A short hint under the label.' },
		errorMessage: { description: "Shown while the field is invalid. A function gets the browser's own reasons." },
		isInvalid: { description: 'Marks it as wrong and shows `errorMessage`.' },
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
		placeholder: { description: 'An example, shown while it is empty. Never the only label.' },
		rows: { description: 'The rows it starts with.', default: '3' },
		maxRows: {
			description: 'It grows up to this many rows, then scrolls. The same as `rows` stops it growing.',
			default: '8',
		},
		maxLength: { description: 'Counts the characters against this limit. It does not stop typing.' },
		showCount: { description: 'Shows the count.', default: 'true' },
	},
	order: ['default'],
});
