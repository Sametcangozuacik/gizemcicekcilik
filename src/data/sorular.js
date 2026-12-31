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
