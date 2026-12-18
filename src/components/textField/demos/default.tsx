import { Container } from '@valentinvatto/grove/container';
import { TextField } from '@valentinvatto/grove/textField';

export default function Default() {
	return (
		<Container size="text">
			<TextField label="Server name" description="Players see this in the list." placeholder="Oakwood Survival" />
		</Container>
	);
}
