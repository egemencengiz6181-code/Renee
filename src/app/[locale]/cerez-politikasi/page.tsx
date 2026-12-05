import type { Metadata } from 'next';
import { Link } from '@/navigation';
import { SITE, LEGAL_PAGES } from '@/config/site';
import LegalPage from '@/components/legal/LegalPage';
import { buildMetadata } from '@/lib/seo';

const TITLE = 'Çerez Politikası';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: TITLE,
    description: `${SITE.name} web sitesinde kullanılan çerezler, kullanım amaçları ve çerez tercihlerinizi nasıl yönetebileceğiniz.`,
    path: LEGAL_PAGES.cookies,
    locale,
  });
}

export default function CookiePage() {
  return (
    <LegalPage
      title={TITLE}
      path={LEGAL_PAGES.cookies}
      intro={`Bu politika, ${SITE.legalName} tarafından işletilen ${SITE.url.replace('https://', '')} web sitesinde kullanılan çerezleri ve benzeri teknolojileri açıklar.`}
    >
      <h2 id="nedir">1. Çerez Nedir?</h2>
      <p>
        Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır. Sitenin düzgün çalışmasını, tercihlerinizin
        hatırlanmasını ve sitenin nasıl kullanıldığının anlaşılmasını sağlar.
      </p>

      <h2 id="turler">2. Kullandığımız Çerez Türleri</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Tür</th><th>Amaç</th><th>Hukuki sebep</th><th>Süre</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Zorunlu çerezler</td>
              <td>Sitenin çalışması, dil tercihi (NEXT_LOCALE), güvenlik ve tema (açık/koyu) tercihinin hatırlanması</td>
              <td>KVKK md. 5/2-c ve 5/2-f</td>
              <td>Oturum – 1 yıl</td>
            </tr>
            <tr>
              <td>Üçüncü taraf içerik çerezleri</td>
              <td>Sayfalara gömülü Google Haritalar haritasının gösterilmesi</td>
              <td>Meşru menfaat / açık rıza</td>
              <td>Sağlayıcının belirlediği süre</td>
            </tr>
            <tr>
              <td>Analiz ve reklam çerezleri</td>
              <td>Ziyaret istatistikleri ve Google Ads gibi reklam kampanyalarının etkinliğinin ölçülmesi (kullanılması halinde)</td>
              <td>Açık rıza (KVKK md. 5/1)</td>
              <td>Sağlayıcının belirlediği süre (genellikle 90 gün – 2 yıl)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ucuncu-taraf">3. Üçüncü Taraf Hizmetler</h2>
      <ul>
        <li>
          <strong>Google Haritalar</strong> — Konumumuzu göstermek için kullanılır.{' '}
          <a href="https://policies.google.com/privacy?hl=tr" target="_blank" rel="noopener noreferrer">Google Gizlilik Politikası</a>
        </li>
        <li>
          <strong>Google Ads</strong> (kullanılması halinde) — Reklam dönüşümlerinin ölçülmesi.{' '}
          <a href="https://policies.google.com/technologies/ads?hl=tr" target="_blank" rel="noopener noreferrer">Google’ın reklam çerezleri</a>
        </li>
      </ul>

      <h2 id="yonetim">4. Çerezleri Nasıl Yönetebilirsiniz?</h2>
      <p>Tarayıcınızın ayarlarından çerezleri silebilir veya engelleyebilirsiniz:</p>
      <ul>
        <li><a href="https://support.google.com/chrome/answer/95647?hl=tr" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
        <li><a href="https://support.apple.com/tr-tr/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
        <li><a href="https://support.mozilla.org/tr/kb/cerezleri-silme-web-sitelerinin-bilgilerini-kaldirma" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
        <li><a href="https://support.microsoft.com/tr-tr/microsoft-edge" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
      </ul>
      <p>Kişiselleştirilmiş Google reklamlarını <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> sayfasından kapatabilirsiniz.</p>
      <p>Zorunlu çerezleri engellemeniz halinde sitenin bazı bölümleri düzgün çalışmayabilir.</p>

      <h2 id="haklar">5. Haklarınız ve İletişim</h2>
      <p>
        Çerezler aracılığıyla işlenen kişisel verilerinize ilişkin haklarınız <Link href={LEGAL_PAGES.kvkk}>KVKK Aydınlatma Metni</Link>’nde açıklanmıştır.
        Sorularınız için <a href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine yazabilirsiniz.
      </p>
    </LegalPage>
  );
}
