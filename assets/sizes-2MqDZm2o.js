var e=`import { Play } from 'lucide-react';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';

export default function Sizes() {
	return (
		<Stack gap="md">
			{(['primary', 'outlined', 'ghost', 'danger'] as const).map((variant) => (
				<Inline key={variant} gap="sm">
					<Button variant={variant} size="sm" startIcon={Play}>
						Small
					</Button>
					<Button variant={variant} size="md" startIcon={Play}>
						Medium
					</Button>
					<Button variant={variant} size="lg" startIcon={Play}>
						Large
					</Button>
				</Inline>
			))}
		</Stack>
	);
}
`;export{e as default};