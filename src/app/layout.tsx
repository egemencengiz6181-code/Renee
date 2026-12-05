import type { Metadata, Viewport } from 'next';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Bahçelievler Dershane | YKS ve LGS Kursu — Bahçelievler Sevinç Dershanesi',
    template: '%s | Bahçelievler Sevinç Dershanesi',
  },
  description:
    'Bahçelievler Sevinç Dershanesi — Bahçelievler’de YKS ve LGS hazırlık kursu. 6-12. sınıf ve mezun programları, VIP sınıflar, deneme kulübü, özel ders ve rehberlik.',
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.legalName,
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: SITE.logo,
    apple: SITE.logo,
  },
  category: 'education',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f4f8' },
    { media: '(prefers-color-scheme: dark)', color: '#05010d' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
