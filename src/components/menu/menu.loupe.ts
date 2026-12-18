import { defineLoupe } from '@warstones/loupe';
import { Menu } from '.';

export default defineLoupe({
	title: 'Menu',
	description: 'A list of actions behind a button.',
	category: 'Overlays',
	component: Menu,
	props: {
		trigger: { description: "What opens it: a Button or an IconButton. Its name is the menu's too." },
		items: { description: 'Actions, separators, and sections with a title.' },
		onAction: { description: "Called with the pressed item's id." },
		placement: {
			description: 'Where it opens.',
			default: "'bottom start'",
			options: ['bottom start', 'bottom end', 'top start', 'top end'],
		},
		selectionMode: {
			description: 'single marks one item with a check.',
			default: "'none'",
			options: ['none', 'single'],
		},
		selectedKey: { description: 'The chosen id, when your app controls it.' },
		onSelectionChange: { description: 'Called with the chosen id.' },
		'aria-label': { description: "Only when the trigger's name does not fit the menu." },
	},
	order: ['default'],
});
