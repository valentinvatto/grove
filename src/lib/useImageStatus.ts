import { useCallback, useState } from 'react';

type Result = { src: string | undefined; status: 'loaded' | 'failed' };

/**
 * Follows one picture from loading to loaded or failed, and starts again when `src` changes. Spread
 * `imageProps` on the `<img>`.
 */
export function useImageStatus(src: string | undefined, onLoad?: () => void, onError?: () => void) {
	// State
	const [result, setResult] = useState<Result | null>(null);

	// A cached or server-rendered picture can finish before React listens for its load event
	const ref = useCallback(
		(image: HTMLImageElement | null) => {
			if (image?.complete && image.naturalWidth > 0) setResult({ src, status: 'loaded' });
		},
		[src]
	);

	return {
		status: result?.src === src && result ? result.status : 'loading',
		imageProps: {
			ref,
			src,
			onLoad: () => {
				setResult({ src, status: 'loaded' });
				onLoad?.();
			},
			onError: () => {
				setResult({ src, status: 'failed' });
				onError?.();
			},
		},
	};
}
