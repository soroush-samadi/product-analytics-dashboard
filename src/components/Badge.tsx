import { cn } from '@/lib/styles';

export function Badge({
	className,
	children,
}: {
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<span
			className={cn(
				'inline-flex items-center rounded-full bg-black/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#4b4d59]',
				className
			)}
		>
			{children}
		</span>
	);
}
