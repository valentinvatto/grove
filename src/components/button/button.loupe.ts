import { defineLoupe } from '@warstones/loupe';
import { Button } from '.';

export default defineLoupe({
	title: 'Button',
	description: 'Triggers an action, or navigates when it has an href.',
	category: 'Actions',
	component: Button,
	props: {
		variant: {
			description: 'How loud it looks. At most one primary per section.',
			default: "'primary'",
			options: ['primary', 'outlined', 'ghost', 'danger'],
		},
		size: { description: 'How big it is.', default: "'md'", options: ['sm', 'md', 'lg'] },
		startIcon: { description: 'An icon before the text.' },
		endIcon: { description: 'An icon after the text.' },
		isLoading: {
			description: 'Shows a spinner in place of the label, keeps the width and ignores presses.',
			default: 'false',
		},
		isDisabled: { description: 'Cannot be pressed, and looks it.' },
		fullWidth: { description: 'Fills the width it is given.', default: 'false' },
		href: { description: 'Renders a link that looks like a button.' },
		target: { description: 'Where the link opens, such as _blank.' },
		type: {
			description: 'What it does in a form. Use submit for the button that sends it.',
			default: "'button'",
			options: ['button', 'submit', 'reset'],
		},
		autoFocus: { description: 'Takes the focus when it appears: for the safe choice of a confirmation.' },
		onPress: { description: 'Called when it is pressed, by mouse, touch or keyboard.' },
		children: { description: 'The label. It is always required: for an icon alone, use IconButton.' },
	},
	order: ['variants', 'sizes', 'withIcons'],
});
