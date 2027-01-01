import IletisimBilgileri from "@/components/IletisimBilgileri/IletisimBilgileri";
import Sorular from "@/components/Sorular/Sorular";
import { isletme } from "@/data/isletme";
import { sayfaMetasi } from "@/data/seo";
import styles from "../[slug]/page.module.css";

export const metadata = sayfaMetasi({
  yol: "/iletisim",
  baslik: "Çumra Çiçekçi Telefon ve Adres",
  aciklama: `Gizem Çiçekçilik: ${isletme.adres.join(", ")}. Telefon ve WhatsApp: ${isletme.telefon}. Hafta sonu 24 saat açık.`,
});

export default function IletisimSayfasi() {
  return (
    <div className={styles.sayfa}>
      <h1>İletişim</h1>
      <p className={styles.giris}>Sipariş ve sorularınız için arayın ya da Çumra’daki dükkânımıza uğrayın.</p>
      <IletisimBilgileri />
      <Sorular />
    </div>
  );
}
