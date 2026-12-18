import { Play } from 'lucide-react';
import { Stack } from '@hurdock/grove/stack';
import { Button } from '@hurdock/grove/button';
import { Inline } from '@hurdock/grove/inline';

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
