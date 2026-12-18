# 02 · Your first page

Back to [Start here](Start%20here.md) · Previous: [01 Install it](01%20Install%20it.md)

Time for the fun part. Here is a whole page: a header, a title with a button, three cards and a footer.
Copy it, and change the words.

```tsx
import { Plus } from 'lucide-react';
import { Card } from '@valentinvatto/grove/card';
import { Grid } from '@valentinvatto/grove/grid';
import { Page } from '@valentinvatto/grove/page';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Footer } from '@valentinvatto/grove/footer';
import { NavBar } from '@valentinvatto/grove/navBar';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';

const links = [
	{ id: 'home', label: 'Home', href: '/' },
	{ id: 'servers', label: 'Servers', href: '/servers' },
];

const servers = [
	{ id: 'grove', name: 'Grove Street RP', about: 'Slow, serious roleplay.' },
	{ id: 'vinewood', name: 'Vinewood Nights', about: 'Races and car meets.' },
	{ id: 'paleto', name: 'Paleto Life', about: 'Quiet jobs up north.' },
];

export function HomePage() {
	return (
		<Page
			header={<NavBar brand={<Text variant="title">My servers</Text>} items={links} currentId="home" />}
			footer={<Footer links={links} legal="Fan-made. Not affiliated with Rockstar Games." />}
		>
			<Section>
				<Container>
					<Stack gap="xl">
						<Stack gap="md" align="start">
							<Text variant="h1">Find your crew</Text>
							<Text variant="body-lg">A short list of servers worth your evening.</Text>
							<Button size="lg" startIcon={Plus} href="/add">
								Add a server
							</Button>
						</Stack>
						<Grid minItemWidth="md" gap="lg">
							{servers.map(({ id, name, about }) => (
								<Card key={id} title={name} description={about} href={`/servers/${id}`} />
							))}
						</Grid>
					</Stack>
				</Container>
			</Section>
		</Page>
	);
}
```

Make your window narrow: the cards go under each other, and the links move into a menu. You didn't have to
do anything for that.

## What each part does

- **`Page`** is the frame: header on top, footer at the bottom, your content in between.
- **`Section`** is one part of the page, with plenty of space above and below.
- **`Container`** keeps everything in the middle and stops lines from getting too long on a big screen.
- **`Stack`** puts things under each other. **`Grid`** puts them in columns.
- **`Text`** is every piece of text. `variant` picks the size.

Nearly every page you'll make is those six, with something nice inside.

## Good to know

- **One green button per part of the page.** It's the thing you most want people to do. Give the others
  `variant="outlined"` or `variant="ghost"`.
- **Use one `h1` per page,** then `h2` for each part. Screen readers and Google read a page by its titles.
  If a title should *look* smaller, keep its level and change its look:
  `<Text variant="h3" as="h2">`.

Next: [03 Space and layout](03%20Space%20and%20layout.md)
