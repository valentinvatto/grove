import { defineLoupe } from '@warstones/loupe';
import { Card } from '.';

export default defineLoupe({
	title: 'Card',
	description: 'A block for one thing in a grid: a picture, a title, some text and its actions.',
	category: 'Content',
	component: Card,
	props: {
		variant: {
			description: 'plain has no box, for a grid of covers: the picture stands out and shows what is selected.',
			default: "'boxed'",
			options: ['boxed', 'plain'],
		},
		media: { description: 'Usually an Image. The card sets its shape.' },
		mediaAspect: { description: 'The shape of the picture.', default: "'1/1'", options: ['1/1', '4/3', '16/9'] },
		title: { description: 'What it is. It is also the name of the link or button.' },
		headingLevel: {
			description: "The title's heading level, to fit the page around it.",
			default: '3',
			options: [2, 3, 4],
		},
		description: { description: 'A short text under the title.' },
		meta: { description: 'A small line under the description: a genre, a year, a count.' },
		actions: {
			description:
				'Buttons at the bottom, or beside the title when plain. They work on their own, also when the card is a link.',
		},
		href: { description: 'Makes the whole card a link.' },
		onPress: { description: 'Makes the whole card a button, or runs with the link.' },
		isSelected: { description: 'Draws a green ring around it, and tells screen readers.', default: 'false' },
		isDisabled: { description: 'Cannot be used, and looks it.', default: 'false' },
	},
	order: ['default'],
});
