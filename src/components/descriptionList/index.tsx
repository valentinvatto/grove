import type { DescriptionListProps } from './types';

export { DescriptionItem } from './descriptionItem';
export type { DescriptionItemProps, DescriptionListProps } from './types';

export function DescriptionList({ children }: DescriptionListProps) {
	return <dl className="flex flex-col divide-y divide-edge">{children}</dl>;
}
