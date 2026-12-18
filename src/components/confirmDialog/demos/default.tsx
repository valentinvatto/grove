import { useState } from 'react';
import { Button } from '@hurdock/grove/button';
import { ConfirmDialog } from '@hurdock/grove/confirmDialog';

export default function Default() {
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Button onPress={() => setOpen(true)}>Publish</Button>
			<ConfirmDialog
				isOpen={isOpen}
				onOpenChange={setOpen}
				title="Publish the server?"
				description="It shows up in the list for everyone. You can take it down again."
				confirmLabel="Publish"
				onConfirm={() => {}}
			/>
		</>
	);
}
