import { defineLoupe } from '@warstones/loupe';
import { Spinner } from '.';

export default defineLoupe({
	title: 'Spinner',
	description: 'Shows that something is busy, when how long is unknown.',
	category: 'Feedback',
	component: Spinner,
	props: {
		size: { description: 'How big it is.', default: '24', options: [16, 20, 24, 32] },
		label: {
			description: 'What screen readers announce. `null` when a parent already announces it, as Button does.',
			default: "'Loading'",
		},
		tone: {
			description: '`primary` draws a green arc; `current` uses the colour of the text around it.',
			default: "'primary'",
			options: ['primary', 'current'],
		},
	},
});
