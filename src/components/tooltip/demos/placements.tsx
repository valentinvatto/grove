import { Button } from '@hurdock/grove/button';
import { Inline } from '@hurdock/grove/inline';
import { Tooltip } from '@hurdock/grove/tooltip';

export default function Placements() {
	return (
		<Inline justify="center">
			{(['top', 'bottom', 'start', 'end'] as const).map((placement) => (
				<Tooltip key={placement} content={`Shown at the ${placement}`} placement={placement} delay={0}>
					<Button variant="outlined">{placement}</Button>
				</Tooltip>
			))}
		</Inline>
	);
}
