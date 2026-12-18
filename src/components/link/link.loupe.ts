import { defineLoupe } from '@warstones/loupe';
import { Link } from '.';

export default defineLoupe({
	title: 'Link',
	description: 'Text that navigates. It is always underlined.',
	category: 'Actions',
	component: Link,
	props: {
		href: { description: 'Where it goes.' },
		isExternal: {
			description: 'Opens a new tab, and says so with an icon and to screen readers.',
			default: 'false',
		},
		tone: {
			description: 'Green, or the colour of normal text.',
			default: "'primary'",
			options: ['primary', 'ink'],
		},
		isStandalone: {
			description: 'For a link on its own rather than inside a sentence: bold, with a full touch target.',
			default: 'false',
		},
		isDisabled: { description: 'Cannot be used, and looks it.' },
		onPress: { description: 'Called when it is pressed, by mouse, touch or keyboard.' },
		children: { description: 'The text. It should make sense on its own, unlike "click here".' },
	},
	order: ['inText'],
});
