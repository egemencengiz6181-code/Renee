// Kurumun tüm iletişim / yasal bilgileri tek yerde.
// Footer, iletişim sayfası, yasal metinler ve JSON-LD şemaları buradan okur;
// bir bilgi değişirse yalnızca bu dosyayı güncellemek yeterli.

export const SITE = {
  url: 'https://www.bahcelievlersevinc.com',
  locale: 'tr',

  /** Ziyaretçiye gösterilen marka adı */
  name: 'Bahçelievler Sevinç Dershanesi',
  shortName: 'Sevinç Dershanesi',
  /** Yasal (resmi) unvan */
  legalName: 'Bahçelievler Sevinç Vip Özel Öğretim Kursu',

  /** Bağlı olduğu kurum grubu */
  parent: {
    name: 'ABD Eğitim Kurumları',
    url: 'https://www.abdegitimkurumlari.com',
  },
  /** ABD Eğitim Kurumları sitesindeki kurum sayfası */
  abdPage: 'https://www.abdegitimkurumlari.com/kurumlarimiz/bahcelievler-sevinc',

  /** ABD Eğitim Kurumları kurum sayfasında yayımlanan e-posta adresi */
  email: 'info@abdegitimkurumlari.com',

  phone: '0(212) 505 40 01',
  phoneE164: '+902125054001',
  phoneHref: 'tel:+902125054001',

  whatsapp: '0543 509 41 51',
  whatsappHref: 'https://wa.me/905435094151',

  address: {
    /** ABD Eğitim Kurumları kurum sayfasındaki adresle birebir aynı */
    full: 'Haznedar, Bahçelievler Mahallesi, Bağcılar Caddesi No:11, Bahçelievler/İstanbul',
    street: 'Bahçelievler Mahallesi, Bağcılar Caddesi No:11',
    district: 'Bahçelievler',
    city: 'İstanbul',
    postalCode: '34180',
    country: 'TR',
  },
  geo: { lat: 41.0086328, lng: 28.8686463 },

  mapsUrl:
    'https://www.google.com/maps/place/Bah%C3%A7elievler+Sevin%C3%A7+Kurs/@41.0086328,28.8686463,15z/data=!4m2!3m1!1s0x0:0xbe4d7f5f49bb04b4',
  mapsEmbed:
    'https://maps.google.com/maps?q=Bah%C3%A7elievler+Sevin%C3%A7+Kurs,+Ba%C4%9Fc%C4%B1lar+Caddesi+No:11,+Bah%C3%A7elievler/%C4%B0stanbul&t=&z=16&ie=UTF8&iwloc=&output=embed',

  instagram: 'https://www.instagram.com/sevincbahcelievlerkurs',

  logo: '/logos/Sevinc-Kurs-Logo.png',
  ogImage: '/okul/okul.jpeg',

  /** Yerel SEO: hizmet verilen çevre semtler */
  areaServed: [
    'Bahçelievler',
    'Şirinevler',
    'Yenibosna',
    'Kocasinan',
    'Siyavuşpaşa',
    'Soğanlı',
    'Çobançeşme',
    'Hürriyet',
    'Zafer',
    'Fevzi Çakmak',
    'Güngören',
    'Bakırköy',
    'Bağcılar',
  ],

  legalUpdated: '05.12.2026',
} as const;

/** Sitenin yayında olan program (hizmet) sayfaları — messages/tr.json → Services.items ile birebir. */
export const SERVICE_SLUGS = [
  '6-sinif',
  '7-sinif',
  '8-sinif',
  '9-sinif',
  '10-sinif',
  '11-sinif',
  '12-sinif',
  'mezun',
  '8-sinif-vip',
  '12-sinif-vip',
  'deneme-kulubu',
  'ozel-ders',
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(slug);
}

/** Yasal sayfa yolları */
export const LEGAL_PAGES = {
  privacy: '/gizlilik-politikasi',
  kvkk: '/kvkk-aydinlatma-metni',
  cookies: '/cerez-politikasi',
} as const;
