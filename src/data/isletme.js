// İşletme bilgileri: Google İşletme Profili'nden alındı (29 Aralık 2026).
// Footer, değerlendirme bölümü ve İletişim sayfası buradan okur.

// Sitenin yayındaki adresi. Site haritası, robots.txt ve paylaşım görseli bunu kullanır.
// .env dosyasına NEXT_PUBLIC_SITE_URL=https://alanadiniz.com yazın.
// Vercel'de yazılmazsa projenin yayın adresi kullanılır.
const vercelAdresi = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteAdresi =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || (vercelAdresi ? `https://${vercelAdresi}` : null);

export const whatsappLinki = (mesaj = "Merhaba, çiçek siparişi vermek istiyorum.") =>
  `https://wa.me/905414099950?text=${encodeURIComponent(mesaj)}`;

const googleYerId = "ChIJwX9Zs2wM2hQRYBvlm9slEWI";
const aramaMetni = encodeURIComponent("Gizem Çiçekçilik Çumra Konya");

export const isletme = {
  ad: "Gizem Çiçekçilik",
  telefon: "0541 409 99 50",
  telefonLink: "tel:+905414099950",
  instagram: {
    ad: "gizemcicekcilikcumra",
    link: "https://www.instagram.com/gizemcicekcilikcumra",
  },
  adres: ["İzzetbey Mahallesi", "Alparslan Türkeş Caddesi No: 94/E", "42500 Çumra, Konya"],
  saatler: [
    { gun: "Pazartesi – Cuma", saat: "09.00 – 22.00" },
    { gun: "Cumartesi – Pazar", saat: "24 saat açık" },
  ],
  yolTarifi: `https://www.google.com/maps/dir/?api=1&destination=${aramaMetni}&destination_place_id=${googleYerId}`,
  google: {
    puan: 4.9,
    yorumSayisi: 91,
    tarih: "Aralık 2026",
    yorumlar: `https://search.google.com/local/reviews?placeid=${googleYerId}`,
    yorumYaz: `https://search.google.com/local/writereview?placeid=${googleYerId}`,
  },
};
