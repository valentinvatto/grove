import { defineLoupe } from '@warstones/loupe';
import { Alert } from '.';

export default defineLoupe({
	title: 'Alert',
	description: 'A message that stays in the page or form it is about.',
	category: 'Feedback',
	component: Alert,
	props: {
		tone: {
			description: 'What it is about, as a colour and an icon.',
			default: "'info'",
			options: ['neutral', 'info', 'success', 'warning', 'danger'],
		},
		title: { description: 'The news in a few words, above the message.' },
		children: { description: 'The message.' },
		action: { description: 'A small outlined Button, or a Link.' },
		onDismiss: { description: 'Shows a dismiss button. Your app removes the alert; the focus moves on by itself.' },
		icon: { description: "In place of the tone's own icon." },
	},
	order: ['tones'],
});
