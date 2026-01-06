'use client';

import { useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { ProductQuery } from '@/models/product';

const DEFAULT_PAGE_SIZE = 12;

export function useProductFilters() {
	const router = useRouter();
	const searchParams = useSearchParams();

	const filters = useMemo<ProductQuery>(() => {
		const page = Number(searchParams.get('page') ?? '1');
		const pageSize = Number(
			searchParams.get('pageSize') ?? DEFAULT_PAGE_SIZE
		);

		const sortBy = searchParams.get('sortBy') as
			| ProductQuery['sortBy']
			| null;
		const sortOrder = searchParams.get('sortOrder') as
			| ProductQuery['sortOrder']
			| null;

		return {
			page: Number.isNaN(page) || page < 1 ? 1 : page,
			pageSize: Number.isNaN(pageSize) ? DEFAULT_PAGE_SIZE : pageSize,
			sortBy: sortBy ?? 'title',
			sortOrder: sortOrder ?? 'asc',
			search: searchParams.get('search') ?? '',
			category: searchParams.get('category') ?? '',
		};
	}, [searchParams]);

	const updateFilters = (next: Partial<ProductQuery>) => {
		const params = new URLSearchParams(searchParams.toString());

		const setParam = (key: keyof ProductQuery, value?: string | number) => {
			if (value === undefined || value === '' || Number.isNaN(value)) {
				params.delete(key);
				return;
			}
			params.set(key, String(value));
		};

		setParam('page', next.page ?? filters.page);
		setParam('pageSize', next.pageSize ?? filters.pageSize);
		setParam('sortBy', next.sortBy ?? filters.sortBy);
		setParam('sortOrder', next.sortOrder ?? filters.sortOrder);
		setParam('search', next.search ?? filters.search);
		setParam('category', next.category ?? filters.category);

		router.push(`/products?${params.toString()}`);
	};

	return { filters, updateFilters };
}
