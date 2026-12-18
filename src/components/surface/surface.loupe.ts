import { defineLoupe } from '@warstones/loupe';
import { Surface } from '.';

export default defineLoupe({
	title: 'Surface',
	description: 'A plain box with the right background, edge and corners.',
	category: 'Layout',
	component: Surface,
	props: {
		tone: {
			description: 'The background: that of a card, or one step lighter.',
			default: "'surface'",
			options: ['surface', 'raised'],
		},
		padding: {
			description: 'md is 16 px; lg is 24 px on phones and 32 px from 640 px wide.',
			default: "'lg'",
			options: ['none', 'md', 'lg'],
		},
		radius: { description: 'How round the corners are.', default: "'card'", options: ['card', 'dialog'] },
		bordered: { description: 'Draws the quiet edge around it.', default: 'true' },
		as: {
			description: 'The HTML element it renders.',
			default: "'div'",
			options: ['div', 'section', 'article', 'aside', 'li'],
		},
		children: { description: 'What goes inside.' },
	},
});
