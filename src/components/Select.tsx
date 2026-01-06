import type { SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/styles';

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
	label?: string;
};

export function Select({ label, className, children, ...props }: SelectProps) {
	return (
		<label className='grid gap-2 text-sm font-medium text-[#4b4d59]'>
			{label}

			<select
				className={cn(
					'h-11 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm text-black shadow-sm outline-none transition focus:border-black/40',
					className
				)}
				{...props}
			>
				{children}
			</select>
		</label>
	);
}
