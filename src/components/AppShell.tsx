import Link from 'next/link';

export function AppShell({ children }: { children: React.ReactNode }) {
	return (
		<div className='min-h-screen'>
			<header className='border-b border-black/5 bg-white/70 backdrop-blur'>
				<div className='mx-auto flex max-w-6xl items-center justify-between px-6 py-5'>
					<Link
						href='/products'
						className='flex flex-wrap items-center gap-3'
					>
						<span className='rounded-xl bg-black px-3 py-1 text-sm font-semibold uppercase tracking-[0.2em] text-white'>
							Signal
						</span>

						<div>
							<p className='font-display text-lg font-semibold'>
								Product Analytics
							</p>

							<p className='text-sm text-[#6a6b76]'>
								Revenue signals for every SKU
							</p>
						</div>
					</Link>

					<div className='rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6a6b76]'>
						Insights
					</div>
				</div>
			</header>

			<main className='mx-auto max-w-6xl px-6 py-10'>{children}</main>
		</div>
	);
}
