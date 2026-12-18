import { defineLoupe } from '@warstones/loupe';
import { DescriptionList } from '.';

export default defineLoupe({
	title: 'Description list',
	description:
		'The facts about one thing, such as a player. Each DescriptionItem takes a label, and anything as its value.',
	category: 'Content',
	component: DescriptionList,
	props: {
		children: { description: 'DescriptionItems.' },
	},
});
