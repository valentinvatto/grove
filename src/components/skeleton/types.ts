export type SkeletonProps = {
	/** The shape of what is loading. */
	variant?: 'text' | 'rect' | 'circle';
	/** Lines of a `text`. The last one is shorter, as in a paragraph. */
	lines?: number;
	/** The share of its parent's width a `rect` takes. */
	width?: 'full' | '1/2' | '1/3' | '2/3' | '3/4';
	/** The height of a `rect`: 16, 48, 96 or 192 px. */
	height?: 'sm' | 'md' | 'lg' | 'xl';
	/** The size of a `circle`, in px. */
	size?: 24 | 32 | 40 | 48 | 64 | 96;
};
