import IletisimBilgileri from "@/components/IletisimBilgileri/IletisimBilgileri";
import Sorular from "@/components/Sorular/Sorular";
import styles from "../[slug]/page.module.css";

export const metadata = {
  title: "İletişim",
  description: "Gizem Çiçekçilik telefon, adres ve çalışma saatleri. Çumra, Konya.",
};

export default function IletisimSayfasi() {
  return (
    <div className={styles.sayfa}>
      <h1>İletişim</h1>
      <p className={styles.giris}>Sipariş ve sorularınız için arayın ya da dükkânımıza uğrayın.</p>
      <IletisimBilgileri />
      <Sorular />
    </div>
  );
}
