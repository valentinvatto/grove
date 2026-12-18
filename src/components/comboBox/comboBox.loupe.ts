import { defineLoupe } from '@warstones/loupe';
import { ComboBox } from '.';

export default defineLoupe({
	title: 'Combo box',
	description: 'Picks one of many by typing. For a short list, a Select is simpler.',
	category: 'Fields',
	component: ComboBox,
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
		items: {
			description:
				'What can be found. Each has an id and a label, and can have a description, an icon and isDisabled.',
		},
		selectedKey: { description: 'The id of the chosen item, or null for none.' },
		defaultSelectedKey: { description: 'The id of the item it starts with.' },
		onSelectionChange: { description: 'Called with the id of the chosen item, or null.' },
		onSearch: {
			description:
				'Your app does the search, such as on a server: called with the text, and items is shown as it is.',
		},
		isLoading: { description: 'Says that a search is running.', default: 'false' },
		placeholder: { description: 'An example, shown while it is empty. Never the only label.' },
		emptyText: { description: 'Shown when nothing matches.', default: "'No matches'" },
	},
	order: ['default', 'serverSearch', 'states'],
});
