import { Button } from '@/components/Button';

export function Pagination({
	page,
	totalPages,
	onPageChange,
}: {
	page: number;
	totalPages: number;
	onPageChange: (nextPage: number) => void;
}) {
	return (
		<div className='flex flex-wrap items-center justify-between gap-4'>
			<p className='text-sm text-[#6a6b76]'>
				Page {page} of {totalPages}
			</p>

			<div className='flex items-center gap-2'>
				<Button
					variant='ghost'
					disabled={page <= 1}
					onClick={() => onPageChange(page - 1)}
				>
					Previous
				</Button>

				<Button
					variant='ghost'
					disabled={page >= totalPages}
					onClick={() => onPageChange(page + 1)}
				>
					Next
				</Button>
			</div>
		</div>
	);
}
