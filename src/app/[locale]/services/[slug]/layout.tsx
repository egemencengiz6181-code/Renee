import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { isServiceSlug } from '@/config/site';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};

  const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });
  return buildMetadata({
    title: t('meta_title'),
    description: t('meta_description'),
    path: `/services/${slug}`,
    locale,
  });
}

export default function ServiceSlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
