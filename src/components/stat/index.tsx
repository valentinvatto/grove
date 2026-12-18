import { Icon } from '../icon';
import type { StatProps } from './types';

export type { StatProps } from './types';

export function Stat({ label, value, icon, children }: StatProps) {
	return (
		<div className="flex min-w-0 flex-col gap-2">
			<div className="flex items-center justify-between gap-2 text-ink-muted">
				<p className="text-label font-bold wrap-anywhere">{label}</p>
				{icon && <Icon icon={icon} />}
			</div>
			<p className="font-display text-h2 font-extrabold wrap-anywhere text-ink tabular-nums">{value}</p>
			{children}
		</div>
	);
}
