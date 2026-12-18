import { useState } from 'react';
import { Button } from '@hurdock/grove/button';
import { Dialog } from '@hurdock/grove/dialog';
import { TextField } from '@hurdock/grove/textField';

export default function Default() {
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Button onPress={() => setOpen(true)}>Rename the server</Button>
			<Dialog
				isOpen={isOpen}
				onOpenChange={setOpen}
				title="Rename the server"
				description="Players see the new name at once."
				footer={
					<>
						<Button variant="outlined" onPress={() => setOpen(false)}>
							Cancel
						</Button>
						<Button onPress={() => setOpen(false)}>Save</Button>
					</>
				}
			>
				<TextField label="Name" defaultValue="Grove Street RP" />
			</Dialog>
		</>
	);
}
