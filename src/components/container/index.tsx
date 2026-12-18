import type { ContainerProps } from './types';

export type { ContainerProps, ContainerSize } from './types';

export function Container({ size = 'content', as: Element = 'div', children }: ContainerProps) {
	return <Element className={`gr-container gr-container--${size}`}>{children}</Element>;
}
