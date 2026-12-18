var e=`import { useState } from 'react';
import { Ban, Ellipsis, MessageSquare } from 'lucide-react';
import { Menu } from '@valentinvatto/grove/menu';
import { Page } from '@valentinvatto/grove/page';
import { Section } from '@valentinvatto/grove/section';
import { Checkbox } from '@valentinvatto/grove/checkbox';
import { ActionBar } from '@valentinvatto/grove/actionBar';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { CheckboxGroup } from '@valentinvatto/grove/checkboxGroup';

export default function Default() {
	const [selected, setSelected] = useState(['maya', 'tomas']);

	return (
		<Page>
			<Section spacing="md">
				<Container>
					<CheckboxGroup label="Players" value={selected} onChange={setSelected}>
						<Checkbox value="maya">Maya Reed</Checkbox>
						<Checkbox value="tomas">Tomas Hale</Checkbox>
						<Checkbox value="ines">Ines Novak</Checkbox>
					</CheckboxGroup>
				</Container>
			</Section>
			<ActionBar
				selectedCount={selected.length}
				onClearSelection={() => setSelected([])}
				formatCount={(count) => (count === 1 ? '1 player' : \`\${count} players\`)}
			>
				<IconButton icon={MessageSquare} size="sm" aria-label="Send a message" />
				<IconButton icon={Ban} size="sm" aria-label="Ban" />
				<Menu
					placement="top end"
					trigger={<IconButton icon={Ellipsis} size="sm" aria-label="More actions" />}
					items={[
						{ id: 'rank', label: 'Change rank' },
						{ id: 'remove', label: 'Remove', tone: 'danger' },
					]}
				/>
			</ActionBar>
		</Page>
	);
}
`;export{e as default};