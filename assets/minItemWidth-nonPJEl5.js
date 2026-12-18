var e=`import { Grid } from '@valentinvatto/grove/grid';
import { Surface } from '@valentinvatto/grove/surface';

export default function MinItemWidth() {
	return (
		<Grid minItemWidth="sm" gap="md" as="ul">
			{Array.from({ length: 8 }, (_, index) => (
				<li key={index}>
					<Surface>Item {index + 1}</Surface>
				</li>
			))}
		</Grid>
	);
}
`;export{e as default};