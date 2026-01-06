import { Card } from '@/components/Card';

export default function Loading() {
	return (
		<div className='flex flex-col gap-8'>
			<Card className='h-24 animate-pulse' />

			<div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
				{Array.from({ length: 6 }).map((_, index) => (
					<Card key={index} className='h-72 animate-pulse' />
				))}
			</div>
		</div>
	);
}
