var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { TextField } from '@valentinvatto/grove/textField';

export default function Password() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<TextField label="Password" type="password" autoComplete="current-password" />
				<TextField label="Without the eye" type="password" autoComplete="off" showReveal={false} />
			</Stack>
		</Container>
	);
}
`;export{e as default};