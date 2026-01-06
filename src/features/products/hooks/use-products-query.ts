'use client';

import { useQuery } from '@tanstack/react-query';
import type { ProductQuery } from '@/models/product';
import { getProductService } from '@/lib/container';

export function useProductsQuery(query: ProductQuery) {
	return useQuery({
		queryKey: ['products', query],
		queryFn: () => getProductService().listProducts(query),
	});
}
