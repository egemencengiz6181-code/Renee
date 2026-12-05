import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from '@/navigation';
import { posts, formatDate } from '@/content/blog';
import JsonLd from '@/components/shared/JsonLd';
import { breadcrumbJsonLd, buildMetadata, pageUrl, ORG_ID } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Blog' });
  return buildMetadata({ title: t('meta_title'), description: t('meta_description'), path: '/blog', locale });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Blog' });
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Bahçelievler Sevinç Dershanesi Blogu',
    url: pageUrl('/blog'),
    inLanguage: 'tr-TR',
    publisher: { '@id': ORG_ID },
    blogPost: sorted.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: pageUrl(`/blog/${p.slug}`),
      datePublished: p.date,
    })),
  };

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 relative overflow-hidden">
      <JsonLd data={blogLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Ana Sayfa', path: '' }, { name: 'Blog', path: '/blog' }])} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[400px] bg-[#E35205]/5 rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-14 md:mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E35205] mb-4">Bahçelievler Sevinç Dershanesi</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            {t('title_prefix')}{' '}
            <span className="bg-gradient-to-r from-[#FF9E7F] via-[#E35205] to-[#A03500] bg-clip-text text-transparent">
              {t('title_highlight')}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/50 font-light max-w-2xl mx-auto">
            Bahçelievler’de YKS ve LGS hazırlığı, dershane seçimi, VIP program ve özel ders üzerine rehber yazılar.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {sorted.map((post, i) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] hover:border-[#E35205]/30 transition-colors"
            >
              <Link href={`/blog/${post.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
                <Image
                  src={post.cover.src}
                  alt={post.cover.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={i === 0}
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#E35205] text-white text-xs font-bold">
                  {post.category}
                </span>
              </Link>
              <div className="flex flex-col flex-1 p-6 md:p-7">
                <div className="flex items-center gap-3 text-xs text-foreground/45 mb-3">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readingMinutes} dk okuma
                  </span>
                </div>
                <h2 className="text-xl font-bold leading-snug mb-3 text-slate-900 dark:text-white">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#E35205] transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-foreground/55 leading-relaxed mb-6 flex-1">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E35205]"
                  aria-label={`${post.title} yazısını oku`}
                >
                  Yazıyı oku
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
