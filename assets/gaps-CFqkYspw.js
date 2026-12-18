var e=`import { Grid } from '@valentinvatto/grove/grid';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Surface } from '@valentinvatto/grove/surface';

export default function Gaps() {
	return (
		<Grid columns={{ base: 1, md: 3 }} gap="xl">
			{(['sm', 'md', 'lg'] as const).map((gap) => (
				<Stack key={gap} gap={gap}>
					<Text variant="label">{gap}</Text>
					<Surface padding="md">One</Surface>
					<Surface padding="md">Two</Surface>
					<Surface padding="md">Three</Surface>
				</Stack>
			))}
		</Grid>
	);
}
`;export{e as default};