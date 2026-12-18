import { defineLoupe } from '@warstones/loupe';
import { Stat } from '.';

export default defineLoupe({
	title: 'Stat',
	description: 'One number to see at a glance. It has no box of its own: put it in a Surface for one.',
	category: 'Content',
	component: Stat,
	props: {
		label: { description: 'What the number counts.' },
		value: { description: 'The number, written the way people should read it.' },
		icon: { description: 'An icon beside the label.' },
		children: { description: 'Anything under the number, such as a Text, a Badge or a ProgressBar.' },
	},
});
