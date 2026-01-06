import { DummyJsonProductRepository } from '@/services/dummyjson-product-repository';
import { ProductService } from '@/services/product-service';

let productService: ProductService | null = null;

export function getProductService() {
	if (!productService) {
		productService = new ProductService(new DummyJsonProductRepository());
	}
	return productService;
}
