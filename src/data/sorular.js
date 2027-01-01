import { isletme } from "./isletme";

// İletişim sayfasındaki sık sorulan sorular
export const sorular = [
  {
    soru: "Fiyatı nasıl öğrenirim?",
    cevap:
      "Fiyat çiçeğin türüne, adedine ve mevsime göre değişir. İstediğiniz çiçeği ya da bütçenizi yazın, tutarı sipariş kesinleşmeden önce söyleyelim.",
  },
  {
    soru: "Adresime teslimat var mı?",
    cevap: "Adresi ve istediğiniz saati yazın; teslimatın mümkün olup olmadığını siparişten önce netleştirelim.",
  },
  {
    soru: "Şehir dışından sipariş verebilir miyim?",
    cevap: `Evet. ${isletme.telefon} numaralı telefondan arayın ya da WhatsApp’tan yazın.`,
  },
  {
    soru: "Çiçeğin fotoğrafını görebilir miyim?",
    cevap: "Evet, siparişinizi yazarken fotoğraf istediğinizi belirtin.",
  },
  {
    soru: "Hangi saatlerde açıksınız?",
    cevap: "Hafta içi 09.00 – 22.00 arası, cumartesi ve pazar 24 saat açığız.",
  },
];

// "Çumra çiçek siparişi" sayfasındaki sorular
export const yerelSorular = [
  {
    soru: "Çumra’da çiçekçi nerede?",
    cevap: `Gizem Çiçekçilik ${isletme.adres[0]}, ${isletme.adres[1]} adresinde, Çumra ilçe merkezinde. İletişim sayfamızdan yol tarifi alabilirsiniz.`,
  },
  {
    soru: "Çumra’da hafta sonu ve gece açık çiçekçi var mı?",
    cevap: "Cumartesi ve pazar 24 saat açığız. Hafta içi 09.00 – 22.00 arası hizmet veriyoruz.",
  },
  {
    soru: "Konya’dan Çumra’ya çiçek gönderebilir miyim?",
    cevap: "Evet. WhatsApp’tan adresi, günü ve istediğiniz çiçeği yazın; fiyatı ve teslim saatini siparişten önce kesinleştirelim.",
  },
  {
    soru: "Konya merkeze de çiçek gönderiyor musunuz?",
    cevap: "Dükkânımız Çumra’da. Başka bir ilçe için adresi yazın, teslimatın mümkün olup olmadığını baştan söyleyelim.",
  },
  {
    soru: "Çumra’da kız isteme çiçeği, gelin arabası ve çelenk yapıyor musunuz?",
    cevap: "Evet. Kız isteme ve söz çiçeği, gelin buketi, gelin arabası süsleme, açılış, düğün ve cenaze çelengi hazırlıyoruz.",
  },
  {
    soru: "Çumra’da çiçek fiyatları ne kadar?",
    cevap: "Fiyat çiçeğin türüne, adedine ve mevsime göre değişir. Bütçenizi yazın, ona uygun seçenekleri söyleyelim.",
  },
];
