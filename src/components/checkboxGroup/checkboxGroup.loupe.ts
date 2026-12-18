import { defineLoupe } from '@warstones/loupe';
import { CheckboxGroup } from '.';

export default defineLoupe({
	title: 'Checkbox group',
	description: 'Several checkboxes under one label.',
	category: 'Choices',
	component: CheckboxGroup,
	props: {
		label: { description: 'The question, above the checkboxes.' },
		description: { description: 'A short hint under the label.' },
		value: { description: 'The value of every checkbox that is on, when your app controls it.' },
		defaultValue: { description: 'The values that start on.' },
		onChange: { description: 'Called with the value of every checkbox that is on.' },
		orientation: {
			description: 'Under each other, or next to each other.',
			default: "'vertical'",
			options: ['vertical', 'horizontal'],
		},
		children: { description: 'Checkbox items, each with a value.' },
	},
	order: ['default'],
});
