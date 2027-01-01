// Menüdeki sıra ve sayfalar buradan yönetilir.
// Yeni bir satır eklemek hem menü bağlantısını hem de sayfasını oluşturur.
// altMenu olan başlıklar açılır menüdür; id değerleri birbirinden farklı olmalı.

export const solMenu = [
  {
    id: "buket",
    ad: "Buketler",
    altMenu: [
      { slug: "buketler", ad: "Tüm buketler", aciklama: "Gül, papatya ve karışık buketler." },
      { slug: "gul-buketleri", ad: "Gül buketleri", aciklama: "Kırmızı, beyaz ve pembe gül buketleri." },
      { slug: "papatya-buketleri", ad: "Papatya buketleri", aciklama: "Papatya ve gerbera buketleri." },
      { slug: "karisik-buketler", ad: "Karışık buketler", aciklama: "Mevsim çiçeklerinden karışık buketler." },
    ],
  },
  { slug: "kutulu-cicekler", ad: "Kutulu çiçekler", aciklama: "Kutuda güller ve kutuda çiçek aranjmanları." },
  {
    id: "saksi",
    ad: "Saksı çiçekleri",
    altMenu: [
      { slug: "saksi-cicekleri", ad: "Tüm saksı çiçekleri", aciklama: "Orkideler ve salon bitkileri." },
      { slug: "orkideler", ad: "Orkideler", aciklama: "Saksıda tek ve çift dallı orkideler." },
      { slug: "salon-bitkileri", ad: "Salon bitkileri", aciklama: "Yuka, benjamin ve şeflera." },
    ],
  },
];

export const sagMenu = [
  {
    id: "celenk",
    ad: "Çelenkler",
    altMenu: [
      { slug: "celenkler", ad: "Tüm çelenkler", aciklama: "Açılış, düğün ve cenaze çelenkleri." },
      { slug: "acilis-celenkleri", ad: "Açılış", aciklama: "Yeni iş yerleri için açılış çelenkleri." },
      { slug: "dugun-celenkleri", ad: "Düğün ve nikâh", aciklama: "Düğün, nişan ve nikâh salonları için çelenkler." },
      { slug: "cenaze-celenkleri", ad: "Cenaze", aciklama: "Cenaze ve taziye çelenkleri." },
      { slug: "ferforje", ad: "Ferforje", aciklama: "Metal ayaklı ferforje çiçek aranjmanları." },
    ],
  },
  {
    id: "ozel-gun",
    ad: "Özel günler",
    altMenu: [
      { slug: "dogum-gunu", ad: "Doğum günü", aciklama: "Doğum günü için çiçekler." },
      { slug: "yil-donumu", ad: "Yıl dönümü", aciklama: "Yıl dönümü için çiçekler." },
      { slug: "soz-ve-kiz-isteme", ad: "Söz ve kız isteme", aciklama: "Kız isteme, söz ve nişan çiçekleri." },
      { slug: "gelin-buketi", ad: "Gelin buketi", aciklama: "Düğün ve nikâh için gelin buketleri." },
      { slug: "gelin-arabasi", ad: "Gelin arabası", aciklama: "Gelin arabası çiçek süslemesi." },
      { slug: "gecmis-olsun", ad: "Geçmiş olsun", aciklama: "Hasta ziyareti ve iyi dilekler için çiçekler." },
      { slug: "sevgililer-gunu", ad: "Sevgililer Günü", aciklama: "14 Şubat için çiçekler." },
      { slug: "kadinlar-gunu", ad: "Kadınlar Günü", aciklama: "8 Mart için çiçekler." },
      { slug: "anneler-gunu", ad: "Anneler Günü", aciklama: "Anneler Günü için çiçekler." },
      { slug: "ogretmenler-gunu", ad: "Öğretmenler Günü", aciklama: "24 Kasım için çiçekler." },
      { slug: "yilbasi", ad: "Yılbaşı", aciklama: "Kokina ve yılbaşı çiçekleri." },
    ],
  },
  { slug: "iletisim", ad: "İletişim", aciklama: "Bize ulaşın." },
];

export const menu = [...solMenu, ...sagMenu];
export const sayfalar = menu.flatMap((oge) => oge.altMenu ?? [oge]);

export const sayfaBul = (slug) => sayfalar.find((sayfa) => sayfa.slug === slug);

// Menüdeki kısa ad ("Açılış") sayfa başlığında tek başına anlaşılmıyorsa uzun hali
const uzunBasliklar = {
  "saksi-cicekleri": "Saksı çiçekleri",
  "acilis-celenkleri": "Açılış çelenkleri",
  "dugun-celenkleri": "Düğün ve nikâh çelenkleri",
  "cenaze-celenkleri": "Cenaze çelenkleri",
  "gecmis-olsun": "Geçmiş olsun çiçekleri",
  "dogum-gunu": "Doğum günü çiçekleri",
  "yil-donumu": "Yıl dönümü çiçekleri",
  "soz-ve-kiz-isteme": "Söz ve kız isteme çiçekleri",
};
export const baslikBul = ({ slug, ad }) => uzunBasliklar[slug] ?? ad;
