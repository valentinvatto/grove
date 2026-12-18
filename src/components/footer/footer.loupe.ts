import { defineLoupe } from '@warstones/loupe';
import { Footer } from '.';

export default defineLoupe({
	title: 'Footer',
	description: 'The bar at the bottom of a page. What is inside is up to you.',
	category: 'Navigation',
	component: Footer,
	props: {
		children: { description: 'Anything. The footer adds no space at the sides: a Container does.' },
	},
	order: ['default'],
});
