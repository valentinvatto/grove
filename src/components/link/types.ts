import type { ReactNode } from 'react';
import type { PressEvent } from 'react-aria-components';

export type LinkProps = {
	href: string;
	/** Opens a new tab, and says so with an icon and to screen readers. */
	isExternal?: boolean;
	tone?: 'primary' | 'ink';
	/** For a link on its own rather than inside a sentence: bold, with a full touch target. */
	isStandalone?: boolean;
	isDisabled?: boolean;
	onPress?: (event: PressEvent) => void;
	children: ReactNode;
};
