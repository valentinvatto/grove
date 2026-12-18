import type { ReactNode } from 'react';
import { Text } from 'react-aria-components';

/** The hint of a checkbox, radio or switch, lined up with its label. */
export function ChoiceDescription({ children, isWide = false }: { children?: ReactNode; isWide?: boolean }) {
	if (!children) return null;

	return (
		<Text slot="description" className={`text-caption text-ink-muted ${isWide ? 'ps-15' : 'ps-9'}`}>
			{children}
		</Text>
	);
}
