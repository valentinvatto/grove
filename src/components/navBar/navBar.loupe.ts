import { defineLoupe } from '@warstones/loupe';
import { NavBar } from '.';

export default defineLoupe({
	title: 'Nav bar',
	description: "The site's header. Its links move into a menu whenever they do not fit.",
	category: 'Navigation',
	component: NavBar,
	props: {
		brand: { description: 'The logo and site name, usually inside a link home.' },
		items: { description: 'The links. Each has an id, a label and an href, and can have an icon.' },
		currentId: { description: 'The id of the page you are on.' },
		actions: { description: 'Buttons at the end. On phones they move into the menu.' },
		'aria-label': { description: "The navigation's name for screen readers.", default: "'Main'" },
		menuLabel: { description: 'The name of the phone menu and its button.', default: "'Menu'" },
	},
	order: ['default'],
});
