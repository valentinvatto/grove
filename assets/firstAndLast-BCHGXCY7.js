var e=`import { Stack } from '@valentinvatto/grove/stack';
import { Pagination } from '@valentinvatto/grove/pagination';

export default function FirstAndLast() {
	return (
		<Stack gap="lg">
			<Pagination page={1} pageCount={12} onPageChange={() => {}} aria-label="On the first page" />
			<Pagination page={12} pageCount={12} onPageChange={() => {}} aria-label="On the last page" />
			<Pagination page={2} pageCount={3} onPageChange={() => {}} aria-label="Only three pages" />
		</Stack>
	);
}
`;export{e as default};