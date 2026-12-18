import { defineLoupe } from '@warstones/loupe';
import { Divider } from '.';

export default defineLoupe({
	title: 'Divider',
	description: 'A thin line between two things.',
	category: 'Layout',
	component: Divider,
	props: {
		orientation: {
			description: 'A vertical one is as tall as the row it stands in.',
			default: "'horizontal'",
			options: ['horizontal', 'vertical'],
		},
	},
});
