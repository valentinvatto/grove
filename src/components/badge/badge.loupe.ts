import { defineLoupe } from '@warstones/loupe';
import { Badge } from '.';

export default defineLoupe({
	title: 'Badge',
	description: 'A small label for a status or a category.',
	category: 'Content',
	component: Badge,
	props: {
		tone: {
			description: 'What it is about, as a colour and an icon.',
			default: "'neutral'",
			options: ['primary', 'neutral', 'info', 'success', 'warning', 'danger'],
		},
		variant: { description: 'How it looks.', default: "'soft'", options: ['soft', 'solid', 'outline'] },
		icon: { description: 'A Lucide icon.' },
		dot: { description: 'A small pulsing dot before the text, for something live.', default: 'false' },
		children: { description: 'One or two words. A badge is never a colour alone.' },
	},
	order: ['variants'],
});
