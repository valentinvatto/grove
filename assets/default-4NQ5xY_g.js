var e=`import { portrait } from './_pictures';
import { Stack } from '@valentinvatto/grove/stack';
import { Avatar } from '@valentinvatto/grove/avatar';
import { Inline } from '@valentinvatto/grove/inline';

const sizes = [32, 40, 48, 64, 96] as const;

export default function Default() {
	return (
		<Stack gap="lg">
			<Inline gap="md">
				{sizes.map((size) => (
					<Avatar key={size} src={portrait} alt="Carl Johnson" size={size} />
				))}
			</Inline>
			<Inline gap="md">
				{sizes.map((size) => (
					<Avatar key={size} name="Carl Johnson" alt="Carl Johnson" size={size} shape="square" />
				))}
			</Inline>
			<Inline gap="md">
				{sizes.map((size) => (
					<Avatar key={size} alt="Guest" size={size} />
				))}
			</Inline>
		</Stack>
	);
}
`;export{e as default};