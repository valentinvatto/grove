var e=`import { useState } from 'react';
import {
	Ban,
	Bell,
	ChartNoAxesColumn,
	Ellipsis,
	LayoutDashboard,
	LogOut,
	MessageSquare,
	Settings,
	Ticket,
	UserPlus,
	Users,
} from 'lucide-react';
import { Grid, GridItem } from '@valentinvatto/grove/grid';
import { Link } from '@valentinvatto/grove/link';
import { Menu } from '@valentinvatto/grove/menu';
import { Show } from '@valentinvatto/grove/show';
import { Stat } from '@valentinvatto/grove/stat';
import { Text } from '@valentinvatto/grove/text';
import { Badge } from '@valentinvatto/grove/badge';
import { Stack } from '@valentinvatto/grove/stack';
import { Table } from '@valentinvatto/grove/table';
import { Avatar } from '@valentinvatto/grove/avatar';
import { Button } from '@valentinvatto/grove/button';
import { Footer } from '@valentinvatto/grove/footer';
import { Inline } from '@valentinvatto/grove/inline';
import { NavBar } from '@valentinvatto/grove/navBar';
import { ThemeProvider } from '@valentinvatto/grove';
import { Section } from '@valentinvatto/grove/section';
import { Surface } from '@valentinvatto/grove/surface';
import { ActionBar } from '@valentinvatto/grove/actionBar';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { Breadcrumbs } from '@valentinvatto/grove/breadcrumbs';
import { ProgressBar } from '@valentinvatto/grove/progressBar';
import { SearchField } from '@valentinvatto/grove/searchField';
import { toast, ToastRegion } from '@valentinvatto/grove/toast';
import { DescriptionItem, DescriptionList } from '@valentinvatto/grove/descriptionList';
import {
	Sidebar,
	SidebarButton,
	SidebarHeader,
	SidebarItem,
	SidebarSection,
	SidebarSubItem,
} from '@valentinvatto/grove/sidebar';

const path = [
	{ id: 'panel', label: 'Panel', href: '#panel' },
	{ id: 'dashboard', label: 'Dashboard' },
];
const players = [
	{ id: 'maya', name: 'Maya Reed', faction: 'Harbour Medics', level: 12, isOnline: true },
	{ id: 'tomas', name: 'Tomas Hale', faction: 'Night Racers', level: 8, isOnline: true },
	{ id: 'ines', name: 'Ines Novak', faction: 'Oakwood Traders', level: 21, isOnline: false },
	{ id: 'marlon', name: 'Marlon Pike', faction: 'None', level: 3, isOnline: true },
	{ id: 'petra', name: 'Petra Lund', faction: 'Harbour Medics', level: 17, isOnline: false },
];
const tickets = [
	{ id: '412', title: 'My car is gone after the restart', from: 'Tomas Hale, 5 minutes ago' },
	{ id: '411', title: 'Report: someone blocks the bridge', from: 'Petra Lund, 20 minutes ago' },
	{ id: '409', title: 'Please change my character name', from: 'Marlon Pike, 1 hour ago' },
];

export default function AdminDashboard() {
	const [search, setSearch] = useState('');
	const [selected, setSelected] = useState<string[]>([]);

	const found = players.filter((player) => player.name.toLowerCase().includes(search.toLowerCase()));

	const handleAction = (title: string) => {
		toast.show({ title, description: \`\${selected.length} selected\`, tone: 'success' });
		setSelected([]);
	};

	return (
		<ThemeProvider>
			<Page>
				<Inline grow wrap={false} align="stretch" gap="none">
					<Sidebar aria-label="Panel">
						<SidebarHeader>
							<Text variant="title">Oakwood Panel</Text>
						</SidebarHeader>
						<SidebarSection>
							<SidebarItem icon={LayoutDashboard} label="Dashboard" href="#dashboard" isCurrent />
							<SidebarItem icon={ChartNoAxesColumn} label="Statistics" href="#statistics" />
						</SidebarSection>
						<SidebarSection title="Moderation">
							<SidebarItem icon={Users} label="Players">
								<SidebarSubItem label="Everyone" href="#players" />
								<SidebarSubItem label="Applications" href="#applications" />
							</SidebarItem>
							<SidebarItem
								icon={Ticket}
								label="Tickets"
								href="#tickets"
								meta={<Badge tone="warning">3</Badge>}
							/>
							<SidebarItem icon={Ban} label="Bans" href="#bans" />
						</SidebarSection>
					</Sidebar>
					<Stack grow gap="none">
						<NavBar>
							<Container size="full">
								<Inline justify="between" wrap={false}>
									<SidebarButton />
									<Show from="sm">
										<Breadcrumbs items={path} />
									</Show>
									<Inline gap="xs" wrap={false}>
										<IconButton icon={Bell} aria-label="Notifications" href="#notifications" />
										<Menu
											placement="bottom end"
											trigger={
												<Button variant="ghost" size="sm">
													<Avatar name="Robin Vale" size={32} />
													Robin
												</Button>
											}
											items={[
												{
													id: 'settings',
													label: 'Settings',
													icon: Settings,
													href: '#settings',
												},
												{ type: 'separator' },
												{ id: 'logout', label: 'Log out', icon: LogOut },
											]}
										/>
									</Inline>
								</Inline>
							</Container>
						</NavBar>
						<PageContent>
							<Section spacing="md" aria-labelledby="dashboard-title">
								<Container size="full">
									<Stack gap="lg">
										<Text variant="h1" id="dashboard-title">
											Dashboard
										</Text>
										<Grid columns={{ base: 1, sm: 2, lg: 4 }}>
											<Surface>
												<Stat label="Players online" value="184" icon={Users}>
													<Text variant="body-sm">of 300 slots</Text>
												</Stat>
											</Surface>
											<Surface>
												<Stat label="New accounts" value="42" icon={UserPlus}>
													<Text variant="body-sm">12% more than last week</Text>
												</Stat>
											</Surface>
											<Surface>
												<Stat label="Open tickets" value="3" icon={Ticket}>
													<Text variant="body-sm">2 fewer than yesterday</Text>
												</Stat>
											</Surface>
											<Surface>
												<Stat label="Bans this week" value="5" icon={Ban}>
													<Text variant="body-sm">1 appeal is waiting</Text>
												</Stat>
											</Surface>
										</Grid>
										<Grid columns={{ base: 1, lg: 3 }}>
											<GridItem span={{ lg: 2 }}>
												<Surface>
													<Stack>
														<Inline justify="between">
															<Text variant="title" as="h2">
																Players
															</Text>
															<Inline>
																<SearchField
																	aria-label="Search players"
																	placeholder="Search players"
																	value={search}
																	onChange={setSearch}
																/>
															</Inline>
														</Inline>
														<Table
															aria-label="Players"
															bordered={false}
															minWidth={40}
															columns={[
																{ id: 'name', header: 'Player' },
																{ id: 'faction', header: 'Faction' },
																{ id: 'level', header: 'Level', align: 'end' },
																{ id: 'status', header: 'Status' },
																{ id: 'actions', header: 'Actions', align: 'end' },
															]}
															rows={found}
															renderCell={(player, column) => {
																if (column === 'name') return player.name;
																if (column === 'faction') return player.faction;
																if (column === 'level') return player.level;
																if (column === 'status') {
																	return (
																		<Badge
																			tone={
																				player.isOnline ? 'success' : 'neutral'
																			}
																		>
																			{player.isOnline ? 'Online' : 'Offline'}
																		</Badge>
																	);
																}

																return (
																	<Menu
																		placement="bottom end"
																		trigger={
																			<IconButton
																				icon={Ellipsis}
																				size="sm"
																				aria-label={\`Actions for \${player.name}\`}
																			/>
																		}
																		items={[
																			{ id: 'open', label: 'Open profile' },
																			{
																				id: 'ban',
																				label: 'Ban',
																				icon: Ban,
																				tone: 'danger',
																			},
																		]}
																	/>
																);
															}}
															emptyState="No player has that name"
															selectionMode="multiple"
															selectedKeys={selected}
															onSelectionChange={setSelected}
														/>
													</Stack>
												</Surface>
											</GridItem>
											<Stack gap="lg">
												<Surface>
													<Stack>
														<Text variant="title" as="h2">
															Open tickets
														</Text>
														{tickets.map((ticket) => (
															<Stack key={ticket.id} gap="2xs">
																<Link href={\`#ticket-\${ticket.id}\`} tone="ink">
																	{ticket.title}
																</Link>
																<Text variant="caption">{ticket.from}</Text>
															</Stack>
														))}
													</Stack>
												</Surface>
												<Surface>
													<Stack>
														<Text variant="title" as="h2">
															Server
														</Text>
														<ProgressBar label="Memory" value={62} showValue />
														<DescriptionList>
															<DescriptionItem label="Status">
																<Badge tone="success" dot>
																	Running
																</Badge>
															</DescriptionItem>
															<DescriptionItem label="Version">2.4.1</DescriptionItem>
															<DescriptionItem label="Next restart">
																04:00
															</DescriptionItem>
														</DescriptionList>
													</Stack>
												</Surface>
											</Stack>
										</Grid>
									</Stack>
								</Container>
							</Section>
						</PageContent>
						<Footer>
							<Container size="full">
								<Inline justify="between">
									<Text variant="body-sm">Oakwood Panel 2.4.1</Text>
									<Link href="#help" tone="ink" isStandalone>
										Help
									</Link>
								</Inline>
							</Container>
						</Footer>
					</Stack>
				</Inline>
				<ActionBar selectedCount={selected.length} onClearSelection={() => setSelected([])}>
					<IconButton
						icon={MessageSquare}
						size="sm"
						aria-label="Send a message"
						onPress={() => handleAction('Message sent')}
					/>
					<IconButton icon={Ban} size="sm" aria-label="Ban" onPress={() => handleAction('Players banned')} />
				</ActionBar>
			</Page>
			<ToastRegion />
		</ThemeProvider>
	);
}
`;export{e as default};