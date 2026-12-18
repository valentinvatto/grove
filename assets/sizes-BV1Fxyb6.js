var e=`import { Inline } from '@valentinvatto/grove/inline';
import { Spinner } from '@valentinvatto/grove/spinner';

export default function Sizes() {
	return (
		<Inline gap="lg">
			<Spinner size={16} />
			<Spinner size={20} />
			<Spinner size={24} />
			<Spinner size={32} label="Loading stations" />
			<Spinner size={32} tone="current" />
		</Inline>
	);
}
`;export{e as default};