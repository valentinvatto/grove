import { defineLoupe } from '@warstones/loupe';
import { Inline } from '.';

export default defineLoupe({
	title: 'Inline',
	description: 'Puts things next to each other with one even gap, and wraps.',
	category: 'Layout',
	component: Inline,
	props: {
		gap: { description: "A spacing name, or one per breakpoint: { base: 'sm', md: 'lg' }.", default: "'md'" },
		align: {
			description: 'How the items line up from top to bottom.',
			default: "'center'",
			options: ['start', 'center', 'end', 'baseline', 'stretch'],
		},
		justify: {
			description: 'How the items spread over the width.',
			default: "'start'",
			options: ['start', 'center', 'end', 'between'],
		},
		wrap: { description: 'Moves what does not fit to the next line.', default: 'true' },
		as: {
			description: 'The HTML element it renders.',
			default: "'div'",
			options: ['div', 'ul', 'ol', 'nav', 'span'],
		},
		children: { description: 'What goes inside.' },
	},
});
