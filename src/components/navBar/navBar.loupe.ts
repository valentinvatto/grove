import { defineLoupe } from '@warstones/loupe';
import { NavBar } from '.';

export default defineLoupe({
	title: 'Nav bar',
	description:
		'The bar at the top, and nothing else: what is inside is up to you. NavBarItems holds the links. Each NavBarItem takes a label, and optionally icon, endIcon, href or onPress, and isCurrent. Without an href it can open a Menu.',
	category: 'Navigation',
	component: NavBar,
	props: {
		children: { description: 'Anything. The bar adds no space at the sides: a Container does.' },
	},
	order: ['default', 'phoneMenu', 'userMenu', 'breadcrumbsAndSearch'],
});
