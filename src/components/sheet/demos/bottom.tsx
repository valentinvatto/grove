import { useState } from 'react';
import { Text } from '@hurdock/grove/text';
import { Sheet } from '@hurdock/grove/sheet';
import { Stack } from '@hurdock/grove/stack';
import { Button } from '@hurdock/grove/button';

export default function Bottom() {
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Button variant="outlined" onPress={() => setOpen(true)}>
				Up next
			</Button>
			<Sheet isOpen={isOpen} onOpenChange={setOpen} title="Up next">
				<Stack gap="md">
					{Array.from({ length: 15 }, (_, index) => (
						<Text key={index}>Song {index + 1}</Text>
					))}
				</Stack>
			</Sheet>
		</>
	);
}
