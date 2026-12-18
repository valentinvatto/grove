var e=`import { useState } from 'react';
import { Tabs } from '@valentinvatto/grove/tabs';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';

const games = [
	{ id: 'all', label: 'All' },
	{ id: 'sa', label: 'San Andreas' },
	{ id: 'vc', label: 'Vice City' },
	{ id: 'iv', label: 'Grand Theft Auto IV' },
	{ id: 'v', label: 'Grand Theft Auto V' },
	{ id: 'iii', label: 'Grand Theft Auto III' },
];

export default function Pill() {
	const [game, setGame] = useState('all');

	return (
		<Stack gap="lg">
			<Tabs aria-label="Game" variant="pill" items={games} selectedKey={game} onSelectionChange={setGame} />
			<Text>Showing: {games.find(({ id }) => id === game)?.label}</Text>
		</Stack>
	);
}
`;export{e as default};