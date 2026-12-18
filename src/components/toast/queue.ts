import { UNSTABLE_ToastQueue as ToastQueue } from 'react-aria-components';
import type { ToastOptions } from './types';

// Constants
const VISIBLE = 3;
const TIMEOUT = 6000;
const TIMEOUT_WITH_ACTION = 10_000; // Long enough to read it, decide and reach the button
const LEAVE_MS = 220; // The same as the slide out in style.css

/** Shows, dismisses and clears toasts from anywhere. `ToastRegion` draws them. */
export const toast = {
	/** Returns the toast's id, for `dismiss`. */
	show(options: ToastOptions): string {
		return toastQueue.add(options, { timeout: readTimeout(options) });
	},
	dismiss(id: string): void {
		toastQueue.close(id);
	},
	clear(): void {
		toastQueue.clear();
	},
};

// Internals
/** React Aria drops a closed toast at once. This one marks it as leaving first, so it can slide out. */
class LeavingToastQueue extends ToastQueue<ToastOptions> {
	private leaving = new Set<string>();
	private listeners = new Set<() => void>();

	override close(key: string): void {
		if (this.leaving.has(key)) return;
		this.leaving.add(key);
		this.notify();
		setTimeout(() => {
			this.leaving.delete(key);
			super.close(key);
		}, LEAVE_MS);
	}

	isLeaving(key: string): boolean {
		return this.leaving.has(key);
	}

	subscribeToLeaving = (listener: () => void) => {
		this.listeners.add(listener);

		return () => {
			this.listeners.delete(listener);
		};
	};

	private notify(): void {
		for (const listener of this.listeners) listener();
	}
}

/** For `ToastRegion` only. Apps use `toast`. */
export const toastQueue = new LeavingToastQueue({ maxVisibleToasts: VISIBLE });

function readTimeout({ tone, action, timeout = tone === 'danger' ? 0 : TIMEOUT }: ToastOptions): number | undefined {
	if (timeout === 0) return undefined;

	return action ? Math.max(timeout, TIMEOUT_WITH_ACTION) : timeout;
}
