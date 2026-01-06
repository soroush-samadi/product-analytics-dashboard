'use client';

import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import type { CategoriesResponse, ProductQuery } from '@/models/product';
import { useEffect, useState } from 'react';
import { useDebounce } from '../../hooks/use-debounce';

export function ProductFilters({
	filters,
	categories,
	onChange,
}: {
	filters: ProductQuery;
	categories: CategoriesResponse;
	onChange: (next: Partial<ProductQuery>) => void;
}) {
	const [searchInput, setSearchInput] = useState(filters.search ?? '');
	const debouncedSearch = useDebounce(searchInput);

	useEffect(() => {
		onChange({ search: debouncedSearch, page: 1 });
	}, [debouncedSearch]);

	return (
		<div className='grid gap-4 rounded-3xl border border-black/5 bg-white/80 p-6 lg:grid-cols-[1.6fr_1fr_1fr_1fr]'>
			<Input
				label='Search'
				placeholder='Search by name or keyword'
				value={searchInput}
				onChange={(e) => setSearchInput(e.target.value)}
			/>

			<Select
				label='Category'
				value={filters.category ?? ''}
				onChange={(event) =>
					onChange({ category: event.target.value, page: 1 })
				}
			>
				<option value=''>All categories</option>

				{categories?.map((category) => (
					<option key={category.slug} value={category.slug}>
						{category.name}
					</option>
				))}
			</Select>

			<Select
				label='Sort by'
				value={filters.sortBy ?? 'title'}
				onChange={(event) =>
					onChange({
						sortBy: event.target.value as ProductQuery['sortBy'],
						page: 1,
					})
				}
			>
				<option value='title'>Name</option>
				<option value='price'>Price</option>
			</Select>

			<Select
				label='Order'
				value={filters.sortOrder ?? 'asc'}
				onChange={(event) =>
					onChange({
						sortOrder: event.target
							.value as ProductQuery['sortOrder'],
						page: 1,
					})
				}
			>
				<option value='asc'>Ascending</option>
				<option value='desc'>Descending</option>
			</Select>
		</div>
	);
}
