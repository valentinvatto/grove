import { defineLoupe } from '@warstones/loupe';
import { Show } from '.';

export default defineLoupe({
	title: 'Show',
	description: 'Shows something only on some screen widths. It is right from the first paint, also from a server.',
	category: 'Layout',
	component: Show,
	props: {
		from: {
			description: 'Shown from this width up: 640, 1024, 1440 or 1920 px.',
			options: ['sm', 'md', 'lg', 'xl'],
		},
		below: { description: 'Shown only below this width.', options: ['sm', 'md', 'lg', 'xl'] },
		children: { description: 'What shows or hides.' },
	},
});
