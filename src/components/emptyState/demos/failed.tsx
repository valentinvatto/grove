import { WifiOff } from 'lucide-react';
import { Button } from '@hurdock/grove/button';
import { EmptyState } from '@hurdock/grove/emptyState';

export default function Failed() {
	return (
		<EmptyState
			icon={WifiOff}
			tone="danger"
			title="The list did not load"
			description="Check your connection and try again."
			action={<Button variant="outlined">Try again</Button>}
		/>
	);
}
