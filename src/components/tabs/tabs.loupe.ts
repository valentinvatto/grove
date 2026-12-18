import { defineLoupe } from '@warstones/loupe';
import { Tabs } from '.';

export default defineLoupe({
	title: 'Tabs',
	description: 'Switches between views of the same content, or filters a list.',
	category: 'Navigation',
	component: Tabs,
	props: {
		items: { description: 'The tabs. Each has an id, a label and its content, and can have an icon.' },
		'aria-label': { description: 'Its name for screen readers.' },
		selectedKey: { description: "The chosen tab's id." },
		defaultSelectedKey: { description: 'The id it starts with.' },
		onSelectionChange: { description: 'Called with the id of the chosen tab.' },
		variant: {
			description: 'underline for the sections of a page, pill for filters.',
			default: "'underline'",
			options: ['underline', 'pill'],
		},
	},
	order: ['underline', 'pill'],
});
