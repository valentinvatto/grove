import { Stack } from '@hurdock/grove/stack';
import { Switch } from '@hurdock/grove/switch';

export default function States() {
	return (
		<Stack gap="xs">
			<Switch>Off</Switch>
			<Switch defaultSelected>On</Switch>
			<Switch isDisabled>Disabled</Switch>
			<Switch isDisabled defaultSelected>
				Disabled and on
			</Switch>
		</Stack>
	);
}
