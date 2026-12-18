var e=`import { useState } from 'react';
import { CalendarDays, House, Server } from 'lucide-react';
import { Sheet } from '@valentinvatto/grove/sheet';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { SidebarItem, SidebarSection } from '@valentinvatto/grove/sidebar';

export default function FromLeft() {
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Button variant="outlined" onPress={() => setOpen(true)}>
				Menu
			</Button>
			<Sheet isOpen={isOpen} onOpenChange={setOpen} title="Menu" placement="start">
				<Stack as="nav" aria-label="Main">
					<SidebarSection>
						<SidebarItem icon={House} label="Home" href="#home" onPress={() => setOpen(false)} />
						<SidebarItem
							icon={Server}
							label="Servers"
							href="#servers"
							isCurrent
							onPress={() => setOpen(false)}
						/>
						<SidebarItem icon={CalendarDays} label="Events" href="#events" onPress={() => setOpen(false)} />
					</SidebarSection>
				</Stack>
			</Sheet>
		</>
	);
}
`;export{e as default};