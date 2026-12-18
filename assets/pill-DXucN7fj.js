var e=`import { useState } from 'react';
import { Tabs } from '@valentinvatto/grove/tabs';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';

const genres = [
	{ id: 'all', label: 'All' },
	{ id: 'racing', label: 'Racing' },
	{ id: 'survival', label: 'Survival' },
	{ id: 'building', label: 'Building and crafting' },
	{ id: 'strategy', label: 'Turn-based strategy' },
	{ id: 'party', label: 'Party games' },
];

export default function Pill() {
	const [genre, setGenre] = useState('all');

	return (
		<Stack gap="lg">
			<Tabs aria-label="Genre" variant="pill" items={genres} selectedKey={genre} onSelectionChange={setGenre} />
			<Text>Showing: {genres.find(({ id }) => id === genre)?.label}</Text>
		</Stack>
	);
}
`;export{e as default};