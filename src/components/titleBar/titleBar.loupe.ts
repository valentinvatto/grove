import { defineLoupe } from '@warstones/loupe';
import { TitleBar } from '.';

export default defineLoupe({
	title: 'Title bar',
	description:
		'The top of a desktop app window without a system frame. TitleBarButtons draws the buttons of Windows and takes onMinimize, onMaximize, onClose and isMaximized: your app moves the window.',
	category: 'Navigation',
	component: TitleBar,
	props: {
		children: { description: 'Anything, with TitleBarButtons last. What cannot be pressed moves the window.' },
	},
});
