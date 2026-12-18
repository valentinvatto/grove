var e=`import { Pagination } from '@valentinvatto/grove/pagination';

export default function AsLinks() {
	return (
		<Pagination
			page={3}
			pageCount={9}
			siblingCount={2}
			getHref={(page) => \`#page-\${page}\`}
			onPageChange={() => {}}
		/>
	);
}
`;export{e as default};