import { defineLoupe } from '@warstones/loupe';
import { Popover } from '.';

export default defineLoupe({
	title: 'Popover',
	description: 'A floating panel with any content, attached to what opened it.',
	category: 'Overlays',
	component: Popover,
	props: {
		trigger: { description: 'What opens it: a Button or an IconButton.' },
		'aria-label': { description: 'What it holds, for screen readers.' },
		placement: {
			description: 'The side it prefers. It moves to the other one when there is no room.',
			default: "'bottom'",
			options: ['top', 'bottom', 'start', 'end'],
		},
		isOpen: { description: 'Whether it is open.' },
		defaultOpen: { description: 'Whether it starts open.' },
		onOpenChange: { description: 'Called when it wants to open or close.' },
		padding: { description: 'The space inside: 16 or 24 px.', default: "'lg'", options: ['md', 'lg'] },
		children: { description: 'Any content, such as a few switches.' },
	},
	order: ['default'],
});
