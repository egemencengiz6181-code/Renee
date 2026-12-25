import type { Metadata } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import Providers from './providers';
import {locales} from '@/config/locales';
import { Inter } from 'next/font/google';
import JsonLd from '@/components/shared/JsonLd';
import { buildMetadata, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { GTM_ID } from '@/lib/tracking';
import '../globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
});

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Index' });
  const base = buildMetadata({
    title: t('title'),
    description: t('description'),
    locale,
    keywords: [
      'bahçelievler dershane',
      'bahçelievler yks kursu',
      'bahçelievler lgs kursu',
      'bahçelievler sevinç dershanesi',
      'sevinç kurs bahçelievler',
      'bahçelievler özel öğretim kursu',
      'bahçelievler vip dershane',
      'bahçelievler özel ders',
      'şirinevler dershane',
      'yenibosna dershane',
      'siyavuşpaşa dershane',
      'kocasinan dershane',
      'yks hazırlık',
      'lgs hazırlık',
      'mezun yks programı',
    ],
  });
  // Alt sayfalar başlık şablonunu buradan miras alır.
  return { ...base, title: { default: t('title'), template: '%s | Bahçelievler Sevinç Dershanesi' } };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans pb-[calc(84px+env(safe-area-inset-bottom))] lg:pb-0" suppressHydrationWarning>
        <Providers locale={locale} messages={messages ?? {}}>
            <Navbar />
            <main id="icerik" className="relative z-10">
              {children}
            </main>
            <Footer />
            <MobileStickyButton />
        </Providers>
      </body>
    </html>
  );
}
