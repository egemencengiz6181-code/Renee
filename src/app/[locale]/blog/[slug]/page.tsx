import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight, Clock, Phone } from 'lucide-react';
import { Link } from '@/navigation';
import { locales } from '@/config/locales';
import { SITE, isServiceSlug } from '@/config/site';
import { posts, getPost, formatDate, type BlogBlock } from '@/content/blog';
import RichText, { stripLinks } from '@/components/blog/RichText';
import JsonLd from '@/components/shared/JsonLd';
import { assetUrl, breadcrumbJsonLd, buildMetadata, faqJsonLd, pageUrl, ORG_ID } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    locale,
    type: 'article',
    publishedTime: post.date,
    modifiedTime: post.updated,
    keywords: post.keywords,
    image: { url: post.cover.src, width: post.cover.width, height: post.cover.height, alt: post.cover.alt },
  });
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="text-base md:text-lg leading-[1.85] text-foreground/75 mb-6">
          <RichText text={block.text} />
        </p>
      );
    case 'h2':
      return (
        <h2 id={block.id} className="scroll-mt-28 text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-12 mb-5">
          {block.text}
        </h2>
      );
    case 'h3':
      return <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-3">{block.text}</h3>;
    case 'ul':
    case 'ol': {
      const Tag = block.type;
      return (
        <Tag className={`${block.type === 'ol' ? 'list-decimal' : 'list-disc'} pl-6 space-y-2.5 mb-6 text-base md:text-lg leading-relaxed text-foreground/75 marker:text-[#E35205]`}>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case 'callout':
      return (
        <div className="my-6 rounded-2xl border-l-4 border-[#E35205] bg-[#E35205]/[0.06] px-5 py-4 text-sm md:text-base text-foreground/80">
          <RichText text={block.text} />
        </div>
      );
    case 'cta':
      return (
        <aside className="my-12 rounded-3xl bg-gradient-to-br from-[#E35205] to-[#A03500] p-7 md:p-10 text-white">
          <p className="text-2xl md:text-3xl font-bold tracking-tight mb-3">{block.title}</p>
          <p className="text-white/85 mb-6">{block.text}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={SITE.phoneHref} className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#A03500] font-semibold">
              <Phone className="w-4 h-4" /> {SITE.phone}
            </a>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/50 text-white font-semibold hover:bg-white/10">
              İletişim formu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const st = await getTranslations({ locale, namespace: 'Services' });
  const toc = post.content.filter((b): b is Extract<BlogBlock, { type: 'h2' }> => b.type === 'h2');
  const related = post.related.filter(isServiceSlug);
  const others = posts.filter((p) => p.slug !== post.slug);
  const url = pageUrl(`/blog/${post.slug}`);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: [assetUrl(post.cover.src)],
    datePublished: post.date,
    dateModified: post.updated,
    inLanguage: 'tr-TR',
    keywords: post.keywords.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    author: { '@type': 'Organization', name: SITE.name, url: pageUrl() },
    publisher: { '@id': ORG_ID },
    articleBody: post.content
      .map((b) => ('text' in b ? stripLinks(b.text) : 'items' in b ? b.items.map(stripLinks).join(' ') : ''))
      .join(' '),
  };

  return (
    <div className="min-h-screen pt-28 md:pt-36 pb-24">
      <JsonLd data={articleLd} />
      <JsonLd data={faqJsonLd(post.faq)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Ana Sayfa', path: '' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <article className="max-w-3xl mx-auto px-6">
        <nav aria-label="Sayfa yolu" className="mb-8 text-sm text-foreground/45">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-[#E35205]">Ana Sayfa</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/blog" className="hover:text-[#E35205]">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground/70 line-clamp-1">{post.category}</li>
          </ol>
        </nav>

        <header className="mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E35205]/10 text-[#E35205] text-xs font-bold mb-5">{post.category}</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.15] text-slate-900 dark:text-white mb-6">
            {post.title}
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 leading-relaxed mb-6">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/50">
            <span>{SITE.name}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readingMinutes} dk okuma</span>
          </div>
        </header>

        <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-3xl overflow-hidden mb-10 border border-black/5 dark:border-white/10">
          <Image src={post.cover.src} alt={post.cover.alt} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>

        {toc.length > 2 && (
          <nav aria-label="İçindekiler" className="mb-10 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E35205] mb-4">İçindekiler</p>
            <ol className="space-y-2 text-sm">
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-foreground/65 hover:text-[#E35205] transition-colors">{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div>
          {post.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        <section aria-labelledby="sss" className="mt-14">
          <h2 id="sss" className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Sık Sorulan Sorular</h2>
          <div className="space-y-3">
            {post.faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-5">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 dark:text-white flex items-start justify-between gap-4">
                  {f.q}
                  <span className="text-[#E35205] transition-transform group-open:rotate-45 text-xl leading-none" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-foreground/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="ilgili-programlar" className="mt-14">
            <h2 id="ilgili-programlar" className="text-xl font-bold text-slate-900 dark:text-white mb-5">İlgili Programlar</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((s) => (
                <Link key={s} href={`/services/${s}`} className="rounded-2xl border border-black/5 dark:border-white/10 p-5 hover:border-[#E35205]/40 transition-colors">
                  <p className="font-bold text-slate-900 dark:text-white mb-1">{st(`items.${s}.title`)}</p>
                  <p className="text-xs text-foreground/55 line-clamp-2">{st(`items.${s}.description`)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="diger-yazilar" className="mt-14 pt-10 border-t border-black/5 dark:border-white/10">
          <h2 id="diger-yazilar" className="text-xl font-bold text-slate-900 dark:text-white mb-5">Diğer Yazılar</h2>
          <ul className="space-y-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group inline-flex items-start gap-2 text-foreground/75 hover:text-[#E35205]">
                  <ArrowRight className="w-4 h-4 mt-1 shrink-0 group-hover:translate-x-1 transition-transform" />
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground/60 hover:text-[#E35205]">
            <ArrowLeft className="w-4 h-4" /> Tüm yazılar
          </Link>
        </section>
      </article>
    </div>
  );
}
