import { defineLoupe } from '@warstones/loupe';
import { TagGroup } from '.';

export default defineLoupe({
	title: 'Tag group',
	description: 'Filter chips to choose from, or tags that can be removed.',
	category: 'Choices',
	component: TagGroup,
	props: {
		'aria-label': { description: 'Its name for screen readers.' },
		items: { description: 'The tags. Each has an id and a label, and can have an icon.' },
		selectionMode: {
			description: 'Whether none, one or several can be chosen.',
			default: "'none'",
			options: ['none', 'single', 'multiple'],
		},
		selectedKeys: { description: 'The id of every chosen tag.' },
		defaultSelectedKeys: { description: 'The ids it starts with.' },
		onSelectionChange: { description: 'Called with the id of every chosen tag.' },
		onRemove: { description: 'Adds a remove button to each tag. Your app takes the item out of items.' },
		onAdd: { description: 'Adds a dashed chip at the end for adding another.' },
		addLabel: { description: 'The text of the add chip.', default: "'Add'" },
		isDisabled: { description: 'Cannot be used, and looks it.', default: 'false' },
	},
	order: ['filters'],
});
