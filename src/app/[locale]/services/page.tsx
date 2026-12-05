import { getTranslations } from 'next-intl/server';
import { SERVICE_SLUGS, type ServiceSlug } from '@/config/site';
import JsonLd from '@/components/shared/JsonLd';
import { breadcrumbJsonLd, pageUrl, ORG_ID } from '@/lib/seo';
import ServicesPageClient from './ServicesPageClient';

const ICONS: Record<ServiceSlug, string> = {
  '6-sinif': 'BookOpen',
  '7-sinif': 'BookOpen',
  '8-sinif': 'Trophy',
  '9-sinif': 'BookOpen',
  '10-sinif': 'BookOpen',
  '11-sinif': 'GraduationCap',
  '12-sinif': 'Trophy',
  mezun: 'GraduationCap',
  '8-sinif-vip': 'Star',
  '12-sinif-vip': 'Star',
  'deneme-kulubu': 'FileText',
  'ozel-ders': 'Users',
};

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Services' });

  const cards = SERVICE_SLUGS.map((slug) => ({
    slug,
    icon: ICONS[slug],
    title: t(`items.${slug}.title`),
    description: t(`items.${slug}.description`),
  }));

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Bahçelievler Sevinç Dershanesi Programları',
    itemListElement: cards.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Course',
        name: `${c.title} — Bahçelievler Sevinç Dershanesi`,
        description: c.description,
        url: pageUrl(`/services/${c.slug}`),
        provider: { '@id': ORG_ID },
      },
    })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Ana Sayfa', path: '' },
          { name: t('title'), path: '/services' },
        ])}
      />
      <ServicesPageClient
        pageTitle={t('title')}
        pageSubtitle={t('subtitle')}
        sections={[
          { title: t('sections.ortaokul'), slugs: ['6-sinif', '7-sinif', '8-sinif'] },
          { title: t('sections.lise'), slugs: ['9-sinif', '10-sinif', '11-sinif', '12-sinif', 'mezun'] },
          { title: t('sections.vip'), slugs: ['8-sinif-vip', '12-sinif-vip'] },
          { title: t('sections.destek'), slugs: ['deneme-kulubu', 'ozel-ders'] },
        ]}
        cards={cards}
      />
    </>
  );
}
