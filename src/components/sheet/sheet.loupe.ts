import { defineLoupe } from '@warstones/loupe';
import { Sheet } from '.';

export default defineLoupe({
	title: 'Sheet',
	description: 'A panel that slides in from the bottom or the side.',
	category: 'Overlays',
	component: Sheet,
	props: {
		isOpen: { description: 'Whether it is open.' },
		onOpenChange: { description: 'Called when it wants to open or close.' },
		title: { description: 'Its title, and its name for screen readers.' },
		hideTitle: { description: 'Keeps the title for screen readers only.', default: 'false' },
		footer: { description: 'Stays in view below the scrolling content.' },
		placement: {
			description: '`bottom` suits phones; `end` suits menus and filters.',
			default: "'bottom'",
			options: ['bottom', 'end'],
		},
		isDismissable: { description: 'Closes on Escape and on a press outside.', default: 'true' },
		children: { description: 'What goes inside.' },
	},
	order: ['bottom', 'end'],
});
