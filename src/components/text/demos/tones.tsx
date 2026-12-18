import { Text } from '@hurdock/grove/text';
import { Stack } from '@hurdock/grove/stack';

export default function Tones() {
	return (
		<Stack gap="sm">
			<Text tone="ink">ink: titles and labels</Text>
			<Text tone="soft">soft: body text</Text>
			<Text tone="muted">muted: captions and hints</Text>
		</Stack>
	);
}
