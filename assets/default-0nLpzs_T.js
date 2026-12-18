var e=`import { SlidersHorizontal } from 'lucide-react';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Switch } from '@valentinvatto/grove/switch';
import { Popover } from '@valentinvatto/grove/popover';

export default function Default() {
	return (
		<Popover
			aria-label="Filters"
			trigger={
				<Button variant="outlined" startIcon={SlidersHorizontal}>
					Filters
				</Button>
			}
		>
			<Stack gap="xs">
				<Switch defaultSelected>Only servers with room</Switch>
				<Switch>Only my language</Switch>
			</Stack>
		</Popover>
	);
}
`;export{e as default};