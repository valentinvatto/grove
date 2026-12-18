import { defineLoupe } from '@warstones/loupe';
import { Tooltip } from '.';

export default defineLoupe({
	title: 'Tooltip',
	description: 'A short hint for an icon or for cut-off text. Touch screens never show it.',
	category: 'Overlays',
	component: Tooltip,
	props: {
		content: { description: 'A short hint, best on one line. Never a link or a button.' },
		placement: {
			description: 'The side it prefers. It moves to the other one when there is no room.',
			default: "'top'",
			options: ['top', 'bottom', 'start', 'end'],
		},
		delay: {
			description: 'How long the mouse rests on it first, in ms. The keyboard never waits.',
			default: '500',
		},
		children: { description: 'What it explains: one control that takes the focus, with a name of its own.' },
	},
	order: ['default'],
});
