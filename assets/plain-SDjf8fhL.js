var e=`import { useState } from 'react';
import { Heart } from 'lucide-react';
import { covers } from './_pictures';
import { Card } from '@valentinvatto/grove/card';
import { Grid } from '@valentinvatto/grove/grid';
import { Badge } from '@valentinvatto/grove/badge';
import { Image } from '@valentinvatto/grove/image';
import { IconButton } from '@valentinvatto/grove/iconButton';

const games = [
	{ name: 'Harbour Racing', genre: 'Racing' },
	{ name: 'Midnight Arena', genre: 'Action' },
	{ name: 'Island Builders', genre: 'Building' },
];

export default function Plain() {
	const [playing, setPlaying] = useState('Midnight Arena');

	return (
		<Grid columns={{ base: 2, sm: 3 }} gap={{ base: 'md', md: 'lg' }} as="ul">
			{games.map(({ name, genre }, index) => (
				<li key={name}>
					<Card
						variant="plain"
						media={<Image src={covers[index] ?? ''} alt="" />}
						title={name}
						meta={name === playing ? <Badge tone="primary">Playing</Badge> : genre}
						isSelected={name === playing}
						onPress={() => setPlaying(name)}
						actions={
							<IconButton
								icon={Heart}
								selectedIcon={Heart}
								variant="ghost"
								size="sm"
								defaultSelected={index === 0}
								aria-label={\`Favourite \${name}\`}
							/>
						}
					/>
				</li>
			))}
		</Grid>
	);
}
`;export{e as default};