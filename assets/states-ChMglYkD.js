var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Slider } from '@valentinvatto/grove/slider';
import { Container } from '@valentinvatto/grove/container';

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<Slider
					label="Brightness"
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
`;export{e as default};