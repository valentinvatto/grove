import { Server } from 'lucide-react';
import { Stack } from '@hurdock/grove/stack';
import { Table } from '@hurdock/grove/table';
import { EmptyState } from '@hurdock/grove/emptyState';

const columns = [
	{ id: 'name', header: 'Server' },
	{ id: 'players', header: 'Players', align: 'end' as const },
];

export default function EmptyAndLoading() {
	return (
		<Stack gap="xl">
			<Table aria-label="Servers, loading" columns={columns} rows={[]} renderCell={() => null} isLoading />
			<Table
				aria-label="Servers, none"
				columns={columns}
				rows={[]}
				renderCell={() => null}
				emptyState={<EmptyState icon={Server} title="No servers yet" description="Add the first one." />}
			/>
		</Stack>
	);
}
