import { Stack } from '@hurdock/grove/stack';
import { Slider } from '@hurdock/grove/slider';
import { Container } from '@hurdock/grove/container';

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<Slider
					label="Traffic"
					defaultValue={0.5}
					minValue={0}
					maxValue={1}
					step={0.1}
					formatOptions={{ style: 'percent' }}
				/>
				<Slider label="Without a visible label" hideLabel showValue={false} defaultValue={30} />
				<Slider label="Disabled" defaultValue={40} isDisabled />
			</Stack>
		</Container>
	);
}
