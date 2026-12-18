import type { LucideIcon } from 'lucide-react';
import type { PressEvent } from 'react-aria-components';
import type { ButtonVariant } from '../../lib/buttonStyles';

export type IconButtonSize = 'sm' | 'md' | 'lg';

export type IconButtonProps = {
	icon: LucideIcon;
	/** What it does, for screen readers. */
	'aria-label': string;
	variant?: ButtonVariant;
	size?: IconButtonSize;
	/** Shows a spinner in place of the icon and ignores presses. */
	isLoading?: boolean;
	isDisabled?: boolean;
	/** Renders a link that looks like a button. Such a link is never a toggle. */
	href?: string;
	/** Where the link opens, such as `_blank`. */
	target?: string;
	onPress?: (event: PressEvent) => void;
	/** Any of the three selection props makes it a toggle. */
	isSelected?: boolean;
	defaultSelected?: boolean;
	onSelectedChange?: (selected: boolean) => void;
	/** The icon while selected. It is drawn filled, so the change is more than a colour. */
	selectedIcon?: LucideIcon;
};
