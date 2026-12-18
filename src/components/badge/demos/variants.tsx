import { Badge } from '@hurdock/grove/badge';
import { Stack } from '@hurdock/grove/stack';
import { Inline } from '@hurdock/grove/inline';

const tones = ['neutral', 'primary', 'info', 'success', 'warning', 'danger'] as const;

export default function Variants() {
	return (
		<Stack gap="md">
			{(['soft', 'solid', 'outline'] as const).map((variant) => (
				<Inline key={variant} gap="sm">
					{tones.map((tone) => (
						<Badge key={tone} variant={variant} tone={tone}>
							{tone}
						</Badge>
					))}
				</Inline>
			))}
		</Stack>
	);
}
