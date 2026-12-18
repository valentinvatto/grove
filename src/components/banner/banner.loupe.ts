import { defineLoupe } from '@warstones/loupe';
import { Banner } from '.';

export default defineLoupe({
	title: 'Banner',
	description: 'A wide picture with a title, text and actions over it.',
	category: 'Content',
	component: Banner,
	props: {
		image: { description: 'The picture behind the text. Give srcSet too, so it stays sharp on 4K screens.' },
		narrowImage: { description: 'Another picture below 1024 px, where the text covers all of it.' },
		imageAlt: { description: 'Only when the picture says something the text does not.', default: "''" },
		title: { description: 'The big text over the picture.' },
		headingLevel: {
			description: "The title's heading level. 1 only when it is the page's own title.",
			default: '1',
			options: [1, 2, 3],
		},
		description: { description: 'A sentence or two under the title.' },
		actions: { description: 'One or two Buttons.' },
		size: {
			description: 'How tall it is at least: md 320 px, lg from 384 px on phones to 576 px.',
			default: "'lg'",
			options: ['md', 'lg'],
		},
		align: { description: 'Which side the text stands on.', default: "'start'", options: ['start', 'center'] },
		fullWidth: {
			description: 'From edge to edge, with the text in line with a Container. Place it outside one.',
			default: 'false',
		},
	},
	order: ['default'],
});
