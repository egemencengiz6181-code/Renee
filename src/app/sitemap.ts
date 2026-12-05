import type { MetadataRoute } from 'next';
import { SERVICE_SLUGS, LEGAL_PAGES } from '@/config/site';
import { posts } from '@/content/blog';
import { pageUrl, assetUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
    lastModified: Date = now,
    images?: string[],
  ): MetadataRoute.Sitemap[number] => ({
    url: pageUrl(path),
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages: { 'tr-TR': pageUrl(path) } },
    ...(images ? { images: images.map(assetUrl) } : {}),
  });

  return [
    entry('', 1.0, 'weekly', now, ['/okul/okul.jpeg', '/slider/basari-bina.jpeg', '/slider/yks-303-abdullah-yildirim.jpeg']),
    entry('/services', 0.9, 'monthly'),
    ...SERVICE_SLUGS.map((slug) => entry(`/services/${slug}`, 0.85, 'monthly')),
    entry('/about', 0.7, 'monthly'),
    entry('/rehberlik', 0.7, 'monthly'),
    entry('/references', 0.7, 'monthly'),
    entry('/contact', 0.8, 'yearly'),
    entry('/blog', 0.7, 'weekly'),
    ...posts.map((p) => entry(`/blog/${p.slug}`, 0.7, 'monthly', new Date(p.updated), [p.cover.src])),
    entry(LEGAL_PAGES.privacy, 0.3, 'yearly'),
    entry(LEGAL_PAGES.kvkk, 0.3, 'yearly'),
    entry(LEGAL_PAGES.cookies, 0.3, 'yearly'),
  ];
}
