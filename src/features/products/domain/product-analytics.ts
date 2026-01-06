import type { Product } from '@/models/product';

export type MonthlySales = {
	month: string;
	value: number;
};

const MONTHS = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'May',
	'Jun',
	'Jul',
	'Aug',
	'Sep',
	'Oct',
	'Nov',
	'Dec',
];

export class ProductAnalyticsService {
	createMonthlySalesSeries(product: Product): MonthlySales[] {
		const seed = product.id * 997;
		return MONTHS.map((month, index) => ({
			month,
			value: this.calculateMonthlySales(seed, index),
		}));
	}

	private calculateMonthlySales(seed: number, index: number) {
		const base = 120 + (seed % 80);
		const seasonal = Math.sin((index / 12) * Math.PI * 2) * 30;
		const noise = (seed * (index + 3)) % 25;
		return Math.round(base + seasonal + noise);
	}
}
