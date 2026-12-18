import { defineLoupe } from '@warstones/loupe';
import { EmptyState } from '.';

export default defineLoupe({
	title: 'Empty state',
	description: 'Says why there is nothing here, and what to do about it.',
	category: 'Feedback',
	component: EmptyState,
	props: {
		icon: { description: 'A Lucide icon.' },
		title: { description: 'The title.' },
		description: { description: 'A short text under the title or label.' },
		action: { description: 'The way out: a `Button` or a `Link`.' },
		tone: { description: '`danger` when something failed.', default: "'neutral'", options: ['neutral', 'danger'] },
		headingLevel: {
			description: "The title's heading level, to fit the page around it.",
			default: '2',
			options: [2, 3, 4],
		},
	},
	order: ['default'],
});
