'use client';

import {
	Area,
	AreaChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';
import type { MonthlySales } from '../../domain/product-analytics';

export function ProductSalesChart({ data }: { data: MonthlySales[] }) {
	return (
		<div className='h-72 w-full rounded-3xl border border-black/5 bg-white/80 p-4'>
			<ResponsiveContainer width='100%' height='100%'>
				<AreaChart data={data} margin={{ left: -10, right: 12 }}>
					<defs>
						<linearGradient
							id='salesFill'
							x1='0'
							y1='0'
							x2='0'
							y2='1'
						>
							<stop
								offset='0%'
								stopColor='#2b6dff'
								stopOpacity={0.35}
							/>

							<stop
								offset='100%'
								stopColor='#2b6dff'
								stopOpacity={0.05}
							/>
						</linearGradient>
					</defs>

					<XAxis
						dataKey='month'
						tick={{ fontSize: 12, fill: '#6a6b76' }}
						axisLine={false}
						tickLine={false}
					/>

					<YAxis
						tick={{ fontSize: 12, fill: '#6a6b76' }}
						axisLine={false}
						tickLine={false}
					/>

					<Tooltip
						contentStyle={{
							borderRadius: 16,
							border: '1px solid rgba(0,0,0,0.08)',
						}}
					/>

					<Area
						type='monotone'
						dataKey='value'
						stroke='#2b6dff'
						strokeWidth={2}
						fill='url(#salesFill)'
					/>
				</AreaChart>
			</ResponsiveContainer>
		</div>
	);
}
