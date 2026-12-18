var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { TextField } from '@valentinvatto/grove/textField';

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<TextField label="Filled" defaultValue="Oakwood Survival" />
				<TextField label="Optional" isOptional />
				<TextField
					label="Invalid"
					defaultValue="robin@"
					isInvalid
					errorMessage="Enter a whole email address."
				/>
				<TextField label="Read-only" defaultValue="id-4711" isReadOnly />
				<TextField label="Disabled" defaultValue="Not now" isDisabled />
			</Stack>
		</Container>
	);
}
`;export{e as default};