var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Inline } from '@valentinvatto/grove/inline';
import { Surface } from '@valentinvatto/grove/surface';
import { Skeleton } from '@valentinvatto/grove/skeleton';

export default function Shapes() {
	return (
		<Surface>
			<Stack gap="lg">
				<Inline gap="md" wrap={false}>
					<Skeleton variant="circle" size={64} />
					<Skeleton variant="text" lines={2} />
				</Inline>
				<Skeleton height="xl" />
				<Skeleton variant="text" lines={3} />
				<Skeleton width="1/3" />
			</Stack>
		</Surface>
	);
}
`;export{e as default};