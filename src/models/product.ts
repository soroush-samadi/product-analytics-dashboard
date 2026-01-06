export type Product = {
	id: number;
	title: string;
	description: string;
	price: number;
	discountPercentage?: number;
	rating?: number;
	stock?: number;
	brand?: string;
	category: string;
	thumbnail: string;
	images?: string[];
};

export type ProductListResponse = {
	products: Product[];
	total: number;
	skip: number;
	limit: number;
};

export type ProductQuery = {
	page: number;
	pageSize: number;
	sortBy?: 'title' | 'price';
	sortOrder?: 'asc' | 'desc';
	search?: string;
	category?: string;
};

export type PaginatedResult<T> = {
	items: T[];
	total: number;
	page: number;
	pageSize: number;
};

export type CategoriesResponse = {
	slug: string;
	name: string;
	url: string;
}[];
