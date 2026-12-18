import type { ReactNode } from 'react';
import { Check, Minus } from 'lucide-react';
import { Text } from 'react-aria-components';
import { Icon } from '../components/icon';

export function ChoiceDescription({ children, isWide = false }: { children?: ReactNode; isWide?: boolean }) {
	if (!children) return null;

	return (
		<Text slot="description" className={`text-caption text-ink-muted ${isWide ? 'ps-15' : 'ps-9'}`}>
			{children}
		</Text>
	);
}

export function CheckboxMark({ isIndeterminate }: { isIndeterminate: boolean }) {
	return (
		<span className="gr-choice__mark gr-checkbox__box">
			<span className="gr-checkbox__check">
				<Icon icon={isIndeterminate ? Minus : Check} size={16} />
			</span>
		</span>
	);
}
