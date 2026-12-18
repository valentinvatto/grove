var e=`import { useState } from 'react';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Container } from '@valentinvatto/grove/container';
import { SearchField } from '@valentinvatto/grove/searchField';

export default function Default() {
	const [query, setQuery] = useState('');

	return (
		<Container size="text">
			<Stack gap="sm">
				<SearchField aria-label="Search stations" placeholder="Search stations" onChange={setQuery} />
				<Text variant="caption">{query ? \`Searching for "\${query}"\` : 'Type something'}</Text>
			</Stack>
		</Container>
	);
}
`;export{e as default};