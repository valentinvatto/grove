import { Stack } from '@hurdock/grove/stack';
import { TextArea } from '@hurdock/grove/textArea';
import { Container } from '@hurdock/grove/container';

const rules = 'Be kind.\nNo cheats.\nStay in character.\nAsk before you film.\nHave fun.';

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<TextArea label="Grows with its text" defaultValue={rules} />
				<TextArea label="Fixed height" defaultValue={rules} rows={3} maxRows={3} />
				<TextArea label="Invalid" isInvalid errorMessage="Write at least one rule." />
				<TextArea label="Read-only" defaultValue="Be kind." isReadOnly />
				<TextArea label="Disabled" defaultValue="Be kind." isDisabled />
			</Stack>
		</Container>
	);
}
