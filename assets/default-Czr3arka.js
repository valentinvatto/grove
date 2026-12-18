var e=`import { useState } from 'react';
import { Text } from '@valentinvatto/grove/text';
import { TitleBar, TitleBarButtons } from '@valentinvatto/grove/titleBar';

export default function Default() {
	const [isMaximized, setMaximized] = useState(false);

	return (
		<TitleBar>
			<Text variant="caption">Oakwood Launcher</Text>
			<TitleBarButtons
				onMinimize={() => {}}
				onMaximize={() => setMaximized(!isMaximized)}
				onClose={() => {}}
				isMaximized={isMaximized}
			/>
		</TitleBar>
	);
}
`;export{e as default};