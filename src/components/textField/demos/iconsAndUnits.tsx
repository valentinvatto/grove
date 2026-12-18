import { Mail } from 'lucide-react';
import { Stack } from '@hurdock/grove/stack';
import { Container } from '@hurdock/grove/container';
import { TextField } from '@hurdock/grove/textField';

export default function IconsAndUnits() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<TextField label="Email" type="email" autoComplete="email" startIcon={Mail} size="lg" />
				<TextField label="Top speed" inputMode="numeric" endContent="km/h" defaultValue="240" />
			</Stack>
		</Container>
	);
}
