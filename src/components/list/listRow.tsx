import type { ListRowProps } from './types';
import { classNames } from '../../lib/classNames';
import { PressableTitle } from '../../lib/pressableTitle';

/** One thing in a `List`. */
export function ListRow({
	media,
	title,
	description,
	meta,
	actions,
	href,
	onPress,
	isSelected = false,
	isDisabled = false,
}: ListRowProps) {
	return (
		<li
			aria-current={isSelected || undefined}
			className={classNames(
				'gr-pressable gr-row',
				isSelected && 'gr-pressable--selected gr-row--selected',
				isDisabled && 'gr-row--disabled'
			)}
		>
			{media && <div className="gr-row__media *:size-full *:rounded-none *:border-0">{media}</div>}
			<div className="min-w-0 flex-1">
				<p title={title} className="gr-row__title">
					<PressableTitle title={title} href={href} onPress={onPress} isDisabled={isDisabled} />
					{isDisabled && <span className="sr-only"> (unavailable)</span>}
				</p>
				{description && <p className="gr-row__description">{description}</p>}
			</div>
			{meta && <div className="gr-row__meta">{meta}</div>}
			{actions && <div className="gr-pressable__actions flex shrink-0 gap-2">{actions}</div>}
		</li>
	);
}
