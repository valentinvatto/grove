import { OctagonAlert } from 'lucide-react';
import { FieldError, Label, Text } from 'react-aria-components';
import { Icon } from '../components/icon';
import { classNames } from './classNames';
import type { FieldBaseProps, FieldSize } from './fieldTypes';

// Constants
export const FIELD_STACK = 'flex w-full flex-col gap-2';

/** The look of the box a field types into. */
export function fieldClasses(size: FieldSize, isReadOnly = false): string {
	return classNames('gr-field', size === 'lg' && 'gr-field--lg', isReadOnly && 'gr-field--readonly');
}

/** The label and hint of a field. The React Aria field around them ties both to the input. */
export function FieldHeader({
	label,
	description,
	isOptional = false,
}: Pick<FieldBaseProps, 'label' | 'description' | 'isOptional'>) {
	return (
		<>
			{label && (
				<Label className="text-label font-bold text-ink">
					{label}
					{isOptional && <span className="font-medium text-ink-muted"> (optional)</span>}
				</Label>
			)}
			{description && (
				<Text slot="description" className="text-caption text-ink-muted">
					{description}
				</Text>
			)}
		</>
	);
}

/** The message under an invalid field: an icon and text, so it never relies on red. */
export function FieldMessage({ errorMessage }: Pick<FieldBaseProps, 'errorMessage'>) {
	return (
		<FieldError className="gr-appear flex gap-2 text-caption text-danger">
			{(validation) => (
				<>
					<span className="mt-0.5 inline-flex">
						<Icon icon={OctagonAlert} size={16} />
					</span>
					{typeof errorMessage === 'function'
						? errorMessage(validation)
						: (errorMessage ?? validation.validationErrors.join(' '))}
				</>
			)}
		</FieldError>
	);
}

/** "12 / 80" under a field with a limit. Typing past it is allowed, so a paste is never cut short. */
export function FieldCount({ length, maxLength }: { length: number; maxLength: number }) {
	return (
		<span
			className={classNames(
				'self-end text-caption tabular-nums',
				length > maxLength ? 'font-bold text-danger' : 'text-ink-muted'
			)}
		>
			{length} / {maxLength}
		</span>
	);
}
