import { Stack } from '@hurdock/grove/stack';
import { Container } from '@hurdock/grove/container';
import { SearchField } from '@hurdock/grove/searchField';

export default function States() {
	return (
		<Container size="text">
			<Stack gap="lg">
				<SearchField label="Filled" defaultValue="Radio Los Santos" />
				<SearchField label="Loading" defaultValue="Bounce" isLoading />
				<SearchField label="Large" size="lg" />
				<SearchField label="Disabled" isDisabled />
			</Stack>
		</Container>
	);
}
