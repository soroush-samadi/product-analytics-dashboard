import Image from 'next/image';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { formatCurrency } from '@/lib/format';
import type { Product } from '@/models/product';
import type { MonthlySales } from '../../domain/product-analytics';
import { ProductSalesChart } from './ProductSalesChart';

export function ProductDetailView({
	product,
	sales,
}: {
	product: Product;
	sales: MonthlySales[];
}) {
	return (
		<div className='grid gap-8 lg:grid-cols-[1.1fr_0.9fr]'>
			<div className='grid gap-6'>
				<Card className='flex flex-col gap-6'>
					<div className='flex items-start justify-between gap-4'>
						<div>
							<Badge>{product.category}</Badge>

							<h1 className='mt-4 text-3xl font-semibold text-black'>
								{product.title}
							</h1>

							<p className='mt-2 text-base text-[#6a6b76]'>
								{product.description}
							</p>
						</div>

						<div className='text-right'>
							<p className='text-xs uppercase tracking-[0.2em] text-[#6a6b76]'>
								Price
							</p>

							<p className='text-2xl font-semibold text-black'>
								{formatCurrency(product.price)}
							</p>
						</div>
					</div>

					<div className='relative aspect-4/3 w-full overflow-hidden rounded-3xl bg-[#f5f5f7]'>
						<Image
							src={product.thumbnail}
							alt={product.title}
							fill
							sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
							className='object-contain'
						/>
					</div>
				</Card>
			</div>

			<div className='grid gap-4 h-max'>
				<Card>
					<h3 className='text-lg font-semibold text-black'>
						Snapshot
					</h3>

					<div className='mt-6 grid gap-4 text-sm text-[#6a6b76]'>
						<div className='flex items-center justify-between'>
							<span>Brand</span>

							<span className='font-semibold text-black'>
								{product.brand ?? 'N/A'}
							</span>
						</div>

						<div className='flex items-center justify-between'>
							<span>Stock</span>

							<span className='font-semibold text-black'>
								{product.stock ?? 'N/A'}
							</span>
						</div>

						<div className='flex items-center justify-between'>
							<span>Rating</span>

							<span className='font-semibold text-black'>
								{product.rating
									? product.rating.toFixed(1)
									: 'N/A'}
							</span>
						</div>
					</div>
				</Card>

				<Card>
					<h3 className='text-lg font-semibold text-black'>Notes</h3>

					<p className='mt-4 text-sm text-[#6a6b76]'>
						This chart is seeded from product metadata to simulate a
						realistic analytics series while keeping the API
						mock-friendly.
					</p>
				</Card>

				<div className='grid gap-3'>
					<h2 className='text-lg font-semibold text-black'>
						Monthly sales trend
					</h2>

					<ProductSalesChart data={sales} />
				</div>
			</div>
		</div>
	);
}
