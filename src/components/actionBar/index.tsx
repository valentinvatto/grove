import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Toolbar } from 'react-aria-components';
import { Divider } from '../divider';
import { IconButton } from '../iconButton';
import type { ActionBarProps } from './types';
import type { FocusEvent, KeyboardEvent } from 'react';

export type { ActionBarProps } from './types';

export function ActionBar({
	selectedCount,
	onClearSelection,
	children,
	formatCount = (count) => `${count} selected`,
	'aria-label': ariaLabel = 'Selection',
}: ActionBarProps) {
	// State
	const cameFrom = useRef<HTMLElement>(null); // What had the focus before the bar
	const isOpen = selectedCount > 0;

	// Effects
	// The bar goes with the focus in it, so a keyboard would start again at the top of the page
	useEffect(() => {
		if (isOpen) return;
		if (document.activeElement === document.body) cameFrom.current?.focus();
		cameFrom.current = null;
	}, [isOpen]);

	// Handlers
	const handleFocus = (event: FocusEvent<HTMLElement>) => {
		const previous = event.relatedTarget;
		if (previous instanceof HTMLElement && !event.currentTarget.contains(previous)) cameFrom.current = previous;
	};
	const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		// A menu opened from the bar keeps its own Escape
		if (event.key !== 'Escape' || !event.currentTarget.contains(event.target as Node)) return;
		onClearSelection();
	};

	if (!isOpen) return null;

	return (
		<div role="presentation" className="gr-action-bar" onFocus={handleFocus} onKeyDown={handleKeyDown}>
			<Toolbar aria-label={ariaLabel} className="gr-action-bar__bar gr-appear">
				<span role="status" className="px-3 text-label font-bold text-ink tabular-nums">
					{formatCount(selectedCount)}
				</span>
				<Divider orientation="vertical" />
				{children}
				<Divider orientation="vertical" />
				<IconButton icon={X} size="sm" aria-label="Clear selection" onPress={onClearSelection} />
			</Toolbar>
		</div>
	);
}
