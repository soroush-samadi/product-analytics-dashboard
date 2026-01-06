'use client';

import { useQuery } from '@tanstack/react-query';
import { getProductService } from '@/lib/container';

export function useCategoriesQuery() {
	return useQuery({
		queryKey: ['product-categories'],
		queryFn: () => getProductService().listCategories(),
		staleTime: 5 * 60_000,
	});
}
