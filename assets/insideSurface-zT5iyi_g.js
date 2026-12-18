var e=`import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Table } from '@valentinvatto/grove/table';
import { Container } from '@valentinvatto/grove/container';
import { Surface } from '@valentinvatto/grove/surface';

const ranks = [
	{ id: 'recruit', name: 'Recruit', members: 14 },
	{ id: 'leader', name: 'Leader', members: 2 },
];

export default function InsideSurface() {
	return (
		<Container size="text">
			<Surface>
				<Stack>
					<Text variant="title">Ranks</Text>
					<Table
						aria-label="Ranks"
						bordered={false}
						minWidth={12}
						columns={[
							{ id: 'name', header: 'Rank' },
							{ id: 'members', header: 'Members', align: 'end' },
						]}
						rows={ranks}
						renderCell={(rank, column) => (column === 'name' ? rank.name : rank.members)}
					/>
				</Stack>
			</Surface>
		</Container>
	);
}
`;export{e as default};