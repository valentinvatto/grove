var e=`import { Ticket, Users } from 'lucide-react';
import { Grid } from '@valentinvatto/grove/grid';
import { Stat } from '@valentinvatto/grove/stat';
import { Text } from '@valentinvatto/grove/text';
import { Surface } from '@valentinvatto/grove/surface';
import { ProgressBar } from '@valentinvatto/grove/progressBar';

export default function Default() {
	return (
		<Grid minItemWidth="md">
			<Surface>
				<Stat label="Players online" value="184" icon={Users}>
					<ProgressBar label="Slots taken" hideLabel value={184} maxValue={300} size="sm" />
				</Stat>
			</Surface>
			<Surface>
				<Stat label="Open tickets" value="7" icon={Ticket}>
					<Text variant="body-sm">3 more than yesterday</Text>
				</Stat>
			</Surface>
			<Surface>
				<Stat label="Money in the bank" value="$45,200" />
			</Surface>
		</Grid>
	);
}
`;export{e as default};