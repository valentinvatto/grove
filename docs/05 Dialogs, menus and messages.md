# 05 · Dialogs, menus and messages

Back to [Start here](Start%20here.md) · Previous: [04 Forms](04%20Forms.md)

Everything that pops up, from the quietest to the loudest. Take the quietest one that does the job.

| Use | For |
| --- | --- |
| `Tooltip` | a hint about an icon. Phones never show it, so never put something important in it |
| `Popover` | a few extra details or settings, next to what opened them |
| `Menu` | a list of things to do |
| `Sheet` | filters or a list of choices, from the side or the bottom |
| `Dialog` | a small task that needs all the attention |
| `ConfirmDialog` | "Are you sure?" |
| `Alert` | news that stays in the page |
| `toast` | news that goes away by itself |

## A menu

```tsx
import { Copy, Ellipsis, Trash2 } from 'lucide-react';
import { Menu } from '@valentinvatto/grove/menu';
import { IconButton } from '@valentinvatto/grove/iconButton';

export function ServerMenu({ onAction }: { onAction: (id: string) => void }) {
	return (
		<Menu
			trigger={<IconButton icon={Ellipsis} aria-label="Server options" variant="ghost" />}
			onAction={onAction}
			items={[
				{ id: 'copy', label: 'Copy the address', icon: Copy },
				{ type: 'separator' },
				{ id: 'delete', label: 'Delete', icon: Trash2, tone: 'danger' },
			]}
		/>
	);
}
```

## Are you sure?

You keep whether it's open, and the dialog tells you when it wants to close.

```tsx
import { useState } from 'react';
import { Button } from '@valentinvatto/grove/button';
import { toast } from '@valentinvatto/grove/toast';
import { ConfirmDialog } from '@valentinvatto/grove/confirmDialog';

export function DeleteServer() {
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<Button variant="danger" onPress={() => setOpen(true)}>
				Delete the server
			</Button>
			<ConfirmDialog
				isOpen={isOpen}
				onOpenChange={setOpen}
				tone="danger"
				title="Delete Grove Street RP?"
				description="Its page and its reviews go too. This cannot be undone."
				confirmLabel="Delete the server"
				onConfirm={() => toast.show({ title: 'Server deleted' })}
			/>
		</>
	);
}
```

Name the button after what it does. "Delete the server" can't be misread; "OK" can.

## Toasts

Place `ToastRegion` **once**, inside `ThemeProvider`:

```tsx
import type { ReactNode } from 'react';
import { ThemeProvider } from '@valentinvatto/grove';
import { ToastRegion } from '@valentinvatto/grove/toast';

export function Root({ children }: { children: ReactNode }) {
	return (
		<ThemeProvider>
			{children}
			<ToastRegion />
		</ThemeProvider>
	);
}
```

Then call `toast.show` from anywhere, also outside a component:

```ts
import { toast } from '@valentinvatto/grove/toast';

toast.show({ title: 'Saved', tone: 'success' });
toast.show({ title: 'Could not save', description: 'Check your connection.', tone: 'danger' });
```

A toast leaves after 6 seconds. A `danger` one stays until it's closed, because people have to be able to
read what went wrong.

## Good to know

- **Focus takes care of itself.** It goes into a dialog when it opens, and back to the button when it
  closes. Escape works everywhere.
- **Must it be answered?** `isDismissable={false}` on a `Dialog` ignores a press next to it and Escape. Use
  it rarely.

Next: [06 Your own colours](06%20Your%20own%20colours.md)
