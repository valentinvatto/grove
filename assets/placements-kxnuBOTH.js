var e=`import { Text } from '@valentinvatto/grove/text';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';
import { Popover } from '@valentinvatto/grove/popover';

export default function Placements() {
	return (
		<Inline justify="center">
			{(['top', 'bottom', 'start', 'end'] as const).map((placement) => (
				<Popover
					key={placement}
					aria-label={\`Opens at the \${placement}\`}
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
`;export{e as default};