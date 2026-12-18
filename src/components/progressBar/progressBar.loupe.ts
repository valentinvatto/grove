import { defineLoupe } from '@warstones/loupe';
import { ProgressBar } from '.';

export default defineLoupe({
	title: 'Progress bar',
	description: 'How far along something is.',
	category: 'Feedback',
	component: ProgressBar,
	props: {
		label: { description: 'What is in progress.' },
		hideLabel: { description: 'Keeps the label for screen readers only.', default: 'false' },
		value: { description: 'How far it is, between the lowest and the highest value.', default: '0' },
		minValue: { description: 'The lowest value.', default: '0' },
		maxValue: { description: 'The highest value.', default: '100' },
		isIndeterminate: { description: 'For work whose end is unknown.' },
		showValue: { description: 'Shows the value beside the label.', default: 'false' },
		size: { description: 'How thick the bar is: 4 or 8 px.', default: "'md'", options: ['sm', 'md'] },
		formatOptions: { description: 'How the value reads, as in Intl.NumberFormat. A percentage by default.' },
	},
	order: ['default'],
});
