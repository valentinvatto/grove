var e=`import { useState } from 'react';
import { Pagination } from '@valentinvatto/grove/pagination';

export default function Default() {
	const [page, setPage] = useState(5);

	return <Pagination page={page} pageCount={12} onPageChange={setPage} />;
}
`;export{e as default};