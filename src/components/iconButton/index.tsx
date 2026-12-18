import { Button, Link, ToggleButton } from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { Spinner } from '../spinner';

// Libs
import { classNames } from '../../lib/classNames';
import { buttonClasses } from '../../lib/buttonStyles';
import { renderLoadingButton } from '../../lib/loadingButton';

// Types
import type { IconButtonProps } from './types';

export type { IconButtonProps, IconButtonSize } from './types';

// Constants
const SIZE = { sm: 'size-control-sm', md: 'size-control-md', lg: 'size-control-lg' };

export function IconButton({
	icon,
	'aria-label': ariaLabel,
	variant = 'ghost',
	size = 'md',
	isLoading = false,
	isDisabled,
	href,
	target,
	onPress,
	isSelected,
	defaultSelected,
	onSelectedChange,
	selectedIcon,
}: IconButtonProps) {
	const iconSize = size === 'sm' ? 20 : 24;
	const isToggle = isSelected !== undefined || defaultSelected !== undefined || onSelectedChange !== undefined;
	const className = classNames(buttonClasses(variant), SIZE[size]);

	if (href !== undefined && !isLoading) {
		return (
			<Link
				aria-label={ariaLabel}
				href={href}
				target={target}
				isDisabled={isDisabled}
				onPress={onPress}
				className={className}
			>
				<Icon icon={icon} size={iconSize} />
			</Link>
		);
	}

	if (isToggle && !isLoading) {
		return (
			<ToggleButton
				aria-label={ariaLabel}
				isDisabled={isDisabled}
				onPress={onPress}
				isSelected={isSelected}
				defaultSelected={defaultSelected}
				onChange={onSelectedChange}
				className={({ isSelected: isOn }) => classNames(buttonClasses(variant, isOn), SIZE[size])}
			>
				{(state) => (
					<span className={classNames('inline-flex', state.isSelected && selectedIcon && '*:fill-current')}>
						<Icon icon={state.isSelected && selectedIcon ? selectedIcon : icon} size={iconSize} />
					</span>
				)}
			</ToggleButton>
		);
	}

	return (
		<Button
			aria-label={ariaLabel}
			isPending={isLoading}
			isDisabled={isDisabled}
			onPress={onPress}
			className={className}
			render={isLoading ? renderLoadingButton : undefined}
		>
			{isLoading ? <Spinner size={iconSize} tone="current" label={null} /> : <Icon icon={icon} size={iconSize} />}
		</Button>
	);
}
