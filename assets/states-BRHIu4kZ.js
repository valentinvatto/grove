var e=`import { covers } from './_pictures';
import { Card } from '@valentinvatto/grove/card';
import { Grid } from '@valentinvatto/grove/grid';
import { Image } from '@valentinvatto/grove/image';

export default function States() {
	const media = <Image src={covers[1] ?? ''} alt="" />;

	return (
		<Grid minItemWidth="sm" gap="md">
			<Card title="Not a link" description="Only shows something." media={media} mediaAspect="16/9" />
			<Card title="Pressable" description="Calls onPress." media={media} mediaAspect="16/9" onPress={() => {}} />
			<Card
				title="Selected"
				description="With a green edge."
				media={media}
				mediaAspect="16/9"
				isSelected
				onPress={() => {}}
			/>
			<Card
				title="Disabled"
				description="Cannot be pressed."
				media={media}
				mediaAspect="16/9"
				isDisabled
				onPress={() => {}}
			/>
		</Grid>
	);
}
`;export{e as default};