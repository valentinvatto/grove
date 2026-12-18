import { Inline } from '@hurdock/grove/inline';
import { Spinner } from '@hurdock/grove/spinner';

export default function Sizes() {
	return (
		<Inline gap="lg">
			<Spinner size={16} />
			<Spinner size={20} />
			<Spinner size={24} />
			<Spinner size={32} label="Loading stations" />
			<Spinner size={32} tone="current" />
		</Inline>
	);
}
