import { Button } from 'react-aria-components';
import { Copy, Minus, Square, X } from 'lucide-react';
import { Icon } from '../icon';
import type { TitleBarButtonsProps } from './types';

export function TitleBarButtons({ onMinimize, onMaximize, onClose, isMaximized = false }: TitleBarButtonsProps) {
	return (
		<div className="gr-title-bar__buttons">
			{onMinimize && (
				<Button aria-label="Minimize" onPress={onMinimize} className="gr-title-bar__button">
					<Icon icon={Minus} size={16} />
				</Button>
			)}
			{onMaximize && (
				<Button
					aria-label={isMaximized ? 'Restore' : 'Maximize'}
					onPress={onMaximize}
					className="gr-title-bar__button"
				>
					<Icon icon={isMaximized ? Copy : Square} size={16} />
				</Button>
			)}
			{onClose && (
				<Button
					aria-label="Close"
					onPress={onClose}
					className="gr-title-bar__button gr-title-bar__button--close"
				>
					<Icon icon={X} size={16} />
				</Button>
			)}
		</div>
	);
}
