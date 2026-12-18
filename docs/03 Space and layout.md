# 03 · Space and layout

Back to [Start here](Start%20here.md) · Previous: [02 Your first page](02%20Your%20first%20page.md)

Components in Grove have no space around them. *You* decide the space, by choosing what they stand in.
That sounds strict, but it's what keeps a page even: there's one place to look when something is too
close.

## Four ways to put things together

| Use | When things should be |
| --- | --- |
| `Stack` | under each other |
| `Inline` | next to each other, moving to the next line when there's no room |
| `Grid` | in columns |
| `Surface` | in a box with a background |

```tsx
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Badge } from '@valentinvatto/grove/badge';
import { Inline } from '@valentinvatto/grove/inline';
import { Surface } from '@valentinvatto/grove/surface';

export function ServerSummary() {
	return (
		<Surface bordered>
			<Stack gap="sm">
				<Inline gap="sm">
					<Text variant="title">Grove Street RP</Text>
					<Badge>Roleplay</Badge>
				</Inline>
				<Text>64 people are playing right now.</Text>
			</Stack>
		</Surface>
	);
}
```

## The sizes of space

`gap` takes a name, not a number, so space is the same everywhere:

| Name | Space | Good for |
| --- | --- | --- |
| `2xs`, `xs` | 4, 8 px | a title and the line that belongs to it |
| `sm`, `md` | 12, 16 px | buttons in a row, things in a card |
| `lg`, `xl` | 24, 32 px | fields in a form, cards in a grid |
| `2xl` and up | 48 px and more | parts of a page |

Not sure between two? Take the bigger one. Grove likes room.

## More space on a bigger screen

Give one value per width. Each one counts from that width and up:

```tsx
import { Card } from '@valentinvatto/grove/card';
import { Grid } from '@valentinvatto/grove/grid';

export function Tools() {
	return (
		<Grid columns={{ base: 1, sm: 2, md: 3 }} gap={{ base: 'md', md: 'xl' }}>
			<Card title="Map" description="Every stash on one map." />
			<Card title="Garage" description="Keep track of your cars." />
			<Card title="Radio" description="All the stations." />
		</Grid>
	);
}
```

`base` is a phone, `sm` starts at 640 px, `md` at 1024, `lg` at 1440 and `xl` at 1920.

Often you don't need that. `minItemWidth="md"` on a `Grid` says "as many columns as fit, but never too
narrow", and that works on every screen at once.

## Good to know

- **Let `Container` hold the width.** `size="text"` is best for something to read, `wide` for a big
  table.
- **Skeletons keep the page still.** While something loads, put a `Skeleton` in its place, so nothing
  jumps when it arrives.
- **Need something Grove can't do?** Your own CSS next to it is fine. Grove's classes start with `gr-`;
  leave those alone, because they can change with any version.

Next: [04 Forms](04%20Forms.md)
