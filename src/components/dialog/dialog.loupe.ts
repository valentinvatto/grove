import { defineLoupe } from '@warstones/loupe';
import { Dialog } from '.';

export default defineLoupe({
	title: 'Dialog',
	description: 'A window over the page that asks for attention or input.',
	category: 'Overlays',
	component: Dialog,
	props: {
		isOpen: { description: 'Whether it is open.' },
		onOpenChange: { description: 'Called when it wants to open or close.' },
		title: { description: 'Its title, and its name for screen readers.' },
		description: { description: 'A short text under the title.' },
		footer: { description: 'The buttons, the main one last. Phones stack them with the main one on top.' },
		size: {
			description: 'The most it grows to: 448, 576 or 768 px.',
			default: "'md'",
			options: ['sm', 'md', 'lg'],
		},
		showClose: { description: 'Shows the close button.', default: 'true' },
		isDismissable: { description: 'Closes on Escape and on a press outside.', default: 'true' },
		role: {
			description: 'alertdialog for a question that needs an answer.',
			default: "'dialog'",
			options: ['dialog', 'alertdialog'],
		},
		children: { description: 'The content. It scrolls when it is long; the title and the buttons stay.' },
	},
	order: ['default', 'sizes'],
});
