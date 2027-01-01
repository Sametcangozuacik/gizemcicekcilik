import { isletme, siteAdresi } from "./isletme";
import { baslikBul, sayfaBul } from "./menu";
import { kapakFoto } from "./urunler";

// Google bu listeyi sıralamada kullanmaz; bazı küçük arama motorları okur.
// Google için asıl önemli olan başlıklar ve sayfadaki metinlerdir.
export const anahtarKelimeler = [
  "Çumra çiçekçi",
  "Konya çiçekçi",
  "Konya Çumra çiçekçi",
  "Çumra çiçek",
  "Çumra çiçekçilik",
  "Çumra çiçek siparişi",
  "Çumra çiçek gönder",
  "Çumra online çiçekçi",
  "Çumra çiçekçi telefon",
  "Çumra 24 saat açık çiçekçi",
  "Çumra gül buketi",
  "Çumra orkide",
  "Çumra saksı çiçeği",
  "Çumra salon bitkisi",
  "Çumra çelenk",
  "Çumra cenaze çelengi",
  "Çumra açılış çelengi",
  "Çumra kız isteme çiçeği",
  "Çumra gelin buketi",
  "Çumra gelin arabası süsleme",
  "Çumra kokina",
  "Gizem Çiçekçilik",
];

// Google sonuçlarında görünen başlıklar. Sonuna "| Gizem Çiçekçilik" kendiliğinden eklenir.
const aramaBasliklari = {
  buketler: "Çumra Çiçek Buketleri",
  "gul-buketleri": "Çumra Gül Buketi Siparişi",
  "papatya-buketleri": "Çumra Papatya Buketi",
  "karisik-buketler": "Çumra Karışık Çiçek Buketleri",
  "kutulu-cicekler": "Çumra Kutuda Çiçek ve Gül",
  orkideler: "Çumra Orkide Siparişi",
  "saksi-cicekleri": "Çumra Saksı Çiçekleri",
  "salon-bitkileri": "Çumra Salon Bitkileri: Yuka, Benjamin",
  celenkler: "Çumra Çelenk Siparişi",
  "acilis-celenkleri": "Çumra Açılış Çelengi",
  "dugun-celenkleri": "Çumra Düğün ve Nikâh Çelengi",
  "cenaze-celenkleri": "Çumra Cenaze Çelengi",
  ferforje: "Çumra Ferforje Çiçek",
  "dogum-gunu": "Çumra Doğum Günü Çiçeği",
  "yil-donumu": "Çumra Yıl Dönümü Çiçeği",
  "soz-ve-kiz-isteme": "Çumra Kız İsteme ve Söz Çiçeği",
  "gelin-buketi": "Çumra Gelin Buketi",
  "gelin-arabasi": "Çumra Gelin Arabası Süsleme",
  "gecmis-olsun": "Çumra Geçmiş Olsun Çiçeği",
  "sevgililer-gunu": "Çumra Sevgililer Günü Çiçeği",
  "kadinlar-gunu": "Çumra Kadınlar Günü Çiçeği",
  "anneler-gunu": "Çumra Anneler Günü Çiçeği",
  "ogretmenler-gunu": "Çumra Öğretmenler Günü Çiçeği",
  yilbasi: "Çumra Kokina ve Yılbaşı Çiçeği",
};

// Bir sayfanın arama ve paylaşım bilgileri. foto verilmezse genel paylaşım görseli kullanılır.
export function sayfaMetasi({ yol, baslik, aciklama, foto }) {
  const gorsel = foto
    ? { url: `/fotograflar/${foto}.jpg`, alt: baslik }
    : { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${isletme.ad} logosu` };

  return {
    title: baslik,
    description: aciklama,
    // Aynı sayfa farklı adreslerden açılsa da Google asıl adresi bilsin
    ...(siteAdresi && { alternates: { canonical: yol } }),
    openGraph: {
      title: baslik,
      description: aciklama,
      url: siteAdresi ? yol : undefined,
      siteName: isletme.ad,
      locale: "tr_TR",
      type: "website",
      images: [gorsel],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function kategoriMetasi(slug) {
  const sayfa = sayfaBul(slug);
  return sayfaMetasi({
    yol: `/${slug}`,
    baslik: aramaBasliklari[slug] ?? `${baslikBul(sayfa)}, Çumra`,
    aciklama: `${sayfa.aciklama} Konya Çumra’daki dükkânımızdan WhatsApp’la ya da telefonla sipariş verin: ${isletme.telefon}.`,
    foto: kapakFoto(slug),
  });
}

// Dükkân adı arandığında öne çıkması gereken sayfanın ana sayfa olduğunu Google'a anlatır
export const siteVerisi = siteAdresi && {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: isletme.ad,
  alternateName: "Gizem Çiçekçilik Çumra",
  url: `${siteAdresi}/`,
  inLanguage: "tr",
  publisher: { "@id": `${siteAdresi}/#isletme` },
};

// Google sonuçlarında adres yerine "Ana sayfa › Buketler" yolunu gösterebilen veri
export const yolVerisi = (slug) =>
  siteAdresi && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana sayfa", item: siteAdresi },
      { "@type": "ListItem", position: 2, name: baslikBul(sayfaBul(slug)), item: `${siteAdresi}/${slug}` },
    ],
  };
