import type { Metadata } from 'next';
import { Link } from '@/navigation';
import { SITE, LEGAL_PAGES } from '@/config/site';
import LegalPage, { ControllerCard } from '@/components/legal/LegalPage';
import { buildMetadata } from '@/lib/seo';

const TITLE = 'KVKK Aydınlatma Metni';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: TITLE,
    description: `${SITE.legalName} tarafından 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.`,
    path: LEGAL_PAGES.kvkk,
    locale,
  });
}

export default function KvkkPage() {
  return (
    <LegalPage
      title={TITLE}
      path={LEGAL_PAGES.kvkk}
      intro={`Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) md. 10 ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, veri sorumlusu sıfatıyla ${SITE.legalName} tarafından hazırlanmıştır.`}
    >
      <h2 id="veri-sorumlusu">1. Veri Sorumlusu</h2>
      <ControllerCard />

      <h2 id="islenen-veriler">2. İşlenen Kişisel Veri Kategorileri</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Kategori</th><th>Örnek veriler</th><th>İlgili kişi</th></tr>
          </thead>
          <tbody>
            <tr><td>Kimlik</td><td>Ad, soyad; kayıt sürecinde T.C. kimlik numarası, doğum tarihi</td><td>Öğrenci, veli, aday</td></tr>
            <tr><td>İletişim</td><td>Telefon numarası, e-posta adresi, adres</td><td>Veli, öğrenci, aday, ziyaretçi</td></tr>
            <tr><td>Eğitim bilgileri</td><td>Sınıf, okul, hedef program, deneme sonuçları, devam bilgisi</td><td>Öğrenci, aday</td></tr>
            <tr><td>Talep / şikâyet</td><td>Form ve mesajlarda iletilen talep içerikleri</td><td>Veli, aday, ziyaretçi</td></tr>
            <tr><td>Finans</td><td>Ödeme ve fatura bilgileri (kayıt halinde)</td><td>Veli</td></tr>
            <tr><td>Görsel kayıt</td><td>Kurum binasındaki güvenlik kamerası kayıtları</td><td>Kurumu ziyaret edenler</td></tr>
            <tr><td>İşlem güvenliği</td><td>IP adresi, tarayıcı bilgisi, sunucu kayıtları</td><td>Web sitesi ziyaretçisi</td></tr>
            <tr><td>Özel nitelikli (yalnızca gerekli hallerde)</td><td>Rehberlik ve psikolojik danışmanlık hizmeti kapsamında sağlık bilgisi</td><td>Öğrenci</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="amaclar">3. Kişisel Verilerin İşlenme Amaçları</h2>
      <ul>
        <li>Ön görüşme, bilgi ve kayıt taleplerinin alınması, yanıtlanması ve geri dönüş yapılması,</li>
        <li>Kayıt işlemlerinin yürütülmesi ve öğrenci sözleşmesinin kurulması ve ifası,</li>
        <li>Eğitim-öğretim faaliyetlerinin planlanması, deneme sınavlarının uygulanması ve sonuçlarının değerlendirilmesi,</li>
        <li>Rehberlik ve psikolojik danışmanlık hizmetlerinin sunulması, velinin bilgilendirilmesi,</li>
        <li>Millî Eğitim Bakanlığı mevzuatı başta olmak üzere yasal yükümlülüklerin yerine getirilmesi,</li>
        <li>Finans, muhasebe ve faturalandırma süreçlerinin yürütülmesi,</li>
        <li>Fiziksel mekân ve bilgi güvenliğinin sağlanması,</li>
        <li>Açık rıza verilmesi halinde kampanya, duyuru ve tanıtım iletişimi yapılması,</li>
        <li>Web sitesinin işletilmesi, güvenliğinin sağlanması ve performansının ölçülmesi.</li>
      </ul>

      <h2 id="hukuki-sebep">4. Toplama Yöntemi ve Hukuki Sebepler</h2>
      <p>
        Kişisel verileriniz; web sitemizdeki iletişim ve ön görüşme formları, telefon ve WhatsApp görüşmeleri, e-posta, kurumumuzda doldurulan kayıt formları,
        güvenlik kameraları ve çerezler aracılığıyla, kısmen veya tamamen otomatik yollarla ya da veri kayıt sisteminin parçası olarak otomatik olmayan yollarla toplanır.
      </p>
      <p>Bu veriler KVKK md. 5 ve md. 6’da yer alan aşağıdaki hukuki sebeplere dayanılarak işlenir:</p>
      <ul>
        <li>Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (md. 5/2-c),</li>
        <li>Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması (md. 5/2-ç),</li>
        <li>Bir hakkın tesisi, kullanılması veya korunması için zorunlu olması (md. 5/2-e),</li>
        <li>İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaatimiz için zorunlu olması (md. 5/2-f),</li>
        <li>Yukarıdaki sebeplerin bulunmadığı hallerde (ör. pazarlama iletişimi, isteğe bağlı çerezler) açık rızanız (md. 5/1),</li>
        <li>Özel nitelikli kişisel veriler bakımından md. 6’da öngörülen şartlar ve gerektiğinde açık rızanız.</li>
      </ul>

      <h2 id="aktarim">5. Kişisel Verilerin Aktarılması</h2>
      <p>Kişisel verileriniz yukarıdaki amaçlarla sınırlı olarak ve KVKK md. 8 ve md. 9’a uygun şekilde aşağıdaki alıcı gruplarına aktarılabilir:</p>
      <ul>
        <li>Bağlı bulunduğumuz {SITE.parent.name} bünyesindeki ilgili birimlere (kayıt, muhasebe ve yönetim süreçleri için),</li>
        <li>Yetkili kamu kurum ve kuruluşlarına (Millî Eğitim Bakanlığı, vergi daireleri, yargı mercileri vb.) yasal yükümlülükler kapsamında,</li>
        <li>Hizmet aldığımız tedarikçilere: web barındırma, e-posta, bulut, muhasebe ve yazılım hizmet sağlayıcıları.</li>
      </ul>
      <p>
        Web sitemizin barındırma ve e-posta altyapısı yurt dışında sunucuları bulunan hizmet sağlayıcılar üzerinden çalışabilir. Bu hallerde aktarım,
        KVKK md. 9’da öngörülen güvencelere (ör. Kurul tarafından ilan edilen standart sözleşmeler) uygun şekilde ya da kanunun izin verdiği diğer hallerde gerçekleştirilir.
      </p>

      <h2 id="saklama">6. Saklama Süresi</h2>
      <p>
        Kişisel veriler, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı ve saklama süreleri boyunca muhafaza edilir. Kayıt
        yaptırmayan adaylara ait ön görüşme verileri en geç iki eğitim-öğretim yılı sonunda; diğer veriler ise mevzuattaki süreler dolduğunda silinir, yok edilir veya anonim hale getirilir.
      </p>

      <h2 id="haklar">7. KVKK md. 11 Kapsamındaki Haklarınız</h2>
      <p>Veri sorumlusuna başvurarak;</p>
      <ol>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
        <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
        <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>KVKK md. 7’deki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>5. ve 6. maddeler uyarınca yapılan işlemlerin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>Münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
        <li>Kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
      </ol>
      <p>haklarına sahipsiniz.</p>

      <h2 id="basvuru">8. Başvuru Yöntemi</h2>
      <p>
        Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak; kimliğinizi tespit edici bilgilerle birlikte
        yazılı olarak <strong>{SITE.address.full}</strong> adresine elden veya noter aracılığıyla iletebilir ya da <a href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine
        e-posta (tercihen güvenli elektronik imza veya sistemimizde kayıtlı e-posta adresiniz üzerinden) gönderebilirsiniz.
      </p>
      <p>
        Başvurularınız, talebin niteliğine göre en kısa sürede ve en geç <strong>30 gün</strong> içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet
        gerektirmesi halinde Kişisel Verileri Koruma Kurulu tarafından belirlenen tarife uygulanabilir.
      </p>
      <p>
        Web sitemizde kullanılan çerezler hakkında bilgi için <Link href={LEGAL_PAGES.cookies}>Çerez Politikası</Link>’nı, genel gizlilik ilkelerimiz için{' '}
        <Link href={LEGAL_PAGES.privacy}>Gizlilik Politikası</Link>’nı inceleyebilirsiniz.
      </p>
    </LegalPage>
  );
}
