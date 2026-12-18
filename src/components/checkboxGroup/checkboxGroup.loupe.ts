import { defineLoupe } from '@warstones/loupe';
import { CheckboxGroup } from '.';

export default defineLoupe({
	title: 'Checkbox group',
	description: 'Several checkboxes under one label.',
	category: 'Choices',
	component: CheckboxGroup,
	props: {
		label: { description: 'The visible name.' },
		description: { description: 'A short text under the title or label.' },
		value: { description: 'The `value` of every checkbox that is on.' },
		defaultValue: { description: 'The value it starts with.' },
		onChange: { description: 'Called with the new value.' },
		orientation: {
			description: 'Which way the items run.',
			default: "'vertical'",
			options: ['vertical', 'horizontal'],
		},
		children: { description: '`Checkbox` items, each with a `value`.' },
	},
	order: ['default'],
});
