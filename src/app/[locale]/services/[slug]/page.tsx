import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/config/locales';
import { SERVICE_SLUGS, isServiceSlug, type ServiceSlug } from '@/config/site';
import JsonLd from '@/components/shared/JsonLd';
import { breadcrumbJsonLd, pageUrl, ORG_ID } from '@/lib/seo';
import ServiceSlugContent from './ServiceSlugContent';

const SCHOOL = '/okul/okul.jpeg';
const STUDY = 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1400&q=80';
const CLASS_A = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1400&q=80';
const CLASS_B = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&q=80';

const slugImages: Record<ServiceSlug, { hero: string; tech: string; alt: string }> = {
  '6-sinif':       { hero: CLASS_A, tech: SCHOOL, alt: 'Bahçelievler 6. sınıf kursu — Sevinç Dershanesi' },
  '7-sinif':       { hero: CLASS_B, tech: SCHOOL, alt: 'Bahçelievler 7. sınıf kursu — Sevinç Dershanesi' },
  '8-sinif':       { hero: SCHOOL,  tech: STUDY,  alt: 'Bahçelievler LGS kursu — 8. sınıf deneme sınavı' },
  '9-sinif':       { hero: CLASS_A, tech: STUDY,  alt: 'Bahçelievler 9. sınıf kursu — Sevinç Dershanesi' },
  '10-sinif':      { hero: CLASS_B, tech: STUDY,  alt: 'Bahçelievler 10. sınıf kursu — Sevinç Dershanesi' },
  '11-sinif':      { hero: CLASS_A, tech: SCHOOL, alt: 'Bahçelievler 11. sınıf YKS kursu' },
  '12-sinif':      { hero: SCHOOL,  tech: STUDY,  alt: 'Bahçelievler 12. sınıf YKS kursu — deneme sınavı' },
  'mezun':         { hero: CLASS_B, tech: SCHOOL, alt: 'Bahçelievler mezun YKS kursu' },
  '8-sinif-vip':   { hero: CLASS_A, tech: SCHOOL, alt: 'Bahçelievler VIP LGS kursu' },
  '12-sinif-vip':  { hero: CLASS_B, tech: SCHOOL, alt: 'Bahçelievler VIP YKS kursu' },
  'deneme-kulubu': { hero: SCHOOL,  tech: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=80', alt: 'Bahçelievler deneme kulübü — LGS ve YKS denemeleri' },
  'ozel-ders':     { hero: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=1400&q=80', tech: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1400&q=80', alt: 'Bahçelievler birebir özel ders' },
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    SERVICE_SLUGS.map((slug) => ({ locale, slug }))
  );
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isServiceSlug(slug)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'Services' });
  const toolsRaw = t(`items.${slug}.tech_tools`) as string;

  const i18n = {
    title: t('title'),
    back: t('back'),
    scope: t('scope'),
    strategy_section: t('strategy_section'),
    tech_section: t('tech_section'),
    discovery_title: t('discovery_title'),
    about_suffix: t('about_suffix'),
    cta: t('cta'),
    item_title: t(`items.${slug}.title`),
    hero_quote: t(`items.${slug}.hero_quote`),
    intro: t(`items.${slug}.intro`),
    body: t(`items.${slug}.body`),
    strategy_title: t(`items.${slug}.strategy_title`),
    phase1_title: t(`items.${slug}.phase1_title`),
    phase1_text: t(`items.${slug}.phase1_text`),
    phase2_title: t(`items.${slug}.phase2_title`),
    phase2_text: t(`items.${slug}.phase2_text`),
    phase3_title: t(`items.${slug}.phase3_title`),
    phase3_text: t(`items.${slug}.phase3_text`),
    result_title: t(`items.${slug}.result_title`),
    result_text: t(`items.${slug}.result_text`),
    tech_title: t(`items.${slug}.tech_title`),
    tech_intro: t(`items.${slug}.tech_intro`),
    tools: toolsRaw.split(' · '),
    features: t.raw(`items.${slug}.features`) as string[],
  };

  const images = slugImages[slug];

  const course = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${i18n.item_title} Programı — Bahçelievler Sevinç Dershanesi`,
    description: t(`items.${slug}.meta_description`),
    url: pageUrl(`/services/${slug}`),
    inLanguage: 'tr-TR',
    provider: { '@id': ORG_ID },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Onsite',
      location: { '@id': ORG_ID },
    },
  };

  return (
    <>
      <JsonLd data={course} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Ana Sayfa', path: '' },
          { name: i18n.title, path: '/services' },
          { name: i18n.item_title, path: `/services/${slug}` },
        ])}
      />
      <ServiceSlugContent slug={slug} images={images} i18n={i18n} />
    </>
  );
}
