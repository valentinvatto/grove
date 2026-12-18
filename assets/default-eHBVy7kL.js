var e=`import { LayoutGrid, List } from 'lucide-react';
import { SegmentedControl } from '@valentinvatto/grove/segmentedControl';

const views = [
	{ id: 'grid', label: 'Grid', icon: LayoutGrid },
	{ id: 'list', label: 'List', icon: List },
];

export default function Default() {
	return <SegmentedControl aria-label="View" items={views} />;
}
`;export{e as default};