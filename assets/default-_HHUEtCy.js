var e=`import { Text } from '@valentinvatto/grove/text';
import { Accordion } from '@valentinvatto/grove/accordion';

const questions = [
	{
		id: 'cost',
		title: 'What does it cost?',
		content: <Text>Nothing. The list is free for players and for servers.</Text>,
	},
	{
		id: 'add',
		title: 'How do I add my server?',
		content: <Text>Sign in, press Add a server and give its address. It shows up within a minute.</Text>,
	},
	{
		id: 'who',
		title: 'Who runs this?',
		content: <Text>A few players, in their free time.</Text>,
	},
];

export default function Default() {
	return <Accordion items={questions} defaultExpandedKeys={['cost']} />;
}
`;export{e as default};