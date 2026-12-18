import { Stack } from '@hurdock/grove/stack';
import { Container } from '@hurdock/grove/container';
import { ProgressBar } from '@hurdock/grove/progressBar';

export default function Default() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<ProgressBar label="Uploading the map" value={64} showValue />
				<ProgressBar label="Looking for players" isIndeterminate />
				<ProgressBar label="Song" hideLabel value={30} size="sm" />
				<ProgressBar
					label="Slots"
					value={48}
					maxValue={128}
					showValue
					formatOptions={{ style: 'percent', maximumFractionDigits: 1 }}
				/>
			</Stack>
		</Container>
	);
}
