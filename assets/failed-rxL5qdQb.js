var e=`import { WifiOff } from 'lucide-react';
import { Button } from '@valentinvatto/grove/button';
import { EmptyState } from '@valentinvatto/grove/emptyState';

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
`;export{e as default};