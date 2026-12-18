var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Switch } from '@valentinvatto/grove/switch';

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
`;export{e as default};