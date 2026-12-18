import { User } from 'lucide-react';
import type { AvatarProps } from './types';
import { classNames } from '../../lib/classNames';
import { useImageStatus } from '../../lib/useImageStatus';

export type { AvatarProps } from './types';

/** A small picture of a person or a thing, with its initials when there is none. */
export function Avatar({ src, alt = '', name, size = 40, shape = 'circle' }: AvatarProps) {
	// State
	const { status, imageProps } = useImageStatus(src);

	// Derived values
	const initials = readInitials(name);
	const className = classNames(
		'gr-avatar',
		`gr-avatar--${size}`,
		shape === 'circle' ? 'rounded-pill' : 'rounded-card'
	);

	if (src && status !== 'failed') {
		return (
			<span className={className}>
				<img
					{...imageProps}
					alt={alt}
					decoding="async"
					data-loaded={status === 'loaded' || undefined}
					className="gr-fade-in size-full object-cover"
				/>
			</span>
		);
	}

	return (
		<span
			role={alt ? 'img' : undefined}
			aria-label={alt || undefined}
			aria-hidden={alt ? undefined : true}
			className={`${className} border border-edge`}
		>
			{initials || <User className="size-1/2 text-ink-muted" aria-hidden="true" />}
		</span>
	);
}

// Internals
/** "Grove Street Families" gives "GS". The `u` flag keeps an emoji or a rare letter whole. */
function readInitials(name = ''): string {
	return name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((word) => /^./u.exec(word)?.[0] ?? '')
		.join('')
		.toUpperCase();
}
