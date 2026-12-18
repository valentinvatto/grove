import { Icon } from '../icon';
import { Text } from '../text';
import type { EmptyStateProps } from './types';

export type { EmptyStateProps } from './types';

/** Says why there is nothing here, and what to do about it. */
export function EmptyState({ icon, title, description, action, tone = 'neutral', headingLevel = 2 }: EmptyStateProps) {
	return (
		<div className="flex flex-col items-center gap-4 px-6 py-12 text-center md:py-16">
			<span
				className={`inline-grid size-16 place-items-center rounded-pill border border-edge bg-raised ${
					tone === 'danger' ? 'text-danger' : 'text-ink-soft'
				}`}
			>
				<Icon icon={icon} size={32} />
			</span>
			<div className="flex max-w-md flex-col gap-2 text-balance">
				<Text variant="h3" as={`h${headingLevel}`}>
					{title}
				</Text>
				{description && <Text>{description}</Text>}
			</div>
			{action && <div className="pt-2">{action}</div>}
		</div>
	);
}
