import { Text } from '@hurdock/grove/text';
import { Button } from '@hurdock/grove/button';
import { Inline } from '@hurdock/grove/inline';
import { Popover } from '@hurdock/grove/popover';

export default function Placements() {
	return (
		<Inline justify="center">
			{(['top', 'bottom', 'start', 'end'] as const).map((placement) => (
				<Popover
					key={placement}
					aria-label={`Opens at the ${placement}`}
					placement={placement}
					padding="md"
					trigger={<Button variant="outlined">{placement}</Button>}
				>
					<Text variant="body-sm">It moves to the other side when there is no room.</Text>
				</Popover>
			))}
		</Inline>
	);
}
