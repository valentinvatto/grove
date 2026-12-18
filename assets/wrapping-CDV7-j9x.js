var e=`import { Badge } from '@valentinvatto/grove/badge';
import { Inline } from '@valentinvatto/grove/inline';

const genres = ['Racing', 'Survival', 'Building', 'Strategy', 'Puzzle', 'Platformer', 'Role-playing'];

export default function Wrapping() {
	return (
		<Inline gap="sm" as="ul">
			{genres.map((genre) => (
				<li key={genre}>
					<Badge>{genre}</Badge>
				</li>
			))}
		</Inline>
	);
}
`;export{e as default};