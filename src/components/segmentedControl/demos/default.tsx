import { LayoutGrid, List } from 'lucide-react';
import { SegmentedControl } from '@hurdock/grove/segmentedControl';

const views = [
	{ id: 'grid', label: 'Grid', icon: LayoutGrid },
	{ id: 'list', label: 'List', icon: List },
];

export default function Default() {
	return <SegmentedControl aria-label="View" items={views} />;
}
