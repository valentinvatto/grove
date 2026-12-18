import { defineLoupe } from '@warstones/loupe';
import { Icon } from '.';

export default defineLoupe({
	title: 'Icon',
	description: 'One Lucide icon, in one of four sizes and the colour of the text around it.',
	category: 'Typography',
	component: Icon,
	props: {
		icon: { description: 'A Lucide icon, such as `Play`.' },
		size: {
			description: '16 beside text, 20 in buttons, 24 on its own, 32 in empty states.',
			default: '20',
			options: [16, 20, 24, 32],
		},
		label: { description: 'Text for screen readers. Leave it out for a decorative icon, which they skip.' },
	},
});
