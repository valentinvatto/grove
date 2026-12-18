import { defineLoupe } from '@warstones/loupe';
import { Image } from '.';

export default defineLoupe({
	title: 'Image',
	description: 'A picture that keeps its space while it loads and copes when it cannot.',
	category: 'Content',
	component: Image,
	props: {
		src: { description: 'The address of the picture.' },
		alt: { description: 'What the picture shows. `""` only when it is pure decoration.' },
		srcSet: { description: 'Sharper versions for dense screens, such as `cover@2x.webp 2x`.' },
		sizes: { description: 'How wide it shows, so the browser picks a size.' },
		aspectRatio: {
			description: 'The space it keeps before it has loaded, so nothing moves.',
			default: "'1/1'",
			options: ['1/1', '4/3', '16/9', '21/9', 'auto'],
		},
		fit: {
			description: '`cover` fills the box and crops; `contain` shows all of it.',
			default: "'cover'",
			options: ['cover', 'contain'],
		},
		radius: { description: 'How round the corners are.', default: "'card'", options: ['none', 'control', 'card'] },
		bordered: { description: 'Draws the quiet edge around it.', default: 'true' },
		priority: { description: 'Loads at once. For pictures at the top of a page.', default: 'false' },
		fallback: { description: 'Shown when the picture cannot load.' },
		onLoad: { description: 'Called when the picture has loaded.' },
		onError: { description: 'Called when the picture could not load.' },
	},
	order: ['shapes'],
});
