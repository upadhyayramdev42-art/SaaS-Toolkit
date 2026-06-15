import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    default: 'ToolKit — Free Online Tools',
    template: '%s | ToolKit',
  },
  description:
    'Free online tools for calculators, converters, text utilities, finance, and image processing. Fast, free, and privacy-friendly — no signup required.',
  keywords: ['online tools', 'calculator', 'converter', 'free tools', 'utilities'],
  authors: [{ name: 'ToolKit' }],
  creator: 'ToolKit',
  metadataBase: new URL('https://toolkit.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://toolkit.app',
    siteName: 'ToolKit',
    title: 'ToolKit — Free Online Tools',
    description: 'Free online tools for calculators, converters, text utilities, finance, and image processing.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ToolKit' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ToolKit — Free Online Tools',
    description: 'Free online tools for calculators, converters, text utilities, finance, and image processing.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
