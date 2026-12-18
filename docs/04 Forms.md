# 04 · Forms

Back to [Start here](Start%20here.md) · Previous: [03 Space and layout](03%20Space%20and%20layout.md)

A form is a `Stack` that is a `form`, with fields in it.

```tsx
import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Select } from '@valentinvatto/grove/select';
import { Checkbox } from '@valentinvatto/grove/checkbox';
import { TextField } from '@valentinvatto/grove/textField';

const regions = [
	{ id: 'eu', label: 'Europe' },
	{ id: 'na', label: 'North America' },
];

export function AddServer() {
	const [name, setName] = useState('');
	const [wasSent, setWasSent] = useState(false);
	const isTooShort = wasSent && name.trim().length < 3;

	function handleSubmit(event: SyntheticEvent) {
		event.preventDefault();
		setWasSent(true);
	}

	return (
		<form onSubmit={handleSubmit}>
			<Stack gap="lg" align="stretch">
				<TextField
					label="Server name"
					description="This is what players see in the list."
					value={name}
					onChange={setName}
					isInvalid={isTooShort}
					errorMessage="Use at least 3 characters."
				/>
				<Select label="Region" items={regions} placeholder="Choose one" name="region" />
				<Checkbox name="rules">I have read the rules</Checkbox>
				<Button type="submit" fullWidth>
					Add the server
				</Button>
			</Stack>
		</form>
	);
}
```

`onChange` gives you the new value itself, so `onChange={setName}` is all it takes.

## Which field?

| You ask for | Use |
| --- | --- |
| a word or a line | `TextField` |
| a story | `TextArea` |
| something to look for | `SearchField` |
| a number | `NumberField`, or `Slider` when it doesn't have to be exact |
| one of 2 to 5 | `RadioGroup`, so people see every choice |
| one of many | `Select` |
| several of a few | `CheckboxGroup`, or `TagGroup` for filters |
| yes or no, with a Save button | `Checkbox` |
| yes or no, right away | `Switch` |

## Be kind

- **Always give a `label`.** Is there really no room? Use `aria-label`: it's invisible, and screen
  readers still say it. TypeScript won't let you forget both.
- **Say how to fix it.** "Use at least 3 characters" helps; "Invalid name" doesn't.
- **Wait with the red.** Show what's wrong after people press the button, not while they're still typing.
- **Mark what's optional** with `isOptional`, rather than a star on everything else.
- **While you're saving**, put `isLoading` on the button. It keeps its size and can't be pressed twice.

Next: [05 Dialogs, menus and messages](05%20Dialogs%2C%20menus%20and%20messages.md)
