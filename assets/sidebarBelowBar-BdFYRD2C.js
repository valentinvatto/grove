var e=`import { LayoutDashboard, Ticket, Users } from 'lucide-react';
import { Text } from '@valentinvatto/grove/text';
import { Inline } from '@valentinvatto/grove/inline';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { Sidebar, SidebarButton, SidebarItem, SidebarSection } from '@valentinvatto/grove/sidebar';

export default function SidebarBelowBar() {
	return (
		<Page>
			<NavBar>
				<Container size="full">
					<Inline>
						<SidebarButton />
						<Text variant="title">Open Lobby</Text>
					</Inline>
				</Container>
			</NavBar>
			<Inline grow wrap={false} align="stretch" gap="none">
				<Sidebar aria-label="Panel">
					<SidebarSection>
						<SidebarItem icon={LayoutDashboard} label="Dashboard" href="#dashboard" isCurrent />
						<SidebarItem icon={Users} label="Players" href="#players" />
						<SidebarItem icon={Ticket} label="Tickets" href="#tickets" />
					</SidebarSection>
				</Sidebar>
				<PageContent>
					<Section spacing="md">
						<Container size="full">
							<Text variant="h1">Dashboard</Text>
							<Text>The bar goes over the whole width, and the sidebar starts below it.</Text>
						</Container>
					</Section>
				</PageContent>
			</Inline>
		</Page>
	);
}
`;export{e as default};