import { cn } from '@/lib/styles';

export function Card({
	className,
	children,
}: {
	className?: string;
	children?: React.ReactNode;
}) {
	return (
		<div
			className={cn(
				'rounded-3xl border border-black/5 bg-white/80 p-6 shadow-[0_20px_60px_-50px_rgba(15,23,42,0.45)]',
				className
			)}
		>
			{children}
		</div>
	);
}
