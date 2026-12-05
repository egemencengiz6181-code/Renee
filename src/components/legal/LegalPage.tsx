import { Link } from '@/navigation';
import { SITE, LEGAL_PAGES } from '@/config/site';
import JsonLd from '@/components/shared/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';

/** Yasal metinlerde tekrar eden veri sorumlusu kimlik kartı */
export function ControllerCard() {
  return (
    <dl className="not-prose my-6 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-x-6 gap-y-3 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-6 text-sm">
      <dt className="font-semibold text-foreground/60">Veri Sorumlusu / Yasal Unvan</dt>
      <dd className="text-foreground">{SITE.legalName}</dd>
      <dt className="font-semibold text-foreground/60">Marka</dt>
      <dd className="text-foreground">{SITE.name} ({SITE.parent.name} bünyesinde)</dd>
      <dt className="font-semibold text-foreground/60">Adres</dt>
      <dd className="text-foreground">{SITE.address.full}</dd>
      <dt className="font-semibold text-foreground/60">Telefon</dt>
      <dd><a href={SITE.phoneHref} className="text-[#E35205] hover:underline">{SITE.phone}</a></dd>
      <dt className="font-semibold text-foreground/60">E-posta</dt>
      <dd><a href={`mailto:${SITE.email}`} className="text-[#E35205] hover:underline break-all">{SITE.email}</a></dd>
      <dt className="font-semibold text-foreground/60">Web</dt>
      <dd><a href={SITE.url} className="text-[#E35205] hover:underline break-all">{SITE.url.replace('https://', '')}</a></dd>
    </dl>
  );
}

export default function LegalPage({
  title,
  path,
  intro,
  children,
}: {
  title: string;
  path: string;
  intro: string;
  children: React.ReactNode;
}) {
  const links = [
    { href: LEGAL_PAGES.privacy, label: 'Gizlilik Politikası' },
    { href: LEGAL_PAGES.kvkk, label: 'KVKK Aydınlatma Metni' },
    { href: LEGAL_PAGES.cookies, label: 'Çerez Politikası' },
  ];

  return (
    <div className="min-h-screen pt-28 md:pt-36 pb-24">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Ana Sayfa', path: '' }, { name: title, path }])} />
      <article className="max-w-3xl mx-auto px-6">
        <header className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E35205] mb-4">Yasal Bilgiler</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">{title}</h1>
          <p className="text-foreground/60 leading-relaxed">{intro}</p>
          <p className="mt-4 text-sm text-foreground/45">Son güncelleme: {SITE.legalUpdated}</p>
        </header>

        <div className="legal-content">{children}</div>

        <nav aria-label="Diğer yasal metinler" className="mt-14 pt-8 border-t border-black/5 dark:border-white/10 flex flex-wrap gap-3">
          {links
            .filter((l) => l.href !== path)
            .map((l) => (
              <Link key={l.href} href={l.href} className="px-4 py-2 rounded-full border border-black/10 dark:border-white/10 text-sm text-foreground/70 hover:text-[#E35205] hover:border-[#E35205]/40">
                {l.label}
              </Link>
            ))}
        </nav>
      </article>
    </div>
  );
}
