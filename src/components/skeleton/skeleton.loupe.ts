import { defineLoupe } from '@warstones/loupe';
import { Skeleton } from '.';

export default defineLoupe({
	title: 'Skeleton',
	description:
		'Holds the place of content that is loading. Screen readers skip it, so mark what is loading with aria-busy.',
	category: 'Feedback',
	component: Skeleton,
	props: {
		variant: {
			description: 'The shape of what is loading.',
			default: "'rect'",
			options: ['text', 'rect', 'circle'],
		},
		lines: { description: 'Lines of a text. The last one is shorter, as in a paragraph.', default: '3' },
		width: {
			description: "The share of its parent's width a rect takes.",
			default: "'full'",
			options: ['full', '1/2', '1/3', '2/3', '3/4'],
		},
		height: {
			description: 'The height of a rect: 16, 48, 96 or 192 px.',
			default: "'md'",
			options: ['sm', 'md', 'lg', 'xl'],
		},
		size: { description: 'The size of a circle, in px.', default: '48', options: [24, 32, 40, 48, 64, 96] },
	},
});
