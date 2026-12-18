var e=`import { Badge } from '@valentinvatto/grove/badge';
import { Stack } from '@valentinvatto/grove/stack';
import { Inline } from '@valentinvatto/grove/inline';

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
`;export{e as default};