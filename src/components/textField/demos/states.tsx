import { Stack } from '@hurdock/grove/stack';
import { Container } from '@hurdock/grove/container';
import { TextField } from '@hurdock/grove/textField';

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<TextField label="Filled" defaultValue="Grove Street RP" />
				<TextField label="Optional" isOptional />
				<TextField label="Invalid" defaultValue="cj@" isInvalid errorMessage="Enter a whole email address." />
				<TextField label="Read-only" defaultValue="gs-4711" isReadOnly />
				<TextField label="Disabled" defaultValue="Not now" isDisabled />
			</Stack>
		</Container>
	);
}
