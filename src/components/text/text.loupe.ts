import { defineLoupe } from '@warstones/loupe';
import { Text } from '.';

export default defineLoupe({
	title: 'Text',
	description: 'All text: titles, body, labels and captions, in their right size.',
	category: 'Typography',
	component: Text,
	props: {
		variant: {
			description: 'The look. The element follows it unless `as` says otherwise.',
			default: "'body'",
			options: ['display', 'h1', 'h2', 'h3', 'title', 'body-lg', 'body', 'body-sm', 'label', 'caption'],
		},
		tone: {
			description:
				'Defaults to what suits the variant: `ink` for titles and labels, `soft` for body, `muted` for captions.',
			options: ['ink', 'soft', 'muted'],
		},
		as: {
			description: 'The element, so headings keep their order whatever they look like.',
			options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'div', 'strong', 'em', 'label'],
		},
		align: { description: 'How the content lines up.', options: ['start', 'center', 'end'] },
		truncate: { description: 'One line with an ellipsis, or the most lines to show.' },
		id: { description: 'For `aria-labelledby` and links to this title.' },
		children: { description: 'What goes inside.' },
	},
	order: ['variants'],
});
