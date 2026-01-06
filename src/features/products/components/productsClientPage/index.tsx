'use client';

import { Card } from '@/components/Card';
import { Pagination } from '@/components/Pagination';
import { ProductFilters } from './ProductFilters';
import { ProductList } from './ProductList';
import { useCategoriesQuery } from '../../hooks/use-categories-query';
import { useProductFilters } from '../../hooks/use-product-filters';
import { useProductsQuery } from '../../hooks/use-products-query';
import { useMemo } from 'react';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export function ProductsClientPage() {
	const { filters, updateFilters } = useProductFilters();
	const productsQuery = useProductsQuery(filters);
	const categoriesQuery = useCategoriesQuery();

	const totalPages = useMemo(() => {
		if (!productsQuery.data?.total) return 0;

		return Math.max(
			1,
			Math.ceil(productsQuery.data.total / filters.pageSize)
		);
	}, [productsQuery.data?.total, filters.pageSize]);

	return (
		<div className='flex flex-col gap-8'>
			<section className='grid gap-3'>
				<h1 className='text-3xl font-semibold text-black'>
					Product Analytics Dashboard
				</h1>

				<p className='text-base text-[#6a6b76]'>
					Track performance signals, categories, and revenue trends
					across the catalog.
				</p>
			</section>

			<ProductFilters
				filters={filters}
				categories={categoriesQuery.data ?? []}
				onChange={updateFilters}
			/>

			{productsQuery.isLoading ? (
				<Card className='flex items-center justify-center py-16 text-sm text-[#6a6b76]'>
					<LoadingSpinner />
				</Card>
			) : productsQuery.isError ? (
				<Card className='flex items-center justify-center py-16 text-sm text-red-600'>
					Something went wrong while loading products.
				</Card>
			) : (
				<>
					<ProductList products={productsQuery.data?.items ?? []} />

					<Pagination
						page={filters.page}
						totalPages={totalPages}
						onPageChange={(nextPage) =>
							updateFilters({ page: nextPage })
						}
					/>
				</>
			)}
		</div>
	);
}
