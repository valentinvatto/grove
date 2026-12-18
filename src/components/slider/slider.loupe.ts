import { defineLoupe } from '@warstones/loupe';
import { Slider } from '.';

export default defineLoupe({
	title: 'Slider',
	description: 'Picks a number in a range, such as a volume.',
	category: 'Choices',
	component: Slider,
	props: {
		label: { description: 'The visible name.' },
		hideLabel: { description: 'Keeps the label for screen readers only.', default: 'false' },
		value: { description: 'The value, when your app controls it.' },
		defaultValue: { description: 'The value it starts with.' },
		onChange: { description: 'Called while dragging.' },
		onChangeEnd: { description: 'Called once, when the thumb is let go.' },
		minValue: { description: 'The lowest value.', default: '0' },
		maxValue: { description: 'The highest value.', default: '100' },
		step: { description: 'How much one press changes it.', default: '1' },
		formatOptions: { description: 'How the value reads, as in `Intl.NumberFormat`.' },
		showValue: { description: 'Shows the value beside the label.', default: 'true' },
		startIcon: { description: 'At the left of the track, such as a quiet speaker.' },
		endIcon: { description: 'At the right of the track, such as a loud speaker.' },
		isDisabled: { description: 'Cannot be used, and looks it.' },
	},
	order: ['default'],
});
