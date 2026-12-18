import type { TitleBarProps } from './types';

export { TitleBarButtons } from './titleBarButtons';
export type { TitleBarButtonsProps, TitleBarProps } from './types';

export function TitleBar({ children }: TitleBarProps) {
	// Tauri moves the window by the attribute, Electron by the stylesheet
	return (
		<div className="gr-title-bar" data-tauri-drag-region>
			{children}
		</div>
	);
}
