import type {
	CategoriesResponse,
	Product,
	ProductListResponse,
} from '@/models/product';
import type { ProductRepository } from './product-repository';

const BASE_URL = 'https://dummyjson.com';

async function requestJson<T>(url: string): Promise<T> {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Request failed: ${response.status}`);
	}
	return (await response.json()) as T;
}

export class DummyJsonProductRepository implements ProductRepository {
	async getProducts(
		skip: number,
		limit: number
	): Promise<ProductListResponse> {
		return requestJson<ProductListResponse>(
			`${BASE_URL}/products?limit=${limit}&skip=${skip}`
		);
	}

	async searchProducts(
		query: string,
		skip: number,
		limit: number
	): Promise<ProductListResponse> {
		return requestJson<ProductListResponse>(
			`${BASE_URL}/products/search?q=${encodeURIComponent(
				query
			)}&limit=${limit}&skip=${skip}`
		);
	}

	async getProductsByCategory(
		category: string,
		skip: number,
		limit: number
	): Promise<ProductListResponse> {
		return requestJson<ProductListResponse>(
			`${BASE_URL}/products/category/${encodeURIComponent(
				category
			)}?limit=${limit}&skip=${skip}`
		);
	}

	async getProductById(id: number): Promise<Product | null> {
		try {
			return await requestJson<Product>(`${BASE_URL}/products/${id}`);
		} catch {
			return null;
		}
	}

	async getCategories(): Promise<CategoriesResponse> {
		return requestJson<CategoriesResponse>(
			`${BASE_URL}/products/categories`
		);
	}
}
