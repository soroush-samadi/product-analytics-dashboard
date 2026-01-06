import type { Metadata } from 'next';
import { Manrope, Space_Grotesk } from 'next/font/google';
import { Providers } from './providers';
import '../styles/globals.css';
import { AppShell } from '@/components/AppShell';

const manrope = Manrope({
	variable: '--font-manrope',
	subsets: ['latin'],
	weight: ['300', '400', '500', '600', '700', '800'],
});

const spaceGrotesk = Space_Grotesk({
	variable: '--font-space-grotesk',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
	title: 'Product Analytics Dashboard',
	description: 'Mini analytics dashboard showcasing product performance.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${manrope.variable} ${spaceGrotesk.variable} antialiased`}
			>
				<Providers>
					<AppShell>{children}</AppShell>
				</Providers>
			</body>
		</html>
	);
}
