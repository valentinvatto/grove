var e=`import { Stack } from '@valentinvatto/grove/stack';
import { TagGroup } from '@valentinvatto/grove/tagGroup';

const genres = [
	{ id: 'all', label: 'All' },
	{ id: 'hiphop', label: 'Hip hop' },
	{ id: 'rock', label: 'Rock' },
	{ id: 'country', label: 'Country' },
];

export default function Filters() {
	return (
		<Stack gap="lg">
			<TagGroup aria-label="Genre" items={genres} selectionMode="single" defaultSelectedKeys={['all']} />
			<TagGroup
				aria-label="Genres"
				items={genres.slice(1)}
				selectionMode="multiple"
				defaultSelectedKeys={['hiphop', 'rock']}
			/>
			<TagGroup aria-label="Genre, disabled" items={genres} isDisabled />
		</Stack>
	);
}
`;export{e as default};