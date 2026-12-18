var e=`import { Stack } from '@valentinvatto/grove/stack';
import { SegmentedControl } from '@valentinvatto/grove/segmentedControl';

const periods = [
	{ id: 'day', label: 'Day' },
	{ id: 'week', label: 'Week' },
	{ id: 'month', label: 'Month' },
];

export default function SizesAndWidth() {
	return (
		<Stack gap="lg" align="start">
			<SegmentedControl aria-label="Period, small" items={periods} size="sm" />
			<SegmentedControl aria-label="Period" items={periods} defaultValue="week" />
			<SegmentedControl aria-label="Period, disabled" items={periods} isDisabled />
			<SegmentedControl aria-label="Period, full width" items={periods} fullWidth />
		</Stack>
	);
}
`;export{e as default};