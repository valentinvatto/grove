import { defineLoupe } from '@warstones/loupe';
import { IconButton } from '.';

export default defineLoupe({
	title: 'Icon button',
	description: 'A button that shows only an icon. Give it a selection and it is a toggle.',
	category: 'Actions',
	component: IconButton,
	props: {
		icon: { description: 'The icon it shows.' },
		'aria-label': { description: 'What it does, for screen readers.' },
		variant: {
			description: 'How loud it looks.',
			default: "'ghost'",
			options: ['primary', 'outlined', 'ghost', 'danger'],
		},
		size: { description: 'How big it is.', default: "'md'", options: ['sm', 'md', 'lg'] },
		isLoading: { description: 'Shows a spinner in place of the icon and ignores presses.', default: 'false' },
		isDisabled: { description: 'Cannot be used, and looks it.' },
		href: { description: 'Renders a link that looks like a button. Such a link is never a toggle.' },
		target: { description: 'Where the link opens, such as _blank.' },
		onPress: { description: 'Called when it is pressed, by mouse, touch or keyboard.' },
		isSelected: { description: 'Any of the three selection props makes it a toggle.' },
		defaultSelected: { description: 'Whether it starts on.' },
		onSelectedChange: { description: 'Called with whether it is on now.' },
		selectedIcon: {
			description: 'The icon while selected. It is drawn filled, so the change is more than a colour.',
		},
	},
	order: ['variants', 'sizes', 'toggle', 'asLink'],
});
