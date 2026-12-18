import { X } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import {
	Text,
	UNSTABLE_Toast as AriaToast,
	UNSTABLE_ToastContent as ToastContent,
	UNSTABLE_ToastRegion as AriaToastRegion,
} from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { Button } from '../button';
import { IconButton } from '../iconButton';

// Libs
import { toastQueue } from './queue';
import { TONES } from '../../lib/tones';

// Types
import type { ToastOptions } from './types';
import type { QueuedToast } from 'react-aria-components';

export { toast } from './queue';
export type { ToastOptions } from './types';

/** Where toasts appear. Place it once, inside `ThemeProvider`, then call `toast.show` anywhere. */
export function ToastRegion() {
	return (
		<AriaToastRegion queue={toastQueue} aria-label="Notifications" className="gr-toasts">
			{({ toast }) => <ToastCard toast={toast} />}
		</AriaToastRegion>
	);
}

// Internals
function ToastCard({ toast }: { toast: QueuedToast<ToastOptions> }) {
	// State
	const isLeaving = useSyncExternalStore(
		toastQueue.subscribeToLeaving,
		() => toastQueue.isLeaving(toast.key),
		() => false
	);

	// Derived values
	const { title, description, tone = 'neutral', icon, action } = toast.content;

	// Handlers
	const handleClose = () => toastQueue.close(toast.key);
	const handleAction = () => {
		action?.onPress();
		handleClose();
	};

	return (
		<AriaToast toast={toast} data-leaving={isLeaving || undefined} className="gr-toast">
			<span className={`inline-flex self-center ${TONES[tone].text}`}>
				<Icon icon={icon ?? TONES[tone].icon} size={24} />
			</span>
			<span className="w-px self-stretch bg-edge" />
			<div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
				{/* Only a failure may interrupt what a screen reader is saying */}
				<ToastContent
					role={tone === 'danger' ? 'alert' : 'status'}
					className="flex min-w-32 flex-1 flex-col gap-1"
				>
					<Text slot="title" className="text-label font-bold text-ink">
						{title}
					</Text>
					{description && (
						<Text slot="description" className="text-body-sm text-ink-soft">
							{description}
						</Text>
					)}
				</ToastContent>
				{action && (
					<Button variant="outlined" size="sm" onPress={handleAction}>
						{action.label}
					</Button>
				)}
			</div>
			<div className="-my-2 -me-2 self-center">
				<IconButton icon={X} size="sm" aria-label="Dismiss" onPress={handleClose} />
			</div>
		</AriaToast>
	);
}
