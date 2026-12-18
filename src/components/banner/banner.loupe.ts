import { defineLoupe } from '@warstones/loupe';
import { Banner } from '.';

export default defineLoupe({
	title: 'Banner',
	description: 'A wide picture with a title, text and actions over it.',
	category: 'Content',
	component: Banner,
	props: {
		image: { description: 'The picture behind the text. Give `srcSet` too, so it stays sharp on 4K screens.' },
		imageAlt: { description: 'Only when the picture says something the text does not.', default: "''" },
		title: { description: 'The title.' },
		headingLevel: {
			description: "The title's heading level. 1 only when it is the page's own title.",
			default: '1',
			options: [1, 2, 3],
		},
		description: { description: 'A short text under the title or label.' },
		actions: { description: 'One or two `Button`s.' },
		size: {
			description: 'How tall it is at least: `md` 320 px, `lg` from 384 px on phones to 576 px.',
			default: "'lg'",
			options: ['md', 'lg'],
		},
		align: { description: 'How the content lines up.', default: "'start'", options: ['start', 'center'] },
	},
	order: ['default'],
});
