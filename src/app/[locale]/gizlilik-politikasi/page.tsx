import type { Metadata } from 'next';
import { Link } from '@/navigation';
import { SITE, LEGAL_PAGES } from '@/config/site';
import LegalPage, { ControllerCard } from '@/components/legal/LegalPage';
import { buildMetadata } from '@/lib/seo';

const TITLE = 'Gizlilik Politikası';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: TITLE,
    description: `${SITE.name} (${SITE.legalName}) web sitesi gizlilik politikası: hangi bilgileri topladığımız, nasıl kullandığımız ve haklarınız.`,
    path: LEGAL_PAGES.privacy,
    locale,
  });
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title={TITLE}
      path={LEGAL_PAGES.privacy}
      intro={`${SITE.url.replace('https://', '')} adresindeki web sitesi, ${SITE.legalName} (“${SITE.name}”, “Kurum”, “biz”) tarafından işletilmektedir. Bu politika, sitemizi ziyaret ettiğinizde ve formlarımızı kullandığınızda kişisel bilgilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar.`}
    >
      <h2 id="kimlik">1. Siteyi İşleten Kurum</h2>
      <ControllerCard />

      <h2 id="toplanan">2. Topladığımız Bilgiler</h2>
      <h3>a) Sizin ilettiğiniz bilgiler</h3>
      <p>
        İletişim formu, “Randevu Al / Ön Görüşme” formu veya kayıt formunu doldurduğunuzda ad-soyad, telefon, e-posta, öğrencinin sınıfı ve okulu,
        ilgilendiğiniz program ve mesajınızın içeriği gibi bilgileri toplarız. Bu bilgileri yalnızca siz gönderdiğinizde alırız.
      </p>
      <h3>b) Otomatik olarak toplanan bilgiler</h3>
      <p>
        Sitemizi ziyaret ettiğinizde sunucu kayıtlarında IP adresi, tarayıcı türü, ziyaret edilen sayfalar ve ziyaret zamanı gibi teknik bilgiler tutulabilir.
        Ayrıca çerezler ve benzeri teknolojiler kullanılabilir; ayrıntılar için <Link href={LEGAL_PAGES.cookies}>Çerez Politikası</Link>’na bakınız.
      </p>

      <h2 id="kullanim">3. Bilgileri Nasıl Kullanıyoruz?</h2>
      <ul>
        <li>Bilgi, ön görüşme ve kayıt taleplerinize telefon, WhatsApp veya e-posta ile geri dönüş yapmak,</li>
        <li>Size en uygun eğitim programını önermek ve kayıt sürecini yürütmek,</li>
        <li>Sitenin güvenliğini sağlamak, kötüye kullanımı ve spam gönderimlerini önlemek,</li>
        <li>Sitenin performansını ölçmek ve içeriklerimizi geliştirmek,</li>
        <li>Yasal yükümlülüklerimizi yerine getirmek.</li>
      </ul>
      <p>Kişisel bilgilerinizi <strong>satmayız ve kiralamayız</strong>.</p>

      <h2 id="reklam">4. Reklam ve Ölçüm Hizmetleri</h2>
      <p>
        Kurumumuzu tanıtmak amacıyla Google Ads gibi çevrim içi reklam hizmetlerinden yararlanabiliriz. Bu hizmetler, reklamların etkinliğini ölçmek için
        çerezler ve benzeri teknolojiler kullanabilir. Google’ın verileri nasıl kullandığını{' '}
        <a href="https://policies.google.com/technologies/partner-sites?hl=tr" target="_blank" rel="noopener noreferrer">Google İş Ortağı Sitelerindeki Veri Kullanımı</a>{' '}
        sayfasından öğrenebilir; kişiselleştirilmiş reklamları{' '}
        <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> üzerinden kapatabilirsiniz.
        Reklam ve analiz amaçlı çerezler yalnızca mevzuatın gerektirdiği hallerde onayınızla kullanılır.
      </p>

      <h2 id="paylasim">5. Bilgilerin Paylaşılması</h2>
      <p>Bilgileriniz yalnızca aşağıdaki durumlarda ve gerekli olduğu ölçüde paylaşılır:</p>
      <ul>
        <li>Bağlı bulunduğumuz {SITE.parent.name} bünyesindeki ilgili birimlerle (talebinizin yanıtlanması ve kayıt süreçleri için),</li>
        <li>Web barındırma, e-posta ve yazılım gibi hizmet aldığımız tedarikçilerle (yalnızca hizmetin sunulması amacıyla),</li>
        <li>Yasal bir zorunluluk halinde yetkili kamu kurumlarıyla.</li>
      </ul>

      <h2 id="guvenlik">6. Bilgi Güvenliği</h2>
      <p>
        Sitemiz HTTPS (SSL/TLS) ile şifrelenmiş bağlantı üzerinden hizmet verir. Form verileri şifreli bağlantıyla iletilir ve yalnızca yetkili personel
        tarafından erişilebilir. Bununla birlikte internet üzerinden yapılan hiçbir iletimin %100 güvenli olduğu garanti edilemez.
      </p>

      <h2 id="cocuklar">7. Reşit Olmayanların Bilgileri</h2>
      <p>
        Hizmetlerimiz ortaokul ve lise öğrencilerine yöneliktir. 18 yaşından küçük öğrencilere ilişkin kayıt işlemleri veli veya yasal temsilci aracılığıyla
        yürütülür. Formları veli/yasal temsilcinin doldurmasını öneririz.
      </p>

      <h2 id="saklama">8. Saklama Süresi</h2>
      <p>
        Form aracılığıyla iletilen bilgiler talebiniz sonuçlanana ve ilgili mevzuatta öngörülen süreler dolana kadar saklanır; bu sürelerin sonunda silinir
        veya anonim hale getirilir.
      </p>

      <h2 id="haklar">9. Haklarınız</h2>
      <p>
        6698 sayılı KVKK kapsamında kişisel verilerinize erişme, düzeltilmesini veya silinmesini isteme gibi haklara sahipsiniz. Haklarınız ve başvuru
        yöntemi <Link href={LEGAL_PAGES.kvkk}>KVKK Aydınlatma Metni</Link>’nde ayrıntılı olarak açıklanmıştır.
      </p>

      <h2 id="dis-baglantilar">10. Üçüncü Taraf Bağlantılar</h2>
      <p>
        Sitemizde Google Haritalar, Instagram ve {SITE.parent.name} gibi üçüncü taraf sitelere bağlantılar bulunabilir. Bu sitelerin gizlilik uygulamalarından
        sorumlu değiliz; ilgili sitelerin politikalarını incelemenizi öneririz.
      </p>

      <h2 id="degisiklik">11. Değişiklikler</h2>
      <p>Bu politikayı gerektiğinde güncelleyebiliriz. Güncel sürüm her zaman bu sayfada, güncelleme tarihiyle birlikte yayımlanır.</p>

      <h2 id="iletisim">12. İletişim</h2>
      <p>
        Gizlilik ile ilgili sorularınız için <a href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine yazabilir veya{' '}
        <a href={SITE.phoneHref}>{SITE.phone}</a> numaralı telefondan bize ulaşabilirsiniz.
      </p>
    </LegalPage>
  );
}
