var e=`import { useState } from 'react';
import { Text } from '@valentinvatto/grove/text';
import { Button } from '@valentinvatto/grove/button';
import { Dialog } from '@valentinvatto/grove/dialog';
import { Inline } from '@valentinvatto/grove/inline';

const sizes = ['sm', 'md', 'lg'] as const;

export default function Sizes() {
	const [size, setSize] = useState<(typeof sizes)[number]>('sm');
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Inline gap="sm">
				{sizes.map((option) => (
					<Button
						key={option}
						variant="outlined"
						onPress={() => {
							setSize(option);
							setOpen(true);
						}}
					>
						{option}
					</Button>
				))}
			</Inline>
			<Dialog isOpen={isOpen} onOpenChange={setOpen} title={\`Size \${size}\`} size={size}>
				<Text>On a phone every size is as wide as the screen allows.</Text>
			</Dialog>
		</>
	);
}
`;export{e as default};