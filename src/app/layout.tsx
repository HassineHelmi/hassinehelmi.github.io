import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { ThemeProvider } from './providers/theme-provider';
import './globals.css';
import { LanguageProvider } from '../context/LanguageContext';
import { JsonLd } from '../components/JsonLd';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

// Small labels only: not worth a preload.
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false,
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  // Every serif on the page is italic.
  style: 'italic',
  variable: '--font-instrument',
  display: 'swap',
});

const META_DESCRIPTION =
  'Full Stack Developer from Monastir, Tunisia. Specialized in Java, JavaScript, React, Spring Boot, and modern web technologies.';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eef0f4' },
    { media: '(prefers-color-scheme: dark)', color: '#07070a' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hassinehelmi.github.io'),
  title: 'Hassine Helmi - Full Stack Developer',
  description: META_DESCRIPTION,
  keywords: [
    'Full Stack Developer',
    'Software Engineer',
    'React',
    'Spring Boot',
    'Java',
    'JavaScript',
    'TypeScript',
    'Tunisia',
    'Hire Developer',
    'Freelance',
  ],
  authors: [{ name: 'Hassine Helmi', url: 'https://hassinehelmi.github.io' }],
  creator: 'Hassine Helmi',
  publisher: 'Hassine Helmi',
  category: 'Technology',
  alternates: {
    canonical: '/',
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Hassine Helmi - Full Stack Developer',
    description: META_DESCRIPTION,
    url: '/',
    siteName: 'Hassine Helmi Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1024,
        height: 1024,
        alt: 'Hassine Helmi - Full Stack Developer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hassine Helmi - Full Stack Developer',
    description: META_DESCRIPTION,
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="antialiased" suppressHydrationWarning>
        <JsonLd />
        <LanguageProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
