import { SlidersHorizontal } from 'lucide-react';
import { Stack } from '@hurdock/grove/stack';
import { Button } from '@hurdock/grove/button';
import { Switch } from '@hurdock/grove/switch';
import { Popover } from '@hurdock/grove/popover';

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
