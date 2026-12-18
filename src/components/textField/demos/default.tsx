import { Container } from '@hurdock/grove/container';
import { TextField } from '@hurdock/grove/textField';

export default function Default() {
	return (
		<Container size="text">
			<TextField label="Server name" description="Players see this in the list." placeholder="Grove Street RP" />
		</Container>
	);
}
