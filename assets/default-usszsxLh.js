var e=`import { Ban, LayoutDashboard, Ticket, Users } from 'lucide-react';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Badge } from '@valentinvatto/grove/badge';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Inline } from '@valentinvatto/grove/inline';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';
import { Page, PageContent } from '@valentinvatto/grove/page';
import {
	Sidebar,
	SidebarButton,
	SidebarHeader,
	SidebarItem,
	SidebarSection,
	SidebarSubItem,
} from '@valentinvatto/grove/sidebar';

export default function Default() {
	return (
		<Page>
			<Inline grow wrap={false} align="stretch" gap="none">
				<Sidebar aria-label="Panel">
					<SidebarHeader>
						<Text variant="title">Open Lobby</Text>
					</SidebarHeader>
					<SidebarSection>
						<SidebarItem icon={LayoutDashboard} label="Dashboard" href="#dashboard" />
					</SidebarSection>
					<SidebarSection title="Moderation">
						<SidebarItem icon={Users} label="Players">
							<SidebarSubItem label="Everyone" href="#players" isCurrent />
							<SidebarSubItem label="Applications" href="#applications" />
						</SidebarItem>
						<SidebarItem
							icon={Ticket}
							label="Tickets"
							href="#tickets"
							meta={<Badge tone="warning">7</Badge>}
						/>
						<SidebarItem icon={Ban} label="Bans" href="#bans" />
					</SidebarSection>
				</Sidebar>
				<Stack grow gap="none">
					<NavBar>
						<Container size="full">
							<Inline>
								<SidebarButton />
								<Text variant="title">Players</Text>
							</Inline>
						</Container>
					</NavBar>
					<PageContent>
						<Section spacing="md">
							<Container size="full">
								<Text>Under 1024 px, the menu button opens the sidebar.</Text>
							</Container>
						</Section>
					</PageContent>
				</Stack>
			</Inline>
		</Page>
	);
}
`;export{e as default};