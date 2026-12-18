var e=`import { Grid } from '@valentinvatto/grove/grid';
import { Surface } from '@valentinvatto/grove/surface';

export default function Columns() {
	return (
		<Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="md">
			<Surface>1 column on phones</Surface>
			<Surface>2 from 640 px</Surface>
			<Surface>4 from 1024 px</Surface>
			<Surface>And so on</Surface>
		</Grid>
	);
}
`;export{e as default};