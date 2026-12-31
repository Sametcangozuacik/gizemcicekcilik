import { isletme } from "@/data/isletme";
import Cicek from "./Cicek";
import styles from "./Degerlendirme.module.css";

// Google yorumlarında geçen konuların özeti (birebir alıntı değildir).
const konular = [
  {
    baslik: "Fotoğrafla bilgi",
    metin: "Sipariş öncesinde çiçeklerin rengi ve tazeliği fotoğrafla paylaşılıyor.",
  },
  {
    baslik: "Şehir dışından sipariş",
    metin: "Telefonla sipariş verenler hızlı teslimattan memnun.",
  },
  {
    baslik: "Sarı orkideler",
    metin: "Orkidelerin kalitesi ve özenli süslemesi beğeniliyor.",
  },
];

export default function Degerlendirme() {
  const { puan, yorumSayisi, tarih, yorumlar, yorumYaz } = isletme.google;
  const puanMetni = puan.toLocaleString("tr-TR");

  return (
    <section className={styles.degerlendirme} aria-labelledby="degerlendirme-baslik">
      <div className={styles.puan}>
        <div className={styles.cicekler} role="img" aria-label={`5 üzerinden ${puanMetni}`}>
          {[0, 1, 2, 3, 4].map((sira) => (
            <Cicek
              key={sira}
              sira={sira}
              doluluk={Math.round(Math.min(1, Math.max(0, puan - sira)) * 100) / 100}
            />
          ))}
        </div>
        <h2 id="degerlendirme-baslik">
          Google’da {yorumSayisi} değerlendirmede {puanMetni} puan
        </h2>
        <p className={styles.linkler}>
          <a href={yorumlar} target="_blank" rel="noopener noreferrer">
            Yorumları Google’da oku
          </a>
          <a href={yorumYaz} target="_blank" rel="noopener noreferrer">
            Siz de değerlendirin
          </a>
        </p>
      </div>
      <div className={styles.konular}>
        <h3>Müşterilerimiz neleri yazıyor?</h3>
        <dl>
          {konular.map(({ baslik, metin }) => (
            <div key={baslik}>
              <dt>{baslik}</dt>
              <dd>{metin}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.kaynak}>Google yorumlarından özetlendi, {tarih}.</p>
      </div>
    </section>
  );
}
