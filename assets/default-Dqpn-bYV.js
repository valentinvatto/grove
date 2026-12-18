var e=`import { Heart } from 'lucide-react';
import { covers } from './_pictures';
import { Card } from '@valentinvatto/grove/card';
import { Grid } from '@valentinvatto/grove/grid';
import { Image } from '@valentinvatto/grove/image';
import { IconButton } from '@valentinvatto/grove/iconButton';

const stations = ['Radio Los Santos', 'K-DST', 'Flash FM'];

export default function Default() {
	return (
		<Grid minItemWidth="md" gap="lg" as="ul">
			{stations.map((station, index) => (
				<li key={station}>
					<Card
						media={<Image src={covers[index] ?? ''} alt="" />}
						title={station}
						description="The whole card is one link. The heart is its own button."
						meta="18 songs"
						href={\`#\${station}\`}
						actions={
							<IconButton
								icon={Heart}
								selectedIcon={Heart}
								defaultSelected={index === 0}
								aria-label={\`Favourite \${station}\`}
							/>
						}
					/>
				</li>
			))}
		</Grid>
	);
}
`;export{e as default};