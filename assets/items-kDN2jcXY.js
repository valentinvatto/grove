var e=`import { Ban, House, Plus, Ticket, Users } from 'lucide-react';
import { Badge } from '@valentinvatto/grove/badge';
import { Stack } from '@valentinvatto/grove/stack';
import { Avatar } from '@valentinvatto/grove/avatar';
import { Surface } from '@valentinvatto/grove/surface';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { SidebarItem, SidebarSection, SidebarSubItem } from '@valentinvatto/grove/sidebar';

export default function Items() {
	return (
		<Container size="text">
			<Surface>
				<Stack>
					<SidebarSection>
						<SidebarItem icon={House} label="Home" href="#home" isCurrent />
						<SidebarItem
							icon={Ticket}
							label="Tickets"
							href="#tickets"
							meta={<Badge tone="warning">7</Badge>}
						/>
						<SidebarItem icon={Users} label="Players" defaultExpanded>
							<SidebarSubItem label="Everyone" href="#players" />
							<SidebarSubItem label="Applications" href="#applications" meta="12" />
						</SidebarItem>
						<SidebarItem icon={Ban} label="Bans" href="#bans" />
					</SidebarSection>
					<SidebarSection
						title="Friends"
						action={<IconButton icon={Plus} size="sm" aria-label="Add a friend" />}
					>
						<SidebarItem
							media={<Avatar name="Maya Reed" />}
							label="Maya Reed"
							description="In a race"
							href="#maya"
						/>
					</SidebarSection>
				</Stack>
			</Surface>
		</Container>
	);
}
`;export{e as default};