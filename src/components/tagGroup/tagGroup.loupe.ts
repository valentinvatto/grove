import { defineLoupe } from '@warstones/loupe';
import { TagGroup } from '.';

export default defineLoupe({
	title: 'Tag group',
	description: 'Filter chips to choose from, or tags that can be removed.',
	category: 'Choices',
	component: TagGroup,
	props: {
		'aria-label': { description: 'Its name for screen readers.' },
		items: { description: 'What it shows.' },
		selectionMode: {
			description: 'How many can be chosen.',
			default: "'none'",
			options: ['none', 'single', 'multiple'],
		},
		selectedKeys: { description: 'The `id` of every chosen tag.' },
		defaultSelectedKeys: { description: 'The `id`s it starts with.' },
		onSelectionChange: { description: 'Called with the new choice.' },
		onRemove: { description: 'Adds a remove button to each tag. Your app takes the item out of `items`.' },
		onAdd: { description: 'Adds a dashed chip at the end for adding another.' },
		addLabel: { description: 'The text of the add chip.', default: "'Add'" },
		isDisabled: { description: 'Cannot be used, and looks it.', default: 'false' },
	},
	order: ['filters'],
});
