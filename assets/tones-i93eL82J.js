var e=`import { Grid } from '@valentinvatto/grove/grid';
import { Text } from '@valentinvatto/grove/text';
import { Surface } from '@valentinvatto/grove/surface';

export default function Tones() {
	return (
		<Grid columns={{ base: 1, md: 3 }} gap="md">
			<Surface>
				<Text variant="title">surface</Text>
				<Text>The default, for cards and panels.</Text>
			</Surface>
			<Surface tone="raised" radius="dialog">
				<Text variant="title">raised</Text>
				<Text>For what floats above the page.</Text>
			</Surface>
			<Surface tone="raised" bordered={false} padding="md">
				<Text variant="title">No edge</Text>
				<Text>With the smaller padding.</Text>
			</Surface>
		</Grid>
	);
}
`;export{e as default};