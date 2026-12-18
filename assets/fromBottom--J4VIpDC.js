var e=`import { useState } from 'react';
import { Sheet } from '@valentinvatto/grove/sheet';
import { Button } from '@valentinvatto/grove/button';
import { List, ListRow } from '@valentinvatto/grove/list';

const matches = [
	{ title: 'Harbour Sprint', description: 'Racing, 8 players', meta: 'Now' },
	{ title: 'Long Winter', description: 'Survival, 24 players', meta: '19:30' },
	{ title: 'Bridge Run', description: 'Racing, 12 players', meta: '20:00' },
	{ title: 'Oakwood Fair', description: 'Building, 16 players', meta: '20:45' },
	{ title: 'Night Shift', description: 'Survival, 10 players', meta: '21:30' },
	{ title: 'Last Lap', description: 'Racing, 8 players', meta: '22:15' },
];

export default function FromBottom() {
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Button variant="outlined" onPress={() => setOpen(true)}>
				Up next
			</Button>
			<Sheet isOpen={isOpen} onOpenChange={setOpen} title="Up next" size="md">
				<List aria-label="Up next">
					{matches.map((match) => (
						<ListRow key={match.title} {...match} />
					))}
				</List>
			</Sheet>
		</>
	);
}
`;export{e as default};