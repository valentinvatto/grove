import { defineLoupe } from '@warstones/loupe';
import { NumberField } from '.';

export default defineLoupe({
	title: 'Number field',
	description: 'A number, with buttons to lower and raise it.',
	category: 'Fields',
	component: NumberField,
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
		defaultValue: { description: 'The value it starts with.' },
		onChange: { description: 'Called with the new value.' },
		minValue: { description: 'The lowest value.' },
		maxValue: { description: 'The highest value.' },
		step: { description: 'How much one press changes it.' },
		formatOptions: { description: 'How the number reads, as in `Intl.NumberFormat`.' },
	},
	order: ['default'],
});
