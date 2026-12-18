import { Search, X } from 'lucide-react';
import { Button, Group, Input, SearchField as AriaSearchField } from 'react-aria-components';

// Components
import { Icon } from '../icon';
import { Spinner } from '../spinner';

// Libs
import { buttonClasses } from '../../lib/buttonStyles';
import { FIELD_STACK, FieldHeader, FieldMessage, fieldClasses } from '../../lib/fieldParts';

// Types
import type { SearchFieldProps } from './types';

export type { SearchFieldOwnProps, SearchFieldProps } from './types';

/** A text field for searching. Escape or its clear button empties it and keeps the focus. */
export function SearchField({
	label,
	description,
	errorMessage,
	isOptional,
	size = 'md',
	placeholder = 'Search',
	isLoading = false,
	...field
}: SearchFieldProps) {
	return (
		<AriaSearchField {...field} className={FIELD_STACK}>
			{({ isEmpty }) => (
				<>
					<FieldHeader label={label} description={description} isOptional={isOptional} />
					<Group className={fieldClasses(size, field.isReadOnly)}>
						<span className="gr-field__icon -me-1 ps-4">
							<Icon icon={Search} />
						</span>
						<Input placeholder={placeholder} className="gr-field__input" />
						{isLoading && (
							<span className="inline-flex pe-4">
								<Spinner size={20} />
							</span>
						)}
						{!isLoading && !isEmpty && (
							<Button
								aria-label="Clear search"
								className={`${buttonClasses('ghost')} me-1 size-control-sm`}
							>
								<Icon icon={X} />
							</Button>
						)}
					</Group>
					<FieldMessage errorMessage={errorMessage} />
				</>
			)}
		</AriaSearchField>
	);
}
