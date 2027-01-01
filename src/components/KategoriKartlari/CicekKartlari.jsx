import KategoriKartlari from "./KategoriKartlari";
import styles from "./KategoriKartlari.module.css";

const sluglar = [
  "gul-buketleri",
  "papatya-buketleri",
  "karisik-buketler",
  "orkideler",
  "salon-bitkileri",
  "celenkler",
  "soz-ve-kiz-isteme",
  "gelin-arabasi",
  "yilbasi",
];

// Ana sayfadaki büyük fotoğraflı bölüm
export default function CicekKartlari() {
  return (
    <section className={styles.bolum} aria-labelledby="cicekler-baslik">
      <h2 id="cicekler-baslik">Çiçeklerimiz</h2>
      <KategoriKartlari sluglar={sluglar} />
    </section>
  );
}
