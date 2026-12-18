var e=`import { useState } from 'react';
import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { TextField } from '@valentinvatto/grove/textField';

export default function CharacterCount() {
	const [tag, setTag] = useState('Grove Street Families');

	return (
		<Container size="text">
			<Stack gap="lg">
				<TextField label="Motto" maxLength={80} defaultValue="Grove Street for life" />
				<TextField
					label="Crew tag"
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