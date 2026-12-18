import { defineLoupe } from '@warstones/loupe';
import { Container } from '.';

export default defineLoupe({
	title: 'Container',
	description: 'Centres content and keeps it from growing too wide, with the same gutter at every edge.',
	category: 'Layout',
	component: Container,
	props: {
		size: {
			description: 'The most it grows to: 1280 px, 1536 px, 68 characters, or with full all there is.',
			default: "'content'",
			options: ['content', 'wide', 'text', 'full'],
		},
		as: {
			description: 'The HTML element it renders.',
			default: "'div'",
			options: ['div', 'section', 'header', 'footer', 'nav', 'main', 'article'],
		},
		children: { description: 'What goes inside.' },
	},
});
