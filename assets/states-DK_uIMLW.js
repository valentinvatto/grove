var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Checkbox } from '@valentinvatto/grove/checkbox';

export default function States() {
	return (
		<Stack gap="xs">
			<Checkbox>Not checked</Checkbox>
			<Checkbox defaultSelected>Checked</Checkbox>
			<Checkbox isIndeterminate>Some of them</Checkbox>
			<Checkbox isInvalid errorMessage="Accept the rules to go on.">
				I accept the rules
			</Checkbox>
			<Checkbox isDisabled>Disabled</Checkbox>
			<Checkbox isDisabled defaultSelected>
				Disabled and checked
			</Checkbox>
		</Stack>
	);
}
`;export{e as default};