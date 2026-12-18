import { defineLoupe } from '@warstones/loupe';
import { ConfirmDialog } from '.';

export default defineLoupe({
	title: 'Confirm dialog',
	description: '"Are you sure?", with the action named on its button.',
	category: 'Overlays',
	component: ConfirmDialog,
	props: {
		isOpen: { description: 'Whether it is open.' },
		onOpenChange: { description: 'Called when it wants to open or close.' },
		title: { description: 'The question, such as "Clear all favourites?".' },
		description: { description: 'What happens, and whether it can be undone.' },
		confirmLabel: { description: 'The action itself, such as "Clear favourites", never "OK".' },
		cancelLabel: { description: 'The text of the other button.', default: "'Cancel'" },
		tone: {
			description: 'danger for what cannot be undone. The focus then starts on cancel.',
			default: "'primary'",
			options: ['primary', 'danger'],
		},
		confirmIcon: { description: 'An icon on the main button.' },
		onConfirm: { description: 'It closes right after, unless this turns isLoading on. Then your app closes it.' },
		isLoading: { description: 'Keeps it open and shows a spinner on the main button.', default: 'false' },
	},
	order: ['default'],
});
