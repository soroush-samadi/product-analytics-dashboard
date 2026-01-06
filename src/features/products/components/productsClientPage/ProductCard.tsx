'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/models/product';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { formatCurrency } from '@/lib/format';

export function ProductCard({ product }: { product: Product }) {
	return (
		<Card className='group flex h-full flex-col gap-4'>
			<div className='flex items-center justify-between'>
				<Badge>{product.category}</Badge>

				<span className='text-sm font-semibold text-black'>
					{formatCurrency(product.price)}
				</span>
			</div>

			<div className='relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-[#f5f5f7]'>
				<Image
					src={product.thumbnail}
					alt={product.title}
					fill
					sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
					className='object-contain transition duration-300 group-hover:scale-[1.03]'
				/>
			</div>

			<div className='flex flex-1 flex-col gap-2'>
				<h3 className='text-lg font-semibold text-black'>
					{product.title}
				</h3>

				<p className='text-sm text-[#6a6b76] line-clamp-2'>
					{product.description}
				</p>
			</div>

			<Link
				href={`/products/${product.id}`}
				className='mt-auto text-sm font-semibold text-[#2b6dff] transition hover:text-black'
			>
				View details →
			</Link>
		</Card>
	);
}
