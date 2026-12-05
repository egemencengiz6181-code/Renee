import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Rehberlik' });
  return buildMetadata({
    title: t('meta_title'),
    description: t('meta_description'),
    path: '/rehberlik',
    locale,
  });
}

export default function RehberlikLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
