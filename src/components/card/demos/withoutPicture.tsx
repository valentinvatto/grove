import { Card } from '@hurdock/grove/card';
import { Grid } from '@hurdock/grove/grid';
import { Badge } from '@hurdock/grove/badge';
import { Button } from '@hurdock/grove/button';

export default function WithoutPicture() {
	return (
		<Grid minItemWidth="md" gap="md">
			<Card
				title="Grove Street RP"
				description="Roleplay in Los Santos, with whitelist."
				meta={<Badge tone="success">98 players</Badge>}
				actions={<Button size="sm">Join</Button>}
			/>
			<Card
				title="San Fierro Racing"
				description="Street races every evening."
				meta={<Badge tone="warning">Full</Badge>}
				actions={
					<Button size="sm" variant="outlined">
						Join the queue
					</Button>
				}
			/>
		</Grid>
	);
}
