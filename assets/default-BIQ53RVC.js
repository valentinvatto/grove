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
		id: 'official',
		title: 'Is this official?',
		content: <Text>No. It is made by fans and has no ties to Rockstar Games.</Text>,
	},
];

export default function Default() {
	return <Accordion items={questions} defaultExpandedKeys={['cost']} />;
}
`;export{e as default};