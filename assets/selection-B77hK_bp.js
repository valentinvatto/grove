var e=`import { useState } from 'react';
import { Ban, MessageSquare } from 'lucide-react';
import { Page } from '@valentinvatto/grove/page';
import { Table } from '@valentinvatto/grove/table';
import { Section } from '@valentinvatto/grove/section';
import { ActionBar } from '@valentinvatto/grove/actionBar';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';

const players = [
	{ id: 'maya', name: 'Maya Reed', level: 12 },
	{ id: 'tomas', name: 'Tomas Hale', level: 8 },
	{ id: 'ines', name: 'Ines Novak', level: 21 },
];

export default function Selection() {
	const [selected, setSelected] = useState(['maya']);

	return (
		<Page>
			<Section spacing="md">
				<Container>
					<Table
						aria-label="Players"
						columns={[
							{ id: 'name', header: 'Player' },
							{ id: 'level', header: 'Level', align: 'end' },
						]}
						rows={players}
						renderCell={(player, column) => (column === 'name' ? player.name : player.level)}
						selectionMode="multiple"
						selectedKeys={selected}
						onSelectionChange={setSelected}
					/>
				</Container>
			</Section>
			<ActionBar selectedCount={selected.length} onClearSelection={() => setSelected([])}>
				<IconButton icon={MessageSquare} aria-label="Send a message" />
				<IconButton icon={Ban} aria-label="Ban" />
			</ActionBar>
		</Page>
	);
}
`;export{e as default};