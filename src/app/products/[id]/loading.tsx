import { Card } from '@/components/Card';

export default function Loading() {
	return (
		<div className='grid gap-8 lg:grid-cols-[1.1fr_0.9fr]'>
			<div className='grid gap-6'>
				<Card className='h-100 animate-pulse' />
			</div>

			<div className='grid gap-4'>
				<Card className='h-30 animate-pulse' />
				<Card className='h-30 animate-pulse' />
				<Card className='h-30 animate-pulse' />
			</div>
		</div>
	);
}
