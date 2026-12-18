var e=`import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';
import { Tooltip } from '@valentinvatto/grove/tooltip';

export default function Placements() {
	return (
		<Inline justify="center">
			{(['top', 'bottom', 'start', 'end'] as const).map((placement) => (
				<Tooltip key={placement} content={\`Shown at the \${placement}\`} placement={placement} delay={0}>
					<Button variant="outlined">{placement}</Button>
				</Tooltip>
			))}
		</Inline>
	);
}
`;export{e as default};