import { defineLoupe } from '@warstones/loupe';
import { List } from '.';

export default defineLoupe({
	title: 'List',
	description:
		'A column of similar things. Each ListRow takes a title, and optionally media, description, meta, actions, href or onPress, isSelected and isDisabled.',
	category: 'Content',
	component: List,
	props: {
		'aria-label': { description: 'What it lists, for screen readers.' },
		children: { description: '`ListRow` items.' },
	},
	order: ['default'],
});
