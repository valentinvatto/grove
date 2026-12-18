var e=`import { LayoutDashboard, Ticket, Users } from 'lucide-react';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Inline } from '@valentinvatto/grove/inline';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { Sidebar, SidebarButton, SidebarHeader, SidebarItem, SidebarSection } from '@valentinvatto/grove/sidebar';

export default function FullHeightSidebar() {
	return (
		<Page>
			<Inline grow wrap={false} align="stretch" gap="none">
				<Sidebar aria-label="Panel">
					<SidebarHeader>
						<Text variant="title">Open Lobby</Text>
					</SidebarHeader>
					<SidebarSection>
						<SidebarItem icon={LayoutDashboard} label="Dashboard" href="#dashboard" isCurrent />
						<SidebarItem icon={Users} label="Players" href="#players" />
						<SidebarItem icon={Ticket} label="Tickets" href="#tickets" />
					</SidebarSection>
				</Sidebar>
				<Stack grow gap="none">
					<NavBar>
						<Container size="full">
							<Inline>
								<SidebarButton />
								<Text variant="title">Panel</Text>
							</Inline>
						</Container>
					</NavBar>
					<PageContent>
						<Section spacing="md">
							<Container size="full">
								<Text variant="h1">Dashboard</Text>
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