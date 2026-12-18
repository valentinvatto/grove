import { defineLoupe } from '@warstones/loupe';
import { Avatar } from '.';

export default defineLoupe({
	title: 'Avatar',
	description: 'A small picture of a person or a thing, with its initials when there is none.',
	category: 'Content',
	component: Avatar,
	props: {
		src: { description: 'The address of the picture.' },
		alt: { description: 'What the picture shows. Leave it out when the name is written beside it.', default: "''" },
		name: { description: 'Gives the initials shown without a picture.' },
		size: { description: 'In px.', default: '40', options: [32, 40, 48, 64, 96] },
		shape: {
			description: 'Round for people, square for things.',
			default: "'circle'",
			options: ['circle', 'square'],
		},
	},
	order: ['default'],
});
