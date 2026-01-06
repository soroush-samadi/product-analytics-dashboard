import type {
	CategoriesResponse,
	PaginatedResult,
	Product,
	ProductListResponse,
	ProductQuery,
} from '@/models/product';
import type { ProductRepository } from './product-repository';

export class ProductService {
	constructor(private readonly repository: ProductRepository) {}

	async listProducts(query: ProductQuery): Promise<PaginatedResult<Product>> {
		const { page, pageSize, search, category, sortBy, sortOrder } = query;
		const skip = Math.max(0, (page - 1) * pageSize);
		const limit = pageSize;

		const shouldSort = Boolean(sortBy);
		const shouldFetchAll = shouldSort;
		const maxSortLimit = 200; // DummyJSON has <200 products, so fetch once for stable sorting.

		const response = await this.fetchProducts({
			search,
			category,
			skip: shouldFetchAll ? 0 : skip,
			limit: shouldFetchAll ? maxSortLimit : limit,
		});

		const sorted = shouldSort
			? this.sortProducts(response.products, sortBy!, sortOrder ?? 'asc')
			: response.products;

		const items = shouldSort ? sorted.slice(skip, skip + pageSize) : sorted;

		return {
			items,
			total: response.total,
			page,
			pageSize,
		};
	}

	async getProductById(id: number): Promise<Product | null> {
		return this.repository.getProductById(id);
	}

	async listCategories(): Promise<CategoriesResponse> {
		return this.repository.getCategories();
	}

	private async fetchProducts({
		search,
		category,
		skip,
		limit,
	}: {
		search?: string;
		category?: string;
		skip: number;
		limit: number;
	}): Promise<ProductListResponse> {
		if (search) {
			return this.repository.searchProducts(search, skip, limit);
		}

		if (category) {
			return this.repository.getProductsByCategory(category, skip, limit);
		}

		return this.repository.getProducts(skip, limit);
	}

	private sortProducts(
		products: Product[],
		sortBy: 'title' | 'price',
		sortOrder: 'asc' | 'desc'
	): Product[] {
		const direction = sortOrder === 'desc' ? -1 : 1;
		return [...products].sort((first, second) => {
			const a = sortBy === 'title' ? first.title : first.price;
			const b = sortBy === 'title' ? second.title : second.price;
			if (a < b) return -1 * direction;
			if (a > b) return 1 * direction;
			return 0;
		});
	}
}
