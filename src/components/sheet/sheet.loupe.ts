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
			description:
				'start is the left side and suits a menu, end is the right and suits filters and details, bottom suits phones.',
			default: "'bottom'",
			options: ['bottom', 'start', 'end'],
		},
		size: {
			description:
				'The most it grows to: 448, 576 or 768 px. Without it, 384 px at a side and the whole width at the bottom.',
			options: ['sm', 'md', 'lg'],
		},
		isDismissable: { description: 'Closes on Escape and on a press outside.', default: 'true' },
		children: { description: 'What goes inside.' },
	},
	order: ['fromLeft', 'fromRight', 'fromBottom', 'sizes'],
});
