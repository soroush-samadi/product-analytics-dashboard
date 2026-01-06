import Link from 'next/link';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function NotFound() {
	return (
		<Card className='flex flex-col items-center gap-4 py-16 text-center'>
			<p className='text-xs font-semibold uppercase tracking-[0.3em] text-[#6a6b76]'>
				404
			</p>

			<h1 className='text-2xl font-semibold text-black'>
				Page not found
			</h1>

			<p className='max-w-md text-sm text-[#6a6b76]'>
				The page you requested is missing or has moved. Head back to the
				product dashboard to continue exploring.
			</p>

			<Link href='/products'>
				<Button>Back to products</Button>
			</Link>
		</Card>
	);
}
