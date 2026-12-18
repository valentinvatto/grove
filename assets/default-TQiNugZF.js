var e=`import { Heart } from 'lucide-react';
import { covers } from './_pictures';
import { Card } from '@valentinvatto/grove/card';
import { Grid } from '@valentinvatto/grove/grid';
import { Image } from '@valentinvatto/grove/image';
import { IconButton } from '@valentinvatto/grove/iconButton';

const games = ['Harbour Racing', 'Midnight Arena', 'Island Builders'];

export default function Default() {
	return (
		<Grid minItemWidth="md" gap="lg" as="ul">
			{games.map((game, index) => (
				<li key={game}>
					<Card
						media={<Image src={covers[index] ?? ''} alt="" />}
						title={game}
						description="The whole card is one link. The heart is its own button."
						meta="18 servers"
						href={\`#\${game}\`}
						actions={
							<IconButton
								icon={Heart}
								selectedIcon={Heart}
								defaultSelected={index === 0}
								aria-label={\`Favourite \${game}\`}
							/>
						}
					/>
				</li>
			))}
		</Grid>
	);
}
`;export{e as default};