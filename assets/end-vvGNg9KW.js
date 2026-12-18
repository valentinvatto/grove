var e=`import { useState } from 'react';
import { Sheet } from '@valentinvatto/grove/sheet';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Checkbox } from '@valentinvatto/grove/checkbox';

export default function End() {
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Button variant="outlined" onPress={() => setOpen(true)}>
				Filters
			</Button>
			<Sheet
				isOpen={isOpen}
				onOpenChange={setOpen}
				title="Filters"
				placement="end"
				footer={
					<Button fullWidth onPress={() => setOpen(false)}>
						Show servers
					</Button>
				}
			>
				<Stack gap="xs">
					<Checkbox defaultSelected>Roleplay</Checkbox>
					<Checkbox>Racing</Checkbox>
					<Checkbox>Deathmatch</Checkbox>
				</Stack>
			</Sheet>
		</>
	);
}
`;export{e as default};