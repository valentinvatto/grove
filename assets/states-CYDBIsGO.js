var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Radio, RadioGroup } from '@valentinvatto/grove/radioGroup';

export default function States() {
	return (
		<Stack gap="xl">
			<RadioGroup label="Side by side" orientation="horizontal" defaultValue="day">
				<Radio value="day">Day</Radio>
				<Radio value="night">Night</Radio>
			</RadioGroup>
			<RadioGroup label="Invalid" isInvalid errorMessage="Choose one.">
				<Radio value="yes">Yes</Radio>
				<Radio value="no">No</Radio>
			</RadioGroup>
			<RadioGroup label="Disabled" isDisabled defaultValue="yes">
				<Radio value="yes">Yes</Radio>
				<Radio value="no">No</Radio>
			</RadioGroup>
		</Stack>
	);
}
`;export{e as default};