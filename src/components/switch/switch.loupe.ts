import { defineLoupe } from '@warstones/loupe';
import { Switch } from '.';

export default defineLoupe({
	title: 'Switch',
	description: 'Turns one setting on or off at once.',
	category: 'Choices',
	component: Switch,
	props: {
		children: { description: 'The label: what is on when it is on.' },
		description: { description: 'A short text under the title or label.' },
		isSelected: { description: 'Whether it is on, when your app controls it.' },
		defaultSelected: { description: 'Whether it starts on.' },
		onChange: { description: 'Called with the new value.' },
		isDisabled: { description: 'Cannot be used, and looks it.' },
		name: { description: 'The name a form submits it under.' },
	},
	order: ['default'],
});
