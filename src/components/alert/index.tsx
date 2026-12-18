import { useRef } from 'react';
import { X } from 'lucide-react';
import { Icon } from '../icon';
import { TONES } from '../../lib/tones';
import type { AlertProps } from './types';
import { IconButton } from '../iconButton';

export type { AlertProps } from './types';

// Constants
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex="0"]';

/** A message that stays in the page or form it is about. For a brief one, use `toast`. */
export function Alert({ tone = 'info', title, children, action, onDismiss, icon }: AlertProps) {
	// State
	const rootRef = useRef<HTMLDivElement>(null);

	// Handlers
	const handleDismiss = () => {
		const previous = rootRef.current && findPreviousFocusable(rootRef.current);
		onDismiss?.();
		previous?.focus();
	};

	return (
		<div
			ref={rootRef}
			role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
			className={`gr-alert gr-alert--${tone}`}
		>
			<span className={`inline-flex ${TONES[tone].text}`}>
				<Icon icon={icon ?? TONES[tone].icon} size={24} />
			</span>
			<div className="gr-alert__content">
				<div className="flex min-w-0 flex-1 flex-col gap-1">
					{title && <p className="text-label font-bold text-ink">{title}</p>}
					{children && <div className="text-body-sm text-ink-soft">{children}</div>}
				</div>
				{action && <div className="shrink-0">{action}</div>}
			</div>
			{onDismiss && (
				<div className="-my-2 -me-2 shrink-0">
					<IconButton icon={X} size="sm" aria-label="Dismiss" onPress={handleDismiss} />
				</div>
			)}
		</div>
	);
}

// Internals
/** Where the focus goes when the alert and its button are gone: the last control before it. */
function findPreviousFocusable(alert: HTMLElement): HTMLElement | undefined {
	return [...document.querySelectorAll<HTMLElement>(FOCUSABLE)]
		.filter((element) => element.compareDocumentPosition(alert) === Node.DOCUMENT_POSITION_FOLLOWING)
		.at(-1);
}
