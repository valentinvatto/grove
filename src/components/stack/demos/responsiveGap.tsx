import { Stack } from '@hurdock/grove/stack';
import { Surface } from '@hurdock/grove/surface';

export default function ResponsiveGap() {
	return (
		<Stack gap={{ base: 'sm', md: 'lg', xl: 'xl' }}>
			<Surface>Close together on a phone</Surface>
			<Surface>Further apart from 768 px wide</Surface>
			<Surface>And more on a large screen</Surface>
		</Stack>
	);
}
