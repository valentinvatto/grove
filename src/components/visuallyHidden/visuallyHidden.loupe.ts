import { defineLoupe } from '@warstones/loupe';
import { VisuallyHidden } from '.';

export default defineLoupe({
	title: 'Visually hidden',
	description: 'Text for screen readers only.',
	category: 'Typography',
	component: VisuallyHidden,
	props: {
		children: { description: 'What only screen readers get.' },
	},
});
