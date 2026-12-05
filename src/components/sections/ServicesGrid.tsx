import { getTranslations } from 'next-intl/server';
import ReneeServiceCard from '@/components/ui/renee-service-card';
import { SERVICE_SLUGS } from '@/config/site';
import { Link } from '@/navigation';
import { ArrowRight } from 'lucide-react';

const serviceSlugs = SERVICE_SLUGS;

export default async function ServicesSection() {
  const t = await getTranslations('Services');

  const services = serviceSlugs
    // Çeviri dosyasında karşılığı olmayan slug'ları atla (aksi halde sayfa render sırasında patlıyor)
    .filter((slug) => t.has(`items.${slug}.title`) && t.has(`items.${slug}.features`))
    .map((slug) => {
      const features = t.raw(`items.${slug}.features`);
      return {
        slug,
        title: t(`items.${slug}.title`),
        description: t(`items.${slug}.description`),
        href: `/services/${slug}`,
        features: (Array.isArray(features) ? (features as string[]) : []).slice(0, 4),
      };
    });

  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14 md:mb-24">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">{t('title')}</h2>
          <p className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white">{t('subtitle')}</p>
        </div>

        {/* Mobil: kompakt 2 sütun (12 adet 420px'lik çevirmeli kart mobilde çok uzun bir boşluk yaratıyordu) */}
        <ul className="grid grid-cols-2 gap-3 sm:hidden">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={service.href}
                className="flex h-full flex-col rounded-2xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-black/[0.03] dark:from-white/[0.04] to-primary/10 p-4 active:scale-[0.98] transition-transform"
              >
                <span className="text-base font-bold text-slate-900 dark:text-white">{service.title}</span>
                <span className="mt-1.5 text-xs leading-snug text-foreground/60 line-clamp-3">{service.features[0]}{service.features[1] ? ` · ${service.features[1]}` : ''}</span>
                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#E35205]">
                  İncele <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden sm:flex flex-wrap justify-center gap-6 md:gap-8">
          {services.map((service) => (
            <div key={service.slug} className="w-full sm:w-[calc(50%-12px)] md:w-[calc(50%-16px)] lg:w-[calc(25%-24px)]">
              <ReneeServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
