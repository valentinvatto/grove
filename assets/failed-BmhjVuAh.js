var e=`import { ImageOff } from 'lucide-react';
import { Grid } from '@valentinvatto/grove/grid';
import { Image } from '@valentinvatto/grove/image';
import { EmptyState } from '@valentinvatto/grove/emptyState';

export default function Failed() {
	return (
		<Grid columns={{ base: 1, sm: 2 }} gap="md">
			<Image src="data:image/png,broken" alt="A map of the harbour" aspectRatio="4/3" priority />
			<Image
				src="data:image/png,broken"
				alt="A map of the island"
				aspectRatio="4/3"
				priority
				fallback={<EmptyState icon={ImageOff} title="No map yet" />}
			/>
		</Grid>
	);
}
`;export{e as default};