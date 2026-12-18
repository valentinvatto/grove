import { X } from 'lucide-react';
import { Text } from '../components/text';
import { IconButton } from '../components/iconButton';

type OverlayHeaderProps = {
	title: string;
	titleId: string;
	isTitleHidden?: boolean;
	description?: string;
	descriptionId?: string;
	/** Draws the close button when given. */
	onClose?: () => void;
};

/** The top of a dialog or a sheet: its title, its description and the close button. */
export function OverlayHeader({
	title,
	titleId,
	isTitleHidden = false,
	description,
	descriptionId,
	onClose,
}: OverlayHeaderProps) {
	return (
		<div className="gr-overlay__header">
			<div className="flex min-w-0 flex-col gap-2">
				<div className={isTitleHidden ? 'sr-only' : undefined}>
					<Text as="h2" variant="h3" id={titleId}>
						{title}
					</Text>
				</div>
				{description && (
					<Text variant="body-sm" id={descriptionId}>
						{description}
					</Text>
				)}
			</div>
			{onClose && (
				<div className="gr-overlay__close">
					<IconButton icon={X} aria-label="Close" onPress={onClose} />
				</div>
			)}
		</div>
	);
}
