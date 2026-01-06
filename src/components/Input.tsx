import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/styles';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
	label?: string;
};

export function Input({ label, className, ...props }: InputProps) {
	return (
		<label className='grid gap-2 text-sm font-medium text-[#4b4d59]'>
			{label}
			<input
				className={cn(
					'h-11 w-full rounded-2xl border border-black/10 bg-white px-4 text-sm text-black shadow-sm outline-none transition focus:border-black/40',
					className
				)}
				{...props}
			/>
		</label>
	);
}
