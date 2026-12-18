import { useState } from 'react';
import { Text } from '@hurdock/grove/text';
import { Stack } from '@hurdock/grove/stack';
import { Container } from '@hurdock/grove/container';
import { SearchField } from '@hurdock/grove/searchField';

export default function Default() {
	const [query, setQuery] = useState('');

	return (
		<Container size="text">
			<Stack gap="sm">
				<SearchField aria-label="Search stations" placeholder="Search stations" onChange={setQuery} />
				<Text variant="caption">{query ? `Searching for "${query}"` : 'Type something'}</Text>
			</Stack>
		</Container>
	);
}
