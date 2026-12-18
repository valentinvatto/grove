import { Text } from '@hurdock/grove/text';
import { Accordion } from '@hurdock/grove/accordion';

const sections = ['Controls', 'Graphics', 'Sound'].map((title) => ({
	id: title,
	title,
	content: <Text>Everything about {title.toLowerCase()}.</Text>,
}));

export default function Several() {
	return <Accordion items={sections} allowsMultiple defaultExpandedKeys={['Controls', 'Sound']} headingLevel={2} />;
}
