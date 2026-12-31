import Link from "next/link";
import WhatsappDugme from "@/components/WhatsappDugme/WhatsappDugme";
import { isletme, whatsappLinki } from "@/data/isletme";
import Sahne from "./Sahne";
import Yapraklar from "./Yapraklar";
import styles from "./MainSection.module.css";

export default function MainSection() {
  return (
    <section className={styles.mainSection}>
      <Yapraklar />
      <div className={styles.metin}>
        <h1>2017’den beri çiçek bağlıyoruz.</h1>
        <p>Buketler, kutulu çiçekler, orkideler ve çelenkler. Özel günleriniz için de buradayız.</p>
        <div className={styles.butonlar}>
          <WhatsappDugme />
          <Link className={styles.ikinci} href="/buketler">
            Buketlere bak
          </Link>
        </div>
        <p className={styles.hat}>
          Sipariş hattı{" "}
          <a href={whatsappLinki()} target="_blank" rel="noopener noreferrer">
            {isletme.telefon}
          </a>
        </p>
      </div>
      <Sahne />
      <div className={styles.tezgah}>
        <a href={isletme.google.yorumlar} target="_blank" rel="noopener noreferrer">
          <strong>{isletme.google.puan.toLocaleString("tr-TR")}</strong> Google puanı
          <span className={styles.adet}>, {isletme.google.yorumSayisi} değerlendirme</span>
        </a>
        <p className={styles.haftaIci}>Hafta içi 09.00 – 22.00</p>
        <p>Hafta sonu 24 saat açık</p>
      </div>
    </section>
  );
}
