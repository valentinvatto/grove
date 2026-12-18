var e=`import { Text } from '@valentinvatto/grove/text';
import { Accordion } from '@valentinvatto/grove/accordion';

const sections = ['Controls', 'Graphics', 'Sound'].map((title) => ({
	id: title,
	title,
	content: <Text>Everything about {title.toLowerCase()}.</Text>,
}));

export default function Several() {
	return <Accordion items={sections} allowsMultiple defaultExpandedKeys={['Controls', 'Sound']} headingLevel={2} />;
}
`;export{e as default};