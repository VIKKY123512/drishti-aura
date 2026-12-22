import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'Naa Bangaram Meedha Drishti Povali !! — Multilingual Digital Drishti (దిష్టి) & Nazar Experience',
    template: '%s | Naa Bangaram Meedha Drishti Povali !!',
  },
  description:
    'A serene, multilingual digital Drishti (Nazar) cultural experience with natural voice narration in 14 languages, calming animations, and personalized downloadable MP4 keepsake videos.',
  openGraph: {
    type: 'website',
    siteName: 'Naa Bangaram Meedha Drishti Povali !!',
    title: 'Naa Bangaram Meedha Drishti Povali !! — Sacred Heritage, Modern Serenity',
    description:
      'Experience a guided digital Drishti ritual in 14 languages and share personalized MP4 keepsake videos with loved ones.',
    url: appUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Naa Bangaram Meedha Drishti Povali !! — Digital Drishti Cultural Experience',
    description:
      'Interactive multilingual Drishti animations, voice narration, and shareable MP4 keepsake videos.',
  },
  alternates: {
    canonical: appUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Naa Bangaram Meedha Drishti Povali !!',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web, Android, iOS',
    description:
      'Cultural, spiritual, and entertainment digital Drishti experience platform in 14 languages.',
  };

  return (
    <html lang="te" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-celestial-light dark:bg-celestial-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
              {children}
            </main>
            <Footer />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
