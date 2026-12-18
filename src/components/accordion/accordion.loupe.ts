import { defineLoupe } from '@warstones/loupe';
import { Accordion } from '.';

export default defineLoupe({
	title: 'Accordion',
	description: 'Sections that open one at a time, such as questions and answers.',
	category: 'Navigation',
	component: Accordion,
	props: {
		items: { description: 'The sections. Each has an id, a title and its content.' },
		allowsMultiple: { description: 'Lets several be open at once.', default: 'false' },
		defaultExpandedKeys: { description: 'The ids that start open.' },
		expandedKeys: { description: 'The id of every open item.' },
		onExpandedChange: { description: 'Called with the id of every open item.' },
		headingLevel: {
			description: "The titles' heading level, to fit the page around them.",
			default: '3',
			options: [2, 3, 4],
		},
	},
	order: ['default'],
});
