import { notFound } from 'next/navigation';
import { ProductDetailView } from '@/features/products/components/productDetailView';
import { ProductAnalyticsService } from '@/features/products/domain/product-analytics';
import { getProductService } from '@/lib/container';

type PageProps = {
	params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps) {
	const product = await getProductService().getProductById(
		Number((await params).id)
	);

	if (!product) {
		return { title: 'Product Not Found' };
	}

	return {
		title: `${product.title} | Product Analytics Dashboard`,
		description: product.description,
	};
}

export default async function ProductDetailPage({ params }: PageProps) {
	const productId = Number((await params).id);

	const product = await getProductService().getProductById(productId);
	if (!product) {
		notFound();
	}

	const analytics = new ProductAnalyticsService();
	const sales = analytics.createMonthlySalesSeries(product);

	return <ProductDetailView product={product} sales={sales} />;
}
