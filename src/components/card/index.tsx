import { Text } from '../text';
import type { CardProps } from './types';
import { classNames } from '../../lib/classNames';
import { PressableTitle } from '../../lib/pressableTitle';

export type { CardProps } from './types';

// Constants
const MEDIA = '*:aspect-auto *:size-full *:rounded-none *:border-0'; // The card shapes the picture itself
const ASPECT = { '1/1': 'aspect-square', '4/3': 'aspect-4/3', '16/9': 'aspect-16/9' };

/** A block for one thing in a grid: a picture, a title, some text and its actions. */
export function Card({
	media,
	mediaAspect = '1/1',
	title,
	headingLevel = 3,
	description,
	meta,
	actions,
	href,
	onPress,
	isSelected = false,
	isDisabled = false,
}: CardProps) {
	return (
		<article
			className={classNames(
				'gr-pressable flex h-full flex-col gap-4 overflow-hidden p-4',
				isSelected && 'gr-pressable--selected',
				isDisabled && 'gr-card--disabled **:text-ink-disabled'
			)}
		>
			{media && <div className={`gr-card__media ${MEDIA} ${ASPECT[mediaAspect]}`}>{media}</div>}
			<div className="flex flex-1 flex-col gap-2">
				<Text variant="title" as={`h${headingLevel}`} truncate={2}>
					<PressableTitle title={title} href={href} onPress={onPress} isDisabled={isDisabled} />
					{isSelected && <span className="sr-only"> (selected)</span>}
					{isDisabled && <span className="sr-only"> (unavailable)</span>}
				</Text>
				{description && (
					<Text variant="body-sm" truncate={3}>
						{description}
					</Text>
				)}
				{meta && (
					<Text variant="caption" as="div">
						{meta}
					</Text>
				)}
			</div>
			{actions && <div className="gr-pressable__actions flex flex-wrap justify-end gap-3">{actions}</div>}
		</article>
	);
}
