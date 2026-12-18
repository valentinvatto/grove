var e=`import { Badge } from '@valentinvatto/grove/badge';
import { Inline } from '@valentinvatto/grove/inline';

const games = ['Vice City', 'San Andreas', 'Liberty City', 'Los Santos', 'Las Venturas', 'San Fierro', 'Blaine County'];

export default function Wrapping() {
	return (
		<Inline gap="sm" as="ul">
			{games.map((game) => (
				<li key={game}>
					<Badge>{game}</Badge>
				</li>
			))}
		</Inline>
	);
}
`;export{e as default};