import { TextArea } from '@hurdock/grove/textArea';
import { Container } from '@hurdock/grove/container';

export default function Default() {
	return (
		<Container size="text">
			<TextArea label="About your server" description="It grows as you type." maxLength={300} />
		</Container>
	);
}
