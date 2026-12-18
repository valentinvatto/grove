var e=`import { Card } from '@valentinvatto/grove/card';
import { Grid } from '@valentinvatto/grove/grid';
import { Badge } from '@valentinvatto/grove/badge';
import { Button } from '@valentinvatto/grove/button';

export default function WithoutPicture() {
	return (
		<Grid minItemWidth="md" gap="md">
			<Card
				title="Oakwood Survival"
				description="Build, trade and make it through the winter."
				meta={<Badge tone="success">98 players</Badge>}
				actions={<Button size="sm">Join</Button>}
			/>
			<Card
				title="Harbour Racing"
				description="A new track every evening."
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
`;export{e as default};