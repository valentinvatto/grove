import { OctagonAlert } from 'lucide-react';
import { FieldError, Label, Text } from 'react-aria-components';
import { Icon } from '../components/icon';
import { classNames } from './classNames';
import type { FieldBaseProps, FieldSize } from './fieldTypes';

// Constants
export const FIELD_STACK = 'flex w-full flex-col gap-2';

export function fieldClasses(size: FieldSize, isReadOnly = false): string {
	return classNames('gr-field', size === 'lg' && 'gr-field--lg', isReadOnly && 'gr-field--readonly');
}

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

export function FieldCount({ length, maxLength }: { length: number; maxLength: number }) {
	return (
		<span
			className={classNames(
				'self-end text-caption tabular-nums',
				length > maxLength ? 'font-bold text-danger' : 'text-ink-muted' // Never cuts off a paste
			)}
		>
			{length} / {maxLength}
		</span>
	);
}
