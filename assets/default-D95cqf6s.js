var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { ProgressBar } from '@valentinvatto/grove/progressBar';

export default function Default() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<ProgressBar label="Uploading the map" value={64} showValue />
				<ProgressBar label="Looking for players" isIndeterminate />
				<ProgressBar label="Match" hideLabel value={30} size="sm" />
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
`;export{e as default};