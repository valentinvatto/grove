import { ExternalLink } from 'lucide-react';
import { Link as AriaLink } from 'react-aria-components';
import { Icon } from '../icon';
import type { LinkProps } from './types';
import { classNames } from '../../lib/classNames';

export type { LinkProps } from './types';

// Constants
const TONE = { primary: 'text-primary-text', ink: 'text-ink' };

/** Text that navigates. It takes the size of the text around it and is always underlined. */
export function Link({
	href,
	isExternal = false,
	tone = 'primary',
	isStandalone = false,
	isDisabled,
	onPress,
	children,
}: LinkProps) {
	return (
		<AriaLink
			href={href}
			target={isExternal ? '_blank' : undefined}
			rel={isExternal ? 'noopener noreferrer' : undefined}
			isDisabled={isDisabled}
			onPress={onPress}
			className={classNames(
				'gr-link rounded-control transition-colors data-hovered:text-primary-text-hover',
				'data-pressed:text-primary-text-pressed data-disabled:cursor-not-allowed data-disabled:text-ink-disabled',
				TONE[tone],
				isStandalone && 'inline-flex min-h-11 items-center py-2 font-bold'
			)}
		>
			{children}
			{isExternal && (
				<>
					<span className="ms-1 inline-flex align-middle">
						<Icon icon={ExternalLink} size={16} />
					</span>
					<span className="sr-only"> (opens in a new tab)</span>
				</>
			)}
		</AriaLink>
	);
}
