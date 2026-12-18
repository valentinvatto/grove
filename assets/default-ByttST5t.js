var e=`import { useState } from 'react';
import { Badge } from '@valentinvatto/grove/badge';
import { Table } from '@valentinvatto/grove/table';
import type { TableSort } from '@valentinvatto/grove/table';

const servers = [
	{ id: 'grove', name: 'Grove Street RP', players: 98, isOnline: true },
	{ id: 'racing', name: 'San Fierro Racing', players: 32, isOnline: true },
	{ id: 'casino', name: 'Las Venturas Casino', players: 0, isOnline: false },
];

export default function Default() {
	const [sort, setSort] = useState<TableSort>({ column: 'players', direction: 'descending' });

	const sorted = servers.toSorted((a, b) => {
		const order = sort.column === 'players' ? a.players - b.players : a.name.localeCompare(b.name);

		return sort.direction === 'ascending' ? order : -order;
	});

	return (
		<Table
			aria-label="Servers"
			columns={[
				{ id: 'name', header: 'Server', isSortable: true, minWidth: 14 },
				{ id: 'status', header: 'Status' },
				{ id: 'players', header: 'Players', align: 'end', isSortable: true },
			]}
			rows={sorted}
			renderCell={(server, column) => {
				if (column === 'name') return server.name;
				if (column === 'players') return server.players;

				return (
					<Badge tone={server.isOnline ? 'success' : 'neutral'}>
						{server.isOnline ? 'Online' : 'Offline'}
					</Badge>
				);
			}}
			sortDescriptor={sort}
			onSortChange={setSort}
			onRowAction={() => {}}
		/>
	);
}
`;export{e as default};