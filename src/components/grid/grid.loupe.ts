import { defineLoupe } from '@warstones/loupe';
import { Grid } from '.';

export default defineLoupe({
	title: 'Grid',
	description:
		'Columns that follow the width of the screen. A GridItem takes several of them with span, one number or one per breakpoint.',
	category: 'Layout',
	component: Grid,
	props: {
		columns: {
			description: 'A fixed number of columns, or one per breakpoint. Ignored when minItemWidth is set.',
		},
		minItemWidth: {
			description: 'Fits as many columns as it can, each at least 192, 256 or 352 px wide.',
			options: ['sm', 'md', 'lg'],
		},
		gap: { description: 'A spacing name, or one per breakpoint.', default: "'lg'" },
		as: { description: 'The HTML element it renders.', default: "'div'", options: ['div', 'ul', 'ol'] },
		children: { description: 'What goes inside.' },
	},
});
