import { defineLoupe } from '@warstones/loupe';
import { Footer } from '.';

export default defineLoupe({
	title: 'Footer',
	description: 'The bottom of every page.',
	category: 'Navigation',
	component: Footer,
	props: {
		brand: { description: 'The logo or the site name.' },
		links: { description: 'The links in the middle.', default: '[]' },
		legal: { description: 'The fine print: copyright, a "fan-made" notice.' },
		'aria-label': { description: "The navigation's name for screen readers." },
		children: { description: 'Extra content at the end, such as social links.' },
	},
	order: ['default'],
});
