import { covers } from './_pictures';
import { Card } from '@hurdock/grove/card';
import { Grid } from '@hurdock/grove/grid';
import { Image } from '@hurdock/grove/image';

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
