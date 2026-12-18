var e=`import { Copy } from 'lucide-react';
import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { TextField } from '@valentinvatto/grove/textField';
import { IconButton } from '@valentinvatto/grove/iconButton';

export default function PrefixAndSuffix() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<TextField label="Starting money" prefix="USD" inputMode="numeric" defaultValue="5000" />
				<TextField label="Server address" suffix=".example.com" defaultValue="oakwood" />
				<TextField
					label="Invite link"
					isReadOnly
					defaultValue="https://example.com/join/4711"
					endContent={<IconButton icon={Copy} size="sm" aria-label="Copy the link" />}
				/>
				<TextField label="Wrong" prefix="USD" defaultValue="a lot" isInvalid errorMessage="Enter a number." />
			</Stack>
		</Container>
	);
}
`;export{e as default};