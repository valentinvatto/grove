import { defineLoupe } from '@warstones/loupe';
import { Sidebar } from '.';

export default defineLoupe({
	title: 'Sidebar',
	description:
		'Navigation down the side. Inside a Page it becomes a drawer below 1024 px, opened by a SidebarButton placed anywhere. Build it from SidebarHeader, SidebarSection (title, action), SidebarItem (label, icon or media, description, meta, href or onPress, isCurrent), SidebarSubItem and SidebarFooter.',
	category: 'Navigation',
	component: Sidebar,
	props: {
		'aria-label': {
			description: "The navigation's name for screen readers. A page with a NavBar too needs two different ones.",
		},
		children: { description: 'Anything: usually a SidebarHeader, SidebarSections and a SidebarFooter.' },
	},
	order: ['default', 'items', 'userMenu'],
});
