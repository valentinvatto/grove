import { Icon } from '../icon';
import type { BadgeProps } from './types';
import { classNames } from '../../lib/classNames';

export type { BadgeProps } from './types';

// Constants
const LOOK = {
	soft: {
		neutral: 'border-edge bg-raised text-ink-soft',
		primary: 'border-transparent bg-primary-soft text-primary-text',
		info: 'border-transparent bg-info-soft text-info',
		success: 'border-transparent bg-success-soft text-success',
		warning: 'border-transparent bg-warning-soft text-warning',
		danger: 'border-transparent bg-danger-soft text-danger',
	},
	solid: {
		neutral: 'border-transparent bg-ink-soft text-on-status',
		primary: 'border-transparent bg-primary text-on-primary',
		info: 'border-transparent bg-info text-on-status',
		success: 'border-transparent bg-success text-on-status',
		warning: 'border-transparent bg-warning text-on-status',
		danger: 'border-transparent bg-danger text-on-status',
	},
	outline: {
		neutral: 'border-edge-strong text-ink',
		primary: 'border-primary-text text-primary-text',
		info: 'border-info text-info',
		success: 'border-success text-success',
		warning: 'border-warning text-warning',
		danger: 'border-danger text-danger',
	},
};

/** A small label for a status or a category. To press or pick one, use `TagGroup`. */
export function Badge({ tone = 'neutral', variant = 'soft', icon, dot = false, children }: BadgeProps) {
	return (
		<span
			className={classNames(
				'gr-badge inline-flex h-7 items-center gap-2 rounded-pill border pe-3 text-caption font-bold whitespace-nowrap',
				icon || dot ? 'ps-2' : 'ps-3',
				LOOK[variant][tone]
			)}
		>
			{dot && <span className="gr-badge__dot" />}
			{icon && <Icon icon={icon} size={16} />}
			{children}
		</span>
	);
}
