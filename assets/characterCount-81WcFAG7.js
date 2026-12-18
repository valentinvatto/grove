var e=`import { useState } from 'react';
import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { TextField } from '@valentinvatto/grove/textField';

export default function CharacterCount() {
	const [tag, setTag] = useState('The Night Builders');

	return (
		<Container size="text">
			<Stack gap="lg">
				<TextField label="Motto" maxLength={80} defaultValue="One more round" />
				<TextField
					label="Team tag"
					maxLength={12}
					value={tag}
					onChange={setTag}
					isInvalid={tag.length > 12}
					errorMessage="Use 12 characters at most."
				/>
			</Stack>
		</Container>
	);
}
`;export{e as default};