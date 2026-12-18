var e=`import { useState } from 'react';
import { Text } from '@valentinvatto/grove/text';
import { Sheet } from '@valentinvatto/grove/sheet';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';

const sizes = [
	{ label: 'Small', size: 'sm' },
	{ label: 'Medium', size: 'md' },
	{ label: 'Large', size: 'lg' },
	{ label: 'Whole width', size: undefined },
] as const;

export default function Sizes() {
	const [isOpen, setOpen] = useState(false);
	const [current, setCurrent] = useState<(typeof sizes)[number]>(sizes[0]);

	return (
		<>
			<Inline gap="sm">
				{sizes.map((option) => (
					<Button
						key={option.label}
						variant="outlined"
						onPress={() => {
							setCurrent(option);
							setOpen(true);
						}}
					>
						{option.label}
					</Button>
				))}
			</Inline>
			<Sheet isOpen={isOpen} onOpenChange={setOpen} title={current.label} size={current.size}>
				<Text>On a narrow screen every size fills the width.</Text>
			</Sheet>
		</>
	);
}
`;export{e as default};