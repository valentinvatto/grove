import { defineLoupe } from '@warstones/loupe';
import { SegmentedControl } from '.';

export default defineLoupe({
	title: 'Segmented control',
	description: 'Picks one of a few short options that change a view.',
	category: 'Choices',
	component: SegmentedControl,
	props: {
		'aria-label': { description: 'Its name for screen readers.' },
		items: { description: 'Two to five short options.' },
		value: { description: "The chosen item's id." },
		defaultValue: {
			description: 'Without it, the first item starts chosen: there is always one.',
			default: 'items[0]?.id',
		},
		onChange: { description: 'Called with the id of the chosen item.' },
		fullWidth: { description: 'Fills the width, with equal segments.', default: 'false' },
		size: { description: 'How big it is.', default: "'md'", options: ['sm', 'md'] },
		isDisabled: { description: 'Cannot be used, and looks it.' },
	},
	order: ['default'],
});
