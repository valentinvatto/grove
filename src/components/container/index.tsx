import type { ContainerProps } from './types';

export type { ContainerProps, ContainerSize } from './types';

/** Centres content at a readable width, with a side gutter that grows with the screen. */
export function Container({ size = 'content', as: Element = 'div', children }: ContainerProps) {
	return <Element className={`gr-container gr-container--${size}`}>{children}</Element>;
}
