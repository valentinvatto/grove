import { Button, Link } from 'react-aria-components';

type PressableTitleProps = { title: string; href?: string; onPress?: () => void; isDisabled?: boolean };

/** The title of a card or row, stretched over all of it when it can be pressed. */
export function PressableTitle({ title, href, onPress, isDisabled = false }: PressableTitleProps) {
	if (isDisabled || (!href && !onPress)) return title;
	if (!href) {
		return (
			<Button onPress={onPress} className="gr-pressable__link">
				{title}
			</Button>
		);
	}

	return (
		<Link href={href} onPress={onPress} className="gr-pressable__link">
			{title}
		</Link>
	);
}
