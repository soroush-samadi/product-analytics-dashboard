import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/styles';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: 'primary' | 'ghost';
};

export function Button({
	variant = 'primary',
	className,
	...props
}: ButtonProps) {
	return (
		<button
			className={cn(
				'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition',
				variant === 'primary' &&
					'bg-black text-white hover:bg-black/80 disabled:bg-black/40',
				variant === 'ghost' &&
					'border border-black/10 bg-white text-black hover:bg-black/5 disabled:text-black/40',
				className
			)}
			{...props}
		/>
	);
}
