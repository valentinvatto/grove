var e=`import { useState } from 'react';
import { Button } from '@valentinvatto/grove/button';

export default function Loading() {
	const [isLoading, setLoading] = useState(false);

	const handlePress = () => {
		setLoading(true);
		setTimeout(() => setLoading(false), 2000);
	};

	return (
		<Button isLoading={isLoading} onPress={handlePress}>
			Join the server
		</Button>
	);
}
`;export{e as default};