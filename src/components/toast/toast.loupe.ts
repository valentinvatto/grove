import { defineLoupe } from '@warstones/loupe';
import { ToastRegion } from '.';

export default defineLoupe({
	title: 'Toast',
	description: 'A brief message that comes and goes. Place ToastRegion once, then call toast.show from anywhere.',
	category: 'Feedback',
	component: ToastRegion,
	props: {},
	order: ['default', 'tones'],
});
