import { Group, Input, TextField as AriaTextField } from 'react-aria-components';
import { Icon } from '../icon';
import type { TextFieldProps } from './types';
import { useControlled } from '../../lib/useControlled';
import { FIELD_STACK, FieldCount, FieldHeader, FieldMessage, fieldClasses } from '../../lib/fieldParts';

export type { TextFieldOwnProps, TextFieldProps } from './types';

/** One line of text, with its label, hint and error message. */
export function TextField({
	label,
	description,
	errorMessage,
	isOptional,
	size = 'md',
	value,
	defaultValue = '',
	onChange,
	placeholder,
	maxLength,
	showCount = true,
	startIcon,
	endContent,
	...field
}: TextFieldProps) {
	// State
	const [text, setText] = useControlled(value, defaultValue, onChange);

	return (
		<AriaTextField {...field} value={text} onChange={setText} className={FIELD_STACK}>
			<FieldHeader label={label} description={description} isOptional={isOptional} />
			<Group className={fieldClasses(size, field.isReadOnly)}>
				{startIcon && (
					<span className="gr-field__icon -me-1 ps-4">
						<Icon icon={startIcon} />
					</span>
				)}
				<Input placeholder={placeholder} className="gr-field__input" />
				{endContent && <span className="gr-field__icon pe-4">{endContent}</span>}
			</Group>
			<FieldMessage errorMessage={errorMessage} />
			{maxLength !== undefined && showCount && <FieldCount length={text.length} maxLength={maxLength} />}
		</AriaTextField>
	);
}
