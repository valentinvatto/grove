import { ChevronDown } from 'lucide-react';
import { Button, Disclosure, DisclosureGroup, DisclosurePanel, Heading } from 'react-aria-components';
import { Icon } from '../icon';
import type { AccordionProps } from './types';

export type { AccordionItem, AccordionProps } from './types';

/** Sections that open one at a time, such as questions and answers. */
export function Accordion({
	items,
	allowsMultiple = false,
	defaultExpandedKeys,
	expandedKeys,
	onExpandedChange,
	headingLevel = 3,
}: AccordionProps) {
	return (
		<DisclosureGroup
			allowsMultipleExpanded={allowsMultiple}
			defaultExpandedKeys={defaultExpandedKeys}
			expandedKeys={expandedKeys}
			onExpandedChange={(keys) => onExpandedChange?.([...keys].map(String))}
			className="flex flex-col gap-3"
		>
			{items.map((item) => (
				<Disclosure key={item.id} id={item.id} className="gr-accordion__item">
					<Heading level={headingLevel}>
						<Button slot="trigger" className="gr-accordion__trigger">
							{item.title}
							<span className="gr-accordion__chevron">
								<Icon icon={ChevronDown} size={24} />
							</span>
						</Button>
					</Heading>
					<DisclosurePanel role="region" className="gr-accordion__panel">
						<div className="max-w-text px-6 pb-6">{item.content}</div>
					</DisclosurePanel>
				</Disclosure>
			))}
		</DisclosureGroup>
	);
}
