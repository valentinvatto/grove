var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';

const variants = ['primary', 'outlined', 'ghost', 'danger'] as const;

export default function Variants() {
	return (
		<Stack gap="md">
			<Inline gap="sm">
				{variants.map((variant) => (
					<Button key={variant} variant={variant}>
						{variant}
					</Button>
				))}
			</Inline>
			<Inline gap="sm">
				{variants.map((variant) => (
					<Button key={variant} variant={variant} isDisabled>
						{variant}
					</Button>
				))}
			</Inline>
			<Inline gap="sm">
				{variants.map((variant) => (
					<Button key={variant} variant={variant} isLoading>
						{variant}
					</Button>
				))}
			</Inline>
		</Stack>
	);
}
`;export{e as default};