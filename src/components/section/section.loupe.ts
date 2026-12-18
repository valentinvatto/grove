import { defineLoupe } from '@warstones/loupe';
import { Section } from '.';

export default defineLoupe({
	title: 'Section',
	description: 'The space above and below one part of a page.',
	category: 'Layout',
	component: Section,
	props: {
		spacing: {
			description: 'The space above and below: 48, 64 or 96 px, and more from 1024 px wide.',
			default: "'lg'",
			options: ['md', 'lg', 'xl'],
		},
		as: { description: 'The HTML element it renders.', default: "'section'", options: ['section', 'div', 'aside'] },
		id: { description: 'An address to link to, such as `#servers`.' },
		'aria-labelledby': { description: "The `id` of the section's title." },
		children: { description: 'What goes inside.' },
	},
});
