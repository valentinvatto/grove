export type AvatarProps = {
	src?: string;
	/** What the picture shows. Leave it out when the name is written beside it. */
	alt?: string;
	/** Gives the initials shown without a picture. */
	name?: string;
	/** In px. */
	size?: 32 | 40 | 48 | 64 | 96;
	shape?: 'circle' | 'square';
};
