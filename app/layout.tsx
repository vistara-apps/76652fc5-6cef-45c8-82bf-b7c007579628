import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DeFi Treasury Agent',
  description: 'Your automated DeFi copilot for optimal stablecoin yields and proactive portfolio management.',
  keywords: ['DeFi', 'Treasury', 'Base', 'Stablecoin', 'Yield', 'Portfolio'],
  authors: [{ name: 'DeFi Treasury Agent' }],
  openGraph: {
    title: 'DeFi Treasury Agent',
    description: 'Your automated DeFi copilot for optimal stablecoin yields and proactive portfolio management.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
