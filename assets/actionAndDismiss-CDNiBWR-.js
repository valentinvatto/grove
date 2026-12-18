var e=`import { useState } from 'react';
import { Alert } from '@valentinvatto/grove/alert';
import { Button } from '@valentinvatto/grove/button';

export default function ActionAndDismiss() {
	const [isShown, setShown] = useState(true);

	if (!isShown) return <Button onPress={() => setShown(true)}>Show it again</Button>;

	return (
		<Alert
			tone="warning"
			title="You are offline"
			action={
				<Button variant="outlined" size="sm">
					Try again
				</Button>
			}
			onDismiss={() => setShown(false)}
		>
			Changes are saved when you are back.
		</Alert>
	);
}
`;export{e as default};