'use client';

import type { Product } from '@/models/product';
import { ProductCard } from './ProductCard';

export function ProductList({ products }: { products: Product[] }) {
	if (products.length === 0) {
		return (
			<div className='rounded-3xl border border-dashed border-black/10 bg-white/70 p-12 text-center text-sm text-[#6a6b76]'>
				No products match your filters.
			</div>
		);
	}

	return (
		<div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
			{products.map((product) => (
				<ProductCard key={product.id} product={product} />
			))}
		</div>
	);
}
