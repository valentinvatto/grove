import { Text } from '@hurdock/grove/text';
import { Button } from '@hurdock/grove/button';
import { Inline } from '@hurdock/grove/inline';

export default function Justify() {
	return (
		<Inline justify="between">
			<Text variant="h3">Favourites</Text>
			<Button variant="outlined" size="sm">
				Clear
			</Button>
		</Inline>
	);
}
