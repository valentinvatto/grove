var e=`import { Play } from 'lucide-react';
import { Stack } from '@valentinvatto/grove/stack';
import { Inline } from '@valentinvatto/grove/inline';
import { IconButton } from '@valentinvatto/grove/iconButton';

const variants = ['ghost', 'outlined', 'primary', 'danger'] as const;

export default function Variants() {
	return (
		<Stack gap="md">
			<Inline gap="sm">
				{variants.map((variant) => (
					<IconButton key={variant} icon={Play} variant={variant} aria-label={\`Play, \${variant}\`} />
				))}
			</Inline>
			<Inline gap="sm">
				{variants.map((variant) => (
					<IconButton
						key={variant}
						icon={Play}
						variant={variant}
						aria-label={\`Disabled, \${variant}\`}
						isDisabled
					/>
				))}
			</Inline>
			<Inline gap="sm">
				{variants.map((variant) => (
					<IconButton key={variant} icon={Play} variant={variant} aria-label={\`Busy, \${variant}\`} isLoading />
				))}
			</Inline>
		</Stack>
	);
}
`;export{e as default};