var e=`import { useState } from 'react';
import { Text } from '@valentinvatto/grove/text';
import { Sheet } from '@valentinvatto/grove/sheet';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';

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
						<Text key={index}>Match {index + 1}</Text>
					))}
				</Stack>
			</Sheet>
		</>
	);
}
`;export{e as default};