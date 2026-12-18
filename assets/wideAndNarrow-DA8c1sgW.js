var e=`import { Text } from '@valentinvatto/grove/text';
import { Surface } from '@valentinvatto/grove/surface';
import { Grid, GridItem } from '@valentinvatto/grove/grid';

export default function WideAndNarrow() {
	return (
		<Grid columns={{ base: 1, md: 3 }}>
			<GridItem span={{ md: 2 }}>
				<Surface>
					<Text variant="title">Two columns wide</Text>
					<Text>On phones it sits above the other one.</Text>
				</Surface>
			</GridItem>
			<Surface>
				<Text variant="title">One column</Text>
			</Surface>
		</Grid>
	);
}
`;export{e as default};