import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'References' });
  return buildMetadata({
    title: t('meta_title'),
    description: t('meta_description'),
    path: '/references',
    locale,
  });
}

export default function ReferencesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
