var e=`import { Stack } from '@valentinvatto/grove/stack';
import { TagGroup } from '@valentinvatto/grove/tagGroup';

const genres = [
	{ id: 'all', label: 'All' },
	{ id: 'racing', label: 'Racing' },
	{ id: 'survival', label: 'Survival' },
	{ id: 'building', label: 'Building' },
];

export default function Filters() {
	return (
		<Stack gap="lg">
			<TagGroup aria-label="Genre" items={genres} selectionMode="single" defaultSelectedKeys={['all']} />
			<TagGroup
				aria-label="Genres"
				items={genres.slice(1)}
				selectionMode="multiple"
				defaultSelectedKeys={['racing', 'survival']}
			/>
			<TagGroup aria-label="Genre, disabled" items={genres} isDisabled />
		</Stack>
	);
}
`;export{e as default};