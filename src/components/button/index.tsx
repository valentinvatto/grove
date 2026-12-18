import { Button as AriaButton, Link } from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { Spinner } from '../spinner';

// Libs
import { classNames } from '../../lib/classNames';
import { buttonClasses } from '../../lib/buttonStyles';
import { renderLoadingButton } from '../../lib/loadingButton';

// Types
import type { ButtonProps } from './types';

export type { ButtonProps, ButtonSize, ButtonVariant } from './types';

// Constants
const SIZE = {
	sm: 'min-h-control-sm px-4 text-body-sm',
	md: 'min-h-control-md min-w-24 px-6 text-label',
	lg: 'min-h-control-lg px-8 text-label',
};

/** Triggers an action, or navigates when it has an `href`. */
export function Button({
	variant = 'primary',
	size = 'md',
	startIcon,
	endIcon,
	isLoading = false,
	isDisabled,
	fullWidth = false,
	href,
	target,
	type = 'button',
	autoFocus,
	onPress,
	children,
}: ButtonProps) {
	const iconSize = size === 'lg' ? 24 : 20;
	const className = classNames(
		buttonClasses(variant),
		SIZE[size],
		'font-text font-bold',
		fullWidth ? 'w-full text-center' : 'whitespace-nowrap'
	);
	const content = (
		<>
			{/* Invisible rather than removed: it keeps the width, and the name for screen readers */}
			<span className={classNames('inline-flex items-center justify-center gap-2', isLoading && 'opacity-0')}>
				{startIcon && <Icon icon={startIcon} size={iconSize} />}
				{children}
				{endIcon && <Icon icon={endIcon} size={iconSize} />}
			</span>
			{isLoading && (
				<span className="absolute inset-0 grid place-items-center">
					<Spinner size={20} tone="current" label={null} />
				</span>
			)}
		</>
	);

	if (href !== undefined && !isLoading) {
		return (
			<Link
				href={href}
				target={target}
				isDisabled={isDisabled}
				autoFocus={autoFocus}
				onPress={onPress}
				className={className}
			>
				{content}
			</Link>
		);
	}

	return (
		<AriaButton
			type={type}
			isPending={isLoading}
			isDisabled={isDisabled}
			autoFocus={autoFocus}
			onPress={onPress}
			className={className}
			render={isLoading ? renderLoadingButton : undefined}
		>
			{content}
		</AriaButton>
	);
}
