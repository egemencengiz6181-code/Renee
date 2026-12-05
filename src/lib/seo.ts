import type { Metadata } from 'next';
import { SITE } from '@/config/site';

/** Mutlak URL üretir: absoluteUrl('/hakkimizda') → https://www.../tr/hakkimizda */
export function pageUrl(path = '', locale: string = SITE.locale) {
  const clean = path === '/' ? '' : path;
  return `${SITE.url}/${locale}${clean}`;
}

export function assetUrl(path: string) {
  return path.startsWith('http') ? path : `${SITE.url}${path}`;
}

interface BuildMetadataInput {
  title: string;
  description: string;
  /** Locale'siz yol, ör. '/contact' */
  path?: string;
  locale?: string;
  image?: { url: string; width: number; height: number; alt?: string };
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  noindex?: boolean;
  /** Başlık şablonu (" | Bahçelievler Sevinç Dershanesi") uygulanmasın */
  absoluteTitle?: boolean;
}

/**
 * Tüm sayfalar için tutarlı metadata: canonical, hreflang (yalnızca tr),
 * Open Graph ve Twitter kartı.
 */
export function buildMetadata({
  title,
  description,
  path = '',
  locale = SITE.locale,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  keywords,
  noindex,
  absoluteTitle,
}: BuildMetadataInput): Metadata {
  const url = pageUrl(path, locale);
  const img = image ?? {
    url: SITE.ogImage,
    width: 1360,
    height: 1020,
    alt: `${SITE.name} — Bahçelievler YKS ve LGS kursu`,
  };

  return {
    // Şablon mirası iç içe layout'larda kırılabildiği için marka ekini burada sabitliyoruz.
    title: { absolute: absoluteTitle || title.includes(SITE.name) ? title : `${title} | ${SITE.name}` },
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
      languages: { 'tr-TR': url, 'x-default': url },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE.name,
      locale: 'tr_TR',
      images: [{ ...img, url: assetUrl(img.url) }],
      ...(type === 'article' && publishedTime
        ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [assetUrl(img.url)],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Breadcrumb JSON-LD */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

/** Kurumun schema.org kimliği — diğer şemalardan @id ile referans verilir */
export const ORG_ID = `${SITE.url}/#organization`;

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: [SITE.legalName, 'Sevinç Kurs Bahçelievler', 'Bahçelievler Sevinç Kurs Merkezi'],
    legalName: SITE.legalName,
    url: pageUrl(),
    logo: assetUrl(SITE.logo),
    image: [assetUrl(SITE.ogImage), assetUrl(SITE.logo)],
    description:
      'Bahçelievler Sevinç Dershanesi; Bahçelievler, İstanbul’da LGS ve YKS hazırlık, 6-12. sınıf ve mezun programları, VIP sınıflar, deneme kulübü, birebir özel ders ve rehberlik hizmeti veren özel öğretim kursudur.',
    telephone: SITE.phoneE164,
    email: SITE.email,
    priceRange: '₺₺',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.district,
      addressRegion: SITE.address.city,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    hasMap: SITE.mapsUrl,
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name: `${name}, İstanbul` })),
    sameAs: [SITE.instagram, SITE.abdPage],
    parentOrganization: {
      '@type': 'Organization',
      name: SITE.parent.name,
      url: SITE.parent.url,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phoneE164,
        email: SITE.email,
        contactType: 'customer service',
        areaServed: 'TR',
        availableLanguage: ['Turkish'],
      },
    ],
    knowsAbout: [
      'YKS hazırlık',
      'TYT',
      'AYT',
      'LGS hazırlık',
      'Özel ders',
      'Deneme sınavı',
      'Rehberlik ve psikolojik danışmanlık',
    ],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: pageUrl(),
    name: SITE.name,
    inLanguage: 'tr-TR',
    publisher: { '@id': ORG_ID },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
