import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { Link } from '@/navigation';
import { SITE } from '@/config/site';
import JsonLd from '@/components/shared/JsonLd';
import { faqJsonLd } from '@/lib/seo';

export const HOME_FAQ = [
  {
    q: 'Bahçelievler Sevinç Dershanesi nerede?',
    a: `Kurumumuz ${SITE.address.full} adresindedir. Bahçelievler merkez, Şirinevler, Kocasinan, Siyavuşpaşa ve Yenibosna’dan kolayca ulaşılabilir. Telefon: ${SITE.phone}.`,
  },
  {
    q: 'Bahçelievler’de hangi sınıflar için kurs veriyorsunuz?',
    a: '6, 7 ve 8. sınıf (LGS hazırlık), 9, 10, 11 ve 12. sınıf ile mezun (YKS hazırlık) programlarımız; 8. ve 12. sınıf VIP programlarımız, deneme kulübü ve birebir özel ders hizmetimiz bulunur.',
  },
  {
    q: 'YKS hazırlık programında kaç deneme yapılıyor?',
    a: '12. sınıf ve mezun programlarında 26 TYT + 14 AYT olmak üzere toplam 40 deneme sınavı yapılır. Her denemeden sonra rehberlik birimi öğrenciye özel “sıfır hata kitapçığı” hazırlar.',
  },
  {
    q: 'LGS kursunda neler var?',
    a: '8. sınıf LGS programında haftada 12 saat ders, yılda 30 deneme, soru çözüm günleri, psikolog eşliğinde seanslar ve iki haftada bir veli görüşmesi yapılır. 8. Sınıf VIP programında ek olarak yılda 40 saat birebir özel ders verilir.',
  },
  {
    q: 'VIP program nedir?',
    a: 'VIP programda grup derslerine ek olarak yılda 40 saat birebir özel ders, haftada bir gün koç çalışması ve haftada iki gün danışman öğretmenle çevrim içi takip toplantısı yapılır.',
  },
  {
    q: 'Bahçelievler Sevinç Dershanesi’nin yasal unvanı nedir?',
    a: `Kurumumuzun yasal unvanı “${SITE.legalName}”dur ve ${SITE.parent.name} bünyesinde hizmet vermektedir.`,
  },
  {
    q: 'Ön görüşme ücretli mi?',
    a: 'Hayır. Seviye ve hedef değerlendirmesi için yapılan ön görüşme ücretsizdir. Telefonla, WhatsApp’tan veya web sitemizdeki form ile randevu alabilirsiniz.',
  },
];

export default function LocalSeo() {
  return (
    <section aria-labelledby="bolge-baslik" className="py-20 md:py-28 relative">
      <JsonLd data={faqJsonLd(HOME_FAQ)} />
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">Bahçelievler / İstanbul</p>
          <h2 id="bolge-baslik" className="text-3xl md:text-5xl font-bold tracking-tighter text-slate-900 dark:text-white mb-6 leading-tight">
            Bahçelievler’de YKS ve LGS kursu
          </h2>
          <div className="space-y-4 text-foreground/65 leading-relaxed">
            <p>
              <strong className="text-foreground">{SITE.name}</strong>, Bahçelievler’de ortaokul ve lise öğrencilerine{' '}
              <Link href="/services/8-sinif" className="text-[#E35205] hover:underline">LGS hazırlık</Link>,{' '}
              <Link href="/services/12-sinif" className="text-[#E35205] hover:underline">YKS hazırlık</Link> ve{' '}
              <Link href="/services/mezun" className="text-[#E35205] hover:underline">mezun programları</Link> sunan bir özel öğretim kursudur.
              Deneyimli öğretmen kadromuz, yapay zeka destekli deneme analizi ve psikolog destekli rehberlik sistemimizle her öğrenciyi
              hedefine göre takip ediyoruz.
            </p>
            <p>
              Daha yakın takip isteyen öğrenciler için{' '}
              <Link href="/services/12-sinif-vip" className="text-[#E35205] hover:underline">VIP programlar</Link>, eksik konular için{' '}
              <Link href="/services/ozel-ders" className="text-[#E35205] hover:underline">birebir özel ders</Link> ve tüm sınıflara açık{' '}
              <Link href="/services/deneme-kulubu" className="text-[#E35205] hover:underline">deneme kulübü</Link> seçeneklerimiz bulunur.
            </p>
          </div>

          <h3 className="mt-10 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-foreground/50">Öğrenci aldığımız semtler</h3>
          <ul className="flex flex-wrap gap-2">
            {SITE.areaServed.map((area) => (
              <li key={area} className="px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 text-sm text-foreground/70">
                {area}
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-3xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-6 space-y-3">
            <p className="flex items-start gap-3 text-sm text-foreground/75">
              <MapPin className="w-5 h-5 text-[#E35205] shrink-0" />
              <span>{SITE.address.full}</span>
            </p>
            <a href={SITE.phoneHref} className="flex items-center gap-3 text-sm font-semibold text-foreground hover:text-[#E35205]">
              <Phone className="w-5 h-5 text-[#E35205] shrink-0" />
              {SITE.phone}
            </a>
            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-[#E35205]">
              Yol tarifi ve iletişim <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Sık Sorulan Sorular</h2>
          <div className="space-y-3">
            {HOME_FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-5">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 dark:text-white flex items-start justify-between gap-4">
                  {f.q}
                  <span className="text-[#E35205] transition-transform group-open:rotate-45 text-xl leading-none" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#E35205]">
            YKS ve LGS rehber yazılarımız <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
