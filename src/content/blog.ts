// Blog yazıları. Metin içinde [bağlantı metni](/services/8-sinif) biçimi
// site içi bağlantıya dönüşür (locale öneki otomatik eklenir).

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; text: string }
  | { type: 'cta'; title: string; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  category: 'YKS' | 'LGS' | 'Rehber';
  keywords: string[];
  date: string; // ISO
  updated: string; // ISO
  readingMinutes: number;
  cover: { src: string; width: number; height: number; alt: string };
  content: BlogBlock[];
  faq: { q: string; a: string }[];
  related: string[]; // program slug'ları
}

const SCHOOL_COVER = {
  src: '/okul/okul.jpeg',
  width: 1360,
  height: 1020,
};

export const posts: BlogPost[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'bahcelievler-yks-kursu-secerken-dikkat-edilmesi-gerekenler',
    title: 'Bahçelievler YKS Kursu Seçerken Dikkat Edilmesi Gereken 9 Kriter',
    metaTitle: 'Bahçelievler YKS Kursu Seçimi: Dershane Seçerken 9 Kriter',
    description:
      'Bahçelievler’de YKS kursu veya dershane ararken nelere bakmalısınız? Deneme sayısı, sınıf mevcudu, rehberlik, ulaşım ve başarı geçmişi dahil 9 kriterlik kontrol listesi.',
    excerpt:
      'Bahçelievler’de YKS’ye hazırlanacak bir dershane seçerken reklam vaatlerinin ötesine bakmak gerekir. Bu rehberde ders saatinden deneme analizine kadar 9 somut kriteri tek tek ele alıyoruz.',
    category: 'YKS',
    keywords: [
      'bahçelievler yks kursu',
      'bahçelievler dershane',
      'bahçelievler dershane tavsiye',
      'yks kursu nasıl seçilir',
      'şirinevler yks kursu',
      'tyt ayt hazırlık bahçelievler',
    ],
    date: '2026-12-05',
    updated: '2026-12-05',
    readingMinutes: 7,
    cover: {
      ...SCHOOL_COVER,
      alt: 'Bahçelievler Sevinç Dershanesi’nde YKS deneme sınavına giren öğrenciler',
    },
    content: [
      {
        type: 'p',
        text: 'Bahçelievler, Şirinevler, Yenibosna ve Siyavuşpaşa çevresinde onlarca kurs merkezi var. Hepsi “başarı” vaat ediyor; fakat YKS gibi iki oturumlu, uzun soluklu bir sınavda farkı yaratan şey vaat değil, sistemdir. Doğru Bahçelievler YKS kursunu seçmek, öğrencinin bir yılını (mezunlar için çoğu zaman en kritik yılını) doğrudan etkiler.',
      },
      {
        type: 'p',
        text: 'Aşağıdaki 9 kriteri, kurum ziyaretine giderken yanınızda götürebileceğiniz bir kontrol listesi olarak düşünün. Her maddenin altına, görüşmede sormanız gereken soruyu da ekledik.',
      },
      { type: 'h2', id: 'ders-saati', text: '1. Haftalık ders saati ve yıllık toplam saat' },
      {
        type: 'p',
        text: 'YKS’de TYT ve AYT birlikte geniş bir müfredatı kapsar. Haftalık ders saati düşük bir programda konular yetişmez; aşırı yüksek bir programda ise öğrencinin kendi soru çözümüne zaman kalmaz. Önemli olan, sınıf seviyesine göre kademeli artan bir yapıdır.',
      },
      {
        type: 'p',
        text: 'Örneğin Bahçelievler Sevinç Dershanesi’nde [11. sınıf programı](/services/11-sinif) haftada 14 saat, [12. sınıf programı](/services/12-sinif) haftada 16 saat, [mezun programı](/services/mezun) ise haftada 18 saat ders ve ders sonrası etütle ilerler. Mezun programında 36 haftada toplam 648 saatlik eğitim planlanır.',
      },
      { type: 'callout', text: 'Sorun: “Bu programda yıllık toplam kaç saat ders ve kaç saat soru çözümü var?”' },
      { type: 'h2', id: 'deneme-sayisi', text: '2. Deneme sayısı ve — daha önemlisi — deneme analizi' },
      {
        type: 'p',
        text: 'Deneme sınavı sayısı tek başına bir kalite göstergesi değildir. Asıl soru, denemeden sonra ne olduğudur. Yanlış yapılan sorular branş öğretmeniyle çözülüyor mu? Öğrencinin sık tekrar eden hataları raporlanıyor mu?',
      },
      {
        type: 'p',
        text: '12. sınıf ve mezun programlarımızda 26 TYT + 14 AYT olmak üzere toplam 40 deneme yapılır. Her deneme sonrasında rehberlik birimi öğrenciye özel “sıfır hata kitapçığı” çıkarır; yapay zeka destekli sistemle her 10 denemedeki yanlış ve boş sorular analiz edilerek kişiye özel bir soru bankası hazırlanır.',
      },
      { type: 'callout', text: 'Sorun: “Denemeden sonra öğrencim ve ben hangi raporu alacağız?”' },
      { type: 'h2', id: 'sinif-mevcudu', text: '3. Sınıf mevcudu ve bireysel ilgi' },
      {
        type: 'p',
        text: 'Kalabalık sınıfta öğrenci soru soramaz, öğretmen de kimin nerede takıldığını göremez. Küçük gruplar veya randevulu ek dersler, özellikle eksik konusu olan öğrenciler için belirleyicidir. Sevinç’te öğrencilere gruplar halinde Randevulu Eğitim Programı (REP) kapsamında ek dersler verilir; ihtiyaca göre [birebir özel ders](/services/ozel-ders) yönlendirmesi yapılır.',
      },
      { type: 'h2', id: 'rehberlik', text: '4. Rehberlik ve psikolojik destek gerçekten var mı?' },
      {
        type: 'p',
        text: 'YKS maratonunda motivasyon düşüşü ve sınav kaygısı, akademik eksik kadar puan kaybettirir. Broşürde “rehberlik” yazması yetmez; kaç haftada bir görüşme yapıldığını, kimin yaptığını ve veliye nasıl dönüldüğünü sorun.',
      },
      {
        type: 'p',
        text: 'Kurumumuzda her öğrenciyle psikolog eşliğinde düzenli seanslar, iki haftada bir grup halinde psikodrama çalışması ve 15 günde bir danışman öğretmenle birlikte öğrenci analizi yapılır. Ayrıntılar [rehberlik sayfamızda](/rehberlik).',
      },
      { type: 'h2', id: 'veli-iletisimi', text: '5. Veli ile iletişim düzeni' },
      {
        type: 'p',
        text: 'Velinin süreci takip edebilmesi, öğrencinin istikrarını korur. İyi bir kurum devamsızlığı, deneme sonuçlarını ve ödev durumunu düzenli paylaşır. Bizde sınıf danışman öğretmenleri iki haftada bir veliyle telefonla görüşür, yılda iki kez genel veli toplantısı yapılır ve öğrencinin kuruma giriş-çıkışları sistem üzerinden raporlanır.',
      },
      { type: 'h2', id: 'ogretmen-kadrosu', text: '6. Öğretmen kadrosunun istikrarı' },
      {
        type: 'p',
        text: 'Yıl ortasında öğretmen değişen bir sınıfta konu akışı bozulur. Görüşmede branş öğretmenlerinin kaç yıldır kurumda olduğunu ve soru çözüm saatlerine hangi öğretmenlerin katıldığını sorun. Mümkünse bir deneme dersine katılın.',
      },
      { type: 'h2', id: 'ulasim', text: '7. Ulaşım: Bahçelievler içinden kolay erişim' },
      {
        type: 'p',
        text: 'Haftada dört-beş gün gidip gelinecek bir kurumda yolda geçen süre, çalışma süresinden çalınır. Bahçelievler Sevinç Dershanesi, Bahçelievler Mahallesi Bağcılar Caddesi No:11’de; Bahçelievler merkez, Şirinevler, Kocasinan ve Siyavuşpaşa’dan kısa sürede ulaşılabilecek bir konumda. Yol tarifi için [iletişim sayfamıza](/contact) bakabilirsiniz.',
      },
      { type: 'h2', id: 'basari-gecmisi', text: '8. Doğrulanabilir başarı geçmişi' },
      {
        type: 'p',
        text: '“Binlerce öğrenci” gibi genel ifadeler yerine isim, yıl ve derece gibi doğrulanabilir bilgiler isteyin. 2026 YKS’de Türkiye 303.’sü öğrencimiz Abdullah Yıldırım bu yaklaşımın somut bir örneği; diğer sonuçlar [başarılarımız sayfasında](/references).',
      },
      { type: 'h2', id: 'program-cesitliligi', text: '9. Seviyeye uygun program seçeneği' },
      {
        type: 'p',
        text: 'Her öğrenci aynı tempoya uymaz. Erken başlayan 9-10. sınıf öğrencisi için temel odaklı, 12. sınıf ve mezun için yoğun, hedefi yüksek öğrenci için ise birebir destekli seçenekler olmalı. Bu nedenle [9. sınıf](/services/9-sinif) ve [10. sınıf](/services/10-sinif) programlarımızın yanında [12. sınıf VIP](/services/12-sinif-vip) programı da sunuyoruz.',
      },
      { type: 'h2', id: 'ozet', text: 'Özet: Kurum ziyaretinde sorulacaklar' },
      {
        type: 'ol',
        items: [
          'Yıllık toplam ders ve soru çözüm saati kaç?',
          'Kaç TYT ve AYT denemesi yapılıyor, analiz nasıl paylaşılıyor?',
          'Sınıf mevcudu kaç, birebir destek nasıl planlanıyor?',
          'Rehberlik görüşmeleri hangi sıklıkta ve kimlerle yapılıyor?',
          'Veliye hangi kanallardan, ne sıklıkla bilgi veriliyor?',
          'Öğretmen kadrosu yıl boyunca sabit mi?',
          'Evden kuruma ulaşım ne kadar sürüyor?',
          'Geçmiş yıllardaki dereceler doğrulanabilir mi?',
          'Öğrencinin seviyesine en uygun program hangisi?',
        ],
      },
      {
        type: 'cta',
        title: 'Bahçelievler’de YKS hazırlığına bizimle başlayın',
        text: 'Ücretsiz ön görüşmede öğrencinin seviyesini birlikte değerlendirip en uygun programı belirleyelim.',
      },
    ],
    faq: [
      {
        q: 'Bahçelievler’de YKS kursuna ne zaman başlamak gerekir?',
        a: 'İdeal olan 11. sınıfta TYT ve AYT temelini kurmaya başlamaktır; 9. ve 10. sınıfta okul derslerine destekle erken başlamak 12. sınıftaki yükü belirgin biçimde azaltır. Mezunlar için yoğun program sınavdan yaklaşık bir yıl önce başlar.',
      },
      {
        q: 'YKS kursunda kaç deneme yapılması yeterlidir?',
        a: 'Sayıdan çok düzenlilik ve analiz önemlidir. Bahçelievler Sevinç Dershanesi’nde 12. sınıf ve mezun programlarında 26 TYT + 14 AYT olmak üzere toplam 40 deneme yapılır ve her deneme sonrasında öğrenciye özel hata analizi çıkarılır.',
      },
      {
        q: 'Bahçelievler Sevinç Dershanesi nerede?',
        a: 'Kurumumuz Bahçelievler Mahallesi, Bağcılar Caddesi No:11, Bahçelievler/İstanbul adresindedir. Telefon: 0(212) 505 40 01.',
      },
    ],
    related: ['12-sinif', 'mezun', '12-sinif-vip'],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'bahcelievler-lgs-kursu-8-sinif-lgs-hazirlik-rehberi',
    title: 'Bahçelievler LGS Kursu: 8. Sınıf İçin Adım Adım LGS Hazırlık Rehberi',
    metaTitle: 'Bahçelievler LGS Kursu ve 8. Sınıf LGS Hazırlık Rehberi',
    description:
      'Bahçelievler’de LGS’ye hazırlanan 8. sınıf öğrencileri ve veliler için dönem dönem çalışma planı, deneme stratejisi, net hesaplama mantığı ve LGS kursu seçimi.',
    excerpt:
      'LGS, ortaokul hayatının ilk büyük sınavı. Bu rehberde 8. sınıfı dönemlere ayırarak neyin ne zaman yapılması gerektiğini, denemelerin nasıl değerlendirileceğini ve velinin rolünü anlatıyoruz.',
    category: 'LGS',
    keywords: [
      'bahçelievler lgs kursu',
      'lgs hazırlık',
      '8. sınıf lgs kursu',
      'lgs çalışma programı',
      'bahçelievler 8. sınıf dershane',
      'şirinevler lgs kursu',
    ],
    date: '2026-12-05',
    updated: '2026-12-05',
    readingMinutes: 8,
    cover: {
      ...SCHOOL_COVER,
      alt: 'Bahçelievler LGS kursunda deneme sınavı çözen 8. sınıf öğrencileri',
    },
    content: [
      {
        type: 'p',
        text: 'Liselere Geçiş Sistemi (LGS) kapsamındaki merkezi sınav, öğrencinin hangi lisede okuyacağını belirleyen ve genellikle haziran ayında yapılan bir sınavdır. Sınav günü kadar önemli olan, 8. sınıf boyunca kurulan çalışma düzenidir. Bu rehber, Bahçelievler’de LGS’ye hazırlanan öğrenciler ve veliler için hazırlandı.',
      },
      {
        type: 'callout',
        text: 'Sınav tarihi, soru sayıları ve puanlama kuralları her yıl Millî Eğitim Bakanlığı tarafından duyurulur. Planlama yaparken MEB’in güncel LGS kılavuzunu mutlaka kontrol edin.',
      },
      { type: 'h2', id: 'sinav-yapisi', text: 'LGS’nin yapısını doğru tanımak' },
      {
        type: 'p',
        text: 'Son yıllarda uygulanan formatta sınav iki oturumdan oluşur: sözel bölümde Türkçe, T.C. İnkılap Tarihi ve Atatürkçülük, Din Kültürü ve Ahlak Bilgisi ile yabancı dil; sayısal bölümde matematik ve fen bilimleri soruları yer alır. Toplamda 90 soru sorulur ve üç yanlış cevap bir doğru cevabı götürür.',
      },
      {
        type: 'p',
        text: 'Bu yapı iki şey söyler: Birincisi, matematik ve fen gibi katsayısı yüksek derslerdeki her net değerlidir. İkincisi, emin olunmayan soruda rastgele işaretlemek risklidir; deneme sürecinde “boş bırakma disiplini” de çalışılmalıdır.',
      },
      { type: 'h2', id: 'donem-plani', text: '8. sınıfı dönemlere ayırarak planlamak' },
      { type: 'h3', text: 'Eylül – Kasım: Temel ve konu tamamlama' },
      {
        type: 'p',
        text: 'Okulda işlenen konular aynı hafta kursta pekiştirilmeli. Bu dönemde hedef hız değil, kavrayıştır. Her konunun ardından kısa konu testleri çözmek, eksikleri erken görmeyi sağlar.',
      },
      { type: 'h3', text: 'Aralık – Şubat: Deneme temposuna geçiş' },
      {
        type: 'p',
        text: 'Düzenli genel denemeler başlar. Her denemeden sonra yanlış ve boş sorular konu bazında listelenmeli; aynı konudan tekrar eden hatalar “öncelikli tekrar” listesine alınmalıdır. Yarıyıl tatili, ilk dönem eksiklerini kapatmak için en verimli zamandır.',
      },
      { type: 'h3', text: 'Mart – Mayıs: Yoğun tekrar ve sınav provası' },
      {
        type: 'p',
        text: 'Yeni konu kalmamalı. Haftada en az bir tam deneme, gerçek sınav saatinde ve süre tutularak çözülmeli. Paragraf ve yeni nesil soru pratiği her gün sürdürülmeli.',
      },
      { type: 'h3', text: 'Son haftalar: Sakinlik ve rutin' },
      {
        type: 'p',
        text: 'Uyku düzeni sınav saatine göre ayarlanmalı, ağır yeni çalışmalar yerine hafif tekrar ve özgüven çalışması yapılmalı. Bu dönemde rehberlik görüşmeleri sınav kaygısını yönetmede belirleyicidir.',
      },
      { type: 'h2', id: 'deneme-stratejisi', text: 'Deneme sınavlarından gerçekten fayda sağlamak' },
      {
        type: 'ul',
        items: [
          'Her denemeyi gerçek sınav koşullarında, süre tutarak çözün.',
          'Netten çok “hangi konuda neden yanlış yaptım?” sorusuna odaklanın.',
          'Aynı hatanın üç denemede tekrar etmesi, o konunun yeniden çalışılması gerektiğini gösterir.',
          'Süre yetmiyorsa, soru sırası stratejisini (önce kolaylar) deneyerek geliştirin.',
          'Denemelerin sonuçlarını grafikle takip edin; tek bir kötü deneme değil, eğilim önemlidir.',
        ],
      },
      {
        type: 'p',
        text: 'Bahçelievler Sevinç Dershanesi’nin [8. sınıf LGS programında](/services/8-sinif) yılda 30 deneme yapılır; [deneme kulübüne](/services/deneme-kulubu) katılan öğrenciler ek denemelerle pratik yapar. Her denemenin ardından rehberlik birimi öğrenciye özel “sıfır hata kitapçığı” hazırlar.',
      },
      { type: 'h2', id: 'haftalik-plan', text: 'Örnek haftalık çalışma çerçevesi' },
      {
        type: 'ul',
        items: [
          'Hafta içi her gün: 1 saat matematik veya fen konu tekrarı + 40 soru.',
          'Hafta içi her gün: 20-30 dakika paragraf ve Türkçe soru pratiği.',
          'Haftada 3 gün: İnkılap Tarihi, Din Kültürü ve İngilizce kısa tekrarlar.',
          'Hafta sonu: Kurs dersleri + bir genel deneme + deneme analizi.',
          'Haftada bir gün: Bilinçli dinlenme; hiç ders çalışılmayan yarım gün.',
        ],
      },
      {
        type: 'p',
        text: 'Bu çerçeve her öğrenciye birebir uymaz; okul saatleri, öğrencinin seviyesi ve hedef lise puanı dikkate alınarak kişiselleştirilmelidir. Kurumumuzda haftalık soru takip çizelgeleri öğrencinin dosyasına işlenir ve danışman öğretmen tarafından kontrol edilir.',
      },
      { type: 'h2', id: 'veli-rolu', text: 'Velinin rolü: Baskı değil, düzen' },
      {
        type: 'p',
        text: 'LGS sürecinde velinin en büyük katkısı, evde sakin ve düzenli bir ortam sağlamaktır. Deneme sonuçlarını başka öğrencilerle kıyaslamak yerine öğrencinin kendi gelişimini takip etmek motivasyonu korur. Kurumla düzenli iletişim kurmak da önemlidir; sınıf danışman öğretmenlerimiz iki haftada bir velilerle telefonla görüşür.',
      },
      { type: 'h2', id: 'erken-baslangic', text: '6. ve 7. sınıfta erken başlamak avantaj mı?' },
      {
        type: 'p',
        text: 'Evet. LGS soruları 8. sınıf müfredatından gelse de okuduğunu anlama, problem çözme ve çalışma alışkanlığı yıllar içinde kazanılır. [6. sınıf](/services/6-sinif) ve [7. sınıf](/services/7-sinif) programlarımız bu temeli kurmak için tasarlandı; 7. sınıfın ikinci döneminde 8. sınıfa kayıt yaptıran öğrencilerle LGS hazırlık derslerine başlanır.',
      },
      { type: 'h2', id: 'kurs-secimi', text: 'Bahçelievler’de LGS kursu seçerken' },
      {
        type: 'p',
        text: 'Deneme sayısı, analiz sistemi, rehberlik ve psikolojik destek, sınıf mevcudu ve ulaşım kolaylığı en önemli kriterlerdir. Daha yakın takip isteyen öğrenciler için [8. sınıf VIP programı](/services/8-sinif-vip) yılda 40 saat birebir özel ders ve haftalık koç çalışması içerir.',
      },
      {
        type: 'cta',
        title: 'LGS hazırlığını şansa bırakmayın',
        text: 'Bahçelievler Sevinç Dershanesi’nde ücretsiz seviye görüşmesi için bize ulaşın.',
      },
    ],
    faq: [
      {
        q: 'LGS’de kaç yanlış bir doğruyu götürür?',
        a: 'Son yıllarda uygulanan kurala göre LGS’de üç yanlış cevap bir doğru cevabı götürür. Kesin kurallar için MEB’in ilgili yılın sınav kılavuzunu kontrol etmek gerekir.',
      },
      {
        q: 'Bahçelievler LGS kursunda haftada kaç saat ders var?',
        a: 'Bahçelievler Sevinç Dershanesi 8. sınıf programında haftada 12 saat ders, hafta içi bir gün etüt ve yılda 30 deneme bulunur. 8. sınıf VIP programında haftada 14 saat ders ve yılda 40 saat birebir özel ders verilir.',
      },
      {
        q: 'LGS’ye hazırlığa ne zaman başlanmalı?',
        a: 'Yoğun hazırlık 8. sınıfın başında başlar; ancak 6. ve 7. sınıfta okuma, problem çözme ve düzenli çalışma alışkanlığı kazanmak 8. sınıftaki yükü önemli ölçüde hafifletir.',
      },
    ],
    related: ['8-sinif', '8-sinif-vip', 'deneme-kulubu'],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'vip-dershane-mi-ozel-ders-mi-12-sinif-ve-mezun',
    title: 'VIP Dershane mi, Özel Ders mi? 12. Sınıf ve Mezunlar İçin Doğru Tercih',
    metaTitle: 'VIP Dershane mi Özel Ders mi? Bahçelievler YKS Rehberi',
    description:
      'Bahçelievler’de YKS’ye hazırlanan 12. sınıf ve mezun öğrenciler için VIP dershane, klasik dershane ve birebir özel ders karşılaştırması: avantajlar, dezavantajlar ve kime hangisi uygun.',
    excerpt:
      'Hedef yüksek, zaman kısıtlı. Klasik dershane, VIP program ve birebir özel ders arasındaki farkları; öğrencinin seviyesine ve çalışma alışkanlığına göre hangisinin daha uygun olduğunu karşılaştırıyoruz.',
    category: 'Rehber',
    keywords: [
      'vip dershane bahçelievler',
      'bahçelievler özel ders',
      'mezun yks kursu bahçelievler',
      'vip yks programı',
      'özel ders mi dershane mi',
      'bahçelievler özel öğretim kursu',
    ],
    date: '2026-12-05',
    updated: '2026-12-05',
    readingMinutes: 6,
    cover: {
      ...SCHOOL_COVER,
      alt: 'Bahçelievler VIP YKS programında öğretmen eşliğinde çalışan öğrenciler',
    },
    content: [
      {
        type: 'p',
        text: '12. sınıfa gelen ya da mezun olup YKS’ye yeniden hazırlanan öğrencilerin ailelerinin en sık sorduğu soru şu: “Dershane mi, VIP program mı, yoksa tamamen özel ders mi?” Doğru cevap öğrenciden öğrenciye değişir. Bu yazıda üç modeli tarafsız biçimde karşılaştırıyor, hangi profile hangisinin uygun olduğunu anlatıyoruz.',
      },
      { type: 'h2', id: 'klasik-dershane', text: 'Klasik dershane (grup dersi) modeli' },
      {
        type: 'p',
        text: 'Öğrenci belirli bir programla, sınıf arkadaşlarıyla birlikte ders görür; denemeler, soru çözüm saatleri ve rehberlik pakete dahildir.',
      },
      {
        type: 'ul',
        items: [
          'Artıları: Müfredatın tamamı planlı biçimde işlenir; deneme ve rekabet ortamı motive eder; maliyet görece düşüktür.',
          'Eksileri: Ders temposu sınıf ortalamasına göre ayarlanır; belirgin eksiği olan öğrenci geride kalabilir.',
          'Kime uygun: Düzenli çalışabilen, temeli büyük ölçüde oturmuş öğrenciler.',
        ],
      },
      {
        type: 'p',
        text: 'Bahçelievler Sevinç Dershanesi’nde [12. sınıf](/services/12-sinif) programı haftada 16 saat, [mezun](/services/mezun) programı haftada 18 saat ders ve 40 deneme ile bu modelin yoğun bir örneğidir.',
      },
      { type: 'h2', id: 'ozel-ders', text: 'Birebir özel ders modeli' },
      {
        type: 'p',
        text: 'Öğretmen yalnızca bir öğrenciyle çalışır; program tamamen öğrencinin eksiklerine göre kurulur.',
      },
      {
        type: 'ul',
        items: [
          'Artıları: Tam kişiselleştirme, hızlı eksik kapatma, öğrencinin rahatça soru sorabilmesi.',
          'Eksileri: Tek başına kullanıldığında deneme sistemi, rekabet ortamı ve rehberlik eksik kalabilir; saat başı maliyet yüksektir.',
          'Kime uygun: Belirli derslerde ciddi eksiği olan veya grup ortamında verim alamayan öğrenciler.',
        ],
      },
      {
        type: 'p',
        text: '[Özel ders programımız](/services/ozel-ders), seviye ve eksik analiziyle başlayıp her dersin ardından güncellenen kişisel bir planla ilerler.',
      },
      { type: 'h2', id: 'vip-program', text: 'VIP dershane modeli: İkisinin birleşimi' },
      {
        type: 'p',
        text: 'VIP program, grup dersinin planlı yapısını birebir desteğin kişiselleştirmesiyle birleştirir. Öğrenci hem sınıf ortamında müfredatı takip eder hem de eksik olduğu konularda düzenli özel ders alır.',
      },
      {
        type: 'p',
        text: 'Örneğin [12. Sınıf VIP programımızda](/services/12-sinif-vip) haftada 16 saat ders, 26 TYT + 14 AYT toplam 40 deneme, yılda 40 saat birebir özel ders, haftada bir gün koç çalışması ve haftada iki gün danışman öğretmenle çevrim içi takip toplantısı bulunur.',
      },
      {
        type: 'ul',
        items: [
          'Artıları: Planlı müfredat + kişisel eksik kapatma + yakın takip.',
          'Eksileri: Klasik programa göre daha yüksek maliyet; öğrencinin yoğun tempoya hazır olması gerekir.',
          'Kime uygun: Hedefi yüksek (ör. tıp, hukuk, ilk 10 bin) olan ya da geçen yıl hedefini kıl payı kaçıran mezunlar.',
        ],
      },
      { type: 'h2', id: 'karar', text: 'Karar verirken sorulacak 4 soru' },
      {
        type: 'ol',
        items: [
          'Öğrencinin eksikleri birkaç derste mi yoğunlaşıyor, yoksa geneline mi yayılmış?',
          'Öğrenci grup ortamında soru sorabiliyor ve verim alabiliyor mu?',
          'Düzenli deneme ve analiz sistemi programın içinde mi?',
          'Rehberlik ve motivasyon desteğine ne kadar ihtiyaç var?',
        ],
      },
      {
        type: 'p',
        text: 'Eksikleri genele yayılmış ve motivasyon desteğine ihtiyaç duyan bir öğrenci için yalnızca özel ders genellikle yetmez; deneme, rehberlik ve sınıf ortamı da gerekir. Temeli sağlam ama birkaç derste takılan bir öğrenci için ise klasik program + hedefli özel ders ya da VIP program daha verimli olur.',
      },
      { type: 'h2', id: 'mezunlar', text: 'Mezunlar için özel not' },
      {
        type: 'p',
        text: 'Mezun yılında en büyük risk, zamanın yapılandırılmamasıdır. Okul olmadığı için gün boyu süren bir düzen kurulmazsa çalışma verimi düşer. Mezun programımızda salı, çarşamba ve perşembe günleri 6 saatlik derslerin ardından öğretmen gözetiminde etüt yapılır; psikolog eşliğinde düzenli seanslar motivasyonu korur.',
      },
      {
        type: 'cta',
        title: 'Hangi model size uygun? Birlikte karar verelim',
        text: 'Ücretsiz ön görüşmede deneme sonuçlarını inceleyip öğrenciye en uygun programı önerelim.',
      },
    ],
    faq: [
      {
        q: 'VIP dershane ile normal dershane arasındaki fark nedir?',
        a: 'VIP programda grup derslerine ek olarak öğrenciye düzenli birebir özel ders, koç çalışması ve daha sık takip toplantısı eklenir. Bahçelievler Sevinç Dershanesi 12. Sınıf VIP programında yılda 40 saat özel ders ve haftalık koç çalışması bulunur.',
      },
      {
        q: 'Sadece özel ders alarak YKS’ye hazırlanılabilir mi?',
        a: 'Mümkündür ancak deneme sistemi, rehberlik ve sınav provası ayrıca planlanmalıdır. Çoğu öğrenci için özel dersi bir kurum programıyla birlikte almak daha verimlidir.',
      },
      {
        q: 'Bahçelievler’de mezun YKS kursu var mı?',
        a: 'Evet. Bahçelievler Sevinç Dershanesi mezun programında haftada 18 saat ders, ders sonrası etüt, 26 TYT + 14 AYT toplam 40 deneme ve psikolog destekli rehberlik sunar.',
      },
    ],
    related: ['12-sinif-vip', 'ozel-ders', 'mezun'],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

/** '2026-12-05' → '5 Aralık 2026' (sunucu/istemci saat diliminden bağımsız) */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
