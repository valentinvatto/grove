import { defineLoupe } from '@warstones/loupe';
import { ActionBar } from '.';

export default defineLoupe({
	title: 'Action bar',
	description: 'Floats over the bottom of the page while something is selected, such as rows of a Table.',
	category: 'Overlays',
	component: ActionBar,
	props: {
		selectedCount: { description: 'How many are selected. The bar shows only above 0.' },
		onClearSelection: { description: 'Called by the clear button, and by Escape inside the bar.' },
		children: { description: 'The actions: IconButtons, Buttons, a Menu, or anything else.' },
		formatCount: {
			description: 'Writes the count, for another language or a better word.',
			default: '(count) => `${count} selected`',
		},
		'aria-label': { description: 'Its name for screen readers.', default: "'Selection'" },
	},
});
