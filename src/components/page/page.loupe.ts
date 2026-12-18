import { defineLoupe } from '@warstones/loupe';
import { Page } from '.';

export default defineLoupe({
	title: 'Page',
	description:
		'The outer frame of a page. It fills the screen, adds the skip link and connects a SidebarButton to the Sidebar. Put the main content in a PageContent: the skip link goes there, and the footer stays at the bottom. Neither adds any space.',
	category: 'Layout',
	component: Page,
	props: {
		children: { description: 'Everything on the page, from top to bottom: a NavBar, a PageContent, a Footer.' },
	},
	order: ['simple', 'sidebar', 'sidebarBelowBar'],
});
