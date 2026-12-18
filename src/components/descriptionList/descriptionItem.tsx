import type { DescriptionItemProps } from './types';

export function DescriptionItem({ label, children }: DescriptionItemProps) {
	return (
		<div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-body-sm">
			<dt className="text-ink-muted">{label}</dt>
			<dd className="min-w-0 font-bold wrap-anywhere text-ink">{children}</dd>
		</div>
	);
}
