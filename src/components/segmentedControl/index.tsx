import { RadioButton, RadioField, RadioGroup } from 'react-aria-components';
import { Icon } from '../icon';
import { classNames } from '../../lib/classNames';
import type { SegmentedControlProps } from './types';

export type { SegmentedControlItem, SegmentedControlProps } from './types';

export function SegmentedControl({
	'aria-label': ariaLabel,
	items,
	value,
	defaultValue = items[0]?.id,
	onChange,
	fullWidth = false,
	size = 'md',
	isDisabled,
}: SegmentedControlProps) {
	// One option is always chosen, so to screen readers this is a radio group, not a row of toggles
	return (
		<RadioGroup
			aria-label={ariaLabel}
			value={value}
			defaultValue={defaultValue}
			onChange={onChange}
			isDisabled={isDisabled}
			orientation="horizontal"
			className={classNames('gr-segments', `gr-segments--${size}`, fullWidth && 'gr-segments--full')}
		>
			{items.map((item) => (
				<RadioField key={item.id} value={item.id} className="gr-segments__field">
					<RadioButton className="gr-segments__item">
						{item.icon && <Icon icon={item.icon} />}
						{item.label}
					</RadioButton>
				</RadioField>
			))}
		</RadioGroup>
	);
}
