import { defineLoupe } from '@warstones/loupe';
import { Page } from '.';

export default defineLoupe({
	title: 'Page',
	description: 'The outer frame of a page: a skip link, the header, the content and the footer.',
	category: 'Layout',
	component: Page,
	props: {
		header: { description: 'Usually a `NavBar`.' },
		footer: { description: 'Usually a `Footer`.' },
		children: { description: "The page's content, as `Section`s." },
	},
	order: ['wholePage'],
});
