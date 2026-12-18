import { defineLoupe } from '@warstones/loupe';
import { Select } from '.';

export default defineLoupe({
	title: 'Select',
	description: 'Picks one option from a list.',
	category: 'Fields',
	component: Select,
	props: {
		label: { description: 'The visible name, above the field.' },
		name: { description: 'The name a form submits it under.' },
		'aria-label': {
			description: 'The name for screen readers when there is no visible label. One of the two is required.',
		},
		size: { description: 'How big it is.', default: "'md'", options: ['md', 'lg'] },
		description: { description: 'A short hint under the label.' },
		errorMessage: { description: "Shown while the field is invalid. A function gets the browser's own reasons." },
		isInvalid: { description: 'Marks it as wrong and shows errorMessage.' },
		isDisabled: { description: 'Cannot be used, and looks it.' },
		isRequired: { description: 'Has to be filled in before its form submits.' },
		isOptional: { description: 'Adds "(optional)" to the label.' },
		autoFocus: { description: 'Takes the focus when it appears.' },
		items: { description: 'The options. Each has an id and a label, and can have a description and an icon.' },
		selectedKey: { description: "The chosen item's id, or null for none." },
		defaultSelectedKey: { description: 'The id it starts with.' },
		onSelectionChange: { description: 'Called with the id of the chosen item.' },
		placeholder: {
			description: 'Shown while nothing is chosen. Never the only label.',
			default: "'Select an option'",
		},
	},
	order: ['default'],
});
