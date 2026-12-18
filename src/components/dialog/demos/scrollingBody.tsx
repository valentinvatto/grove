import { useState } from 'react';
import { Text } from '@hurdock/grove/text';
import { Stack } from '@hurdock/grove/stack';
import { Button } from '@hurdock/grove/button';
import { Dialog } from '@hurdock/grove/dialog';

export default function ScrollingBody() {
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Button variant="outlined" onPress={() => setOpen(true)}>
				Read the rules
			</Button>
			<Dialog
				isOpen={isOpen}
				onOpenChange={setOpen}
				title="Server rules"
				footer={<Button onPress={() => setOpen(false)}>I have read them</Button>}
			>
				<Stack gap="md">
					{Array.from({ length: 20 }, (_, index) => (
						<Text key={index}>{index + 1}. Be kind, stay in character and leave the cheats at home.</Text>
					))}
				</Stack>
			</Dialog>
		</>
	);
}
