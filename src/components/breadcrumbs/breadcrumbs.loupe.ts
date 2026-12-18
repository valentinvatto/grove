import { defineLoupe } from '@warstones/loupe';
import { Breadcrumbs } from '.';

export default defineLoupe({
	title: 'Breadcrumbs',
	description: 'Shows where a page sits in the site, with a way back.',
	category: 'Navigation',
	component: Breadcrumbs,
	props: {
		items: { description: 'From the top of the site down. The last one is the current page.' },
		'aria-label': { description: 'Its name for screen readers.' },
	},
	order: ['default'],
});
