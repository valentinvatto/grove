import { defineLoupe } from '@warstones/loupe';
import { Stack } from '.';

export default defineLoupe({
	title: 'Stack',
	description: 'Puts things under each other with one even gap.',
	category: 'Layout',
	component: Stack,
	props: {
		gap: { description: "A spacing name, or one per breakpoint: { base: 'md', md: 'lg' }.", default: "'md'" },
		align: {
			description: 'How the items line up from left to right.',
			default: "'stretch'",
			options: ['start', 'center', 'end', 'stretch'],
		},
		as: {
			description: 'The HTML element it renders.',
			default: "'div'",
			options: ['div', 'ul', 'ol', 'li', 'section', 'form', 'nav'],
		},
		children: { description: 'What goes inside.' },
	},
});
