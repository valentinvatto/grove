var e=`import { EllipsisVertical, LayoutDashboard, LogOut, Settings } from 'lucide-react';
import { Text } from '@valentinvatto/grove/text';
import { Icon } from '@valentinvatto/grove/icon';
import { Menu } from '@valentinvatto/grove/menu';
import { Stack } from '@valentinvatto/grove/stack';
import { Avatar } from '@valentinvatto/grove/avatar';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Inline } from '@valentinvatto/grove/inline';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { Sidebar, SidebarButton, SidebarFooter, SidebarItem, SidebarSection } from '@valentinvatto/grove/sidebar';

export default function UserMenu() {
	return (
		<Page>
			<Inline grow wrap={false} align="stretch" gap="none">
				<Sidebar aria-label="Panel">
					<SidebarSection>
						<SidebarItem icon={LayoutDashboard} label="Dashboard" href="#dashboard" isCurrent />
					</SidebarSection>
					<SidebarFooter>
						<SidebarSection>
							<Menu
								placement="top start"
								trigger={
									<SidebarItem
										media={<Avatar name="Maya Reed" />}
										label="Maya Reed"
										description="Admin"
										meta={<Icon icon={EllipsisVertical} />}
									/>
								}
								items={[
									{ id: 'settings', label: 'Settings', icon: Settings, href: '#settings' },
									{ type: 'separator' },
									{ id: 'logout', label: 'Log out', icon: LogOut },
								]}
							/>
						</SidebarSection>
					</SidebarFooter>
				</Sidebar>
				<Stack grow gap="none">
					<NavBar>
						<Container size="full">
							<Inline>
								<SidebarButton />
								<Text variant="title">Dashboard</Text>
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