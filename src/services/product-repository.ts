import type {
	CategoriesResponse,
	Product,
	ProductListResponse,
} from '@/models/product';

export type ProductRepository = {
	getProducts: (skip: number, limit: number) => Promise<ProductListResponse>;
	searchProducts: (
		query: string,
		skip: number,
		limit: number
	) => Promise<ProductListResponse>;
	getProductsByCategory: (
		category: string,
		skip: number,
		limit: number
	) => Promise<ProductListResponse>;
	getProductById: (id: number) => Promise<Product | null>;
	getCategories: () => Promise<CategoriesResponse>;
};
