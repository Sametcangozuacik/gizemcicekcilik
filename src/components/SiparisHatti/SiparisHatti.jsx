import WhatsappDugme from "@/components/WhatsappDugme/WhatsappDugme";
import { isletme, whatsappLinki } from "@/data/isletme";
import styles from "./SiparisHatti.module.css";

const adimlar = [
  { baslik: "Yazın", metin: "Çiçeği, günü ve adresi gönderin. Kararsızsanız kime gideceğini söylemeniz yeter." },
  { baslik: "Netleştirelim", metin: "Çiçeği, fiyatı ve teslim saatini birlikte kesinleştirelim." },
  { baslik: "Hazırlayalım", metin: "Çiçeğiniz seçtiğiniz gün adrese gitsin ya da dükkândan siz alın." },
];

export default function SiparisHatti() {
  return (
    <section className={styles.bolum} aria-labelledby="hat-baslik">
      <div className={styles.ust}>
        <div className={styles.hat}>
          <h2 id="hat-baslik">WhatsApp sipariş hattı</h2>
          <a className={styles.numara} href={whatsappLinki()} target="_blank" rel="noopener noreferrer">
            {isletme.telefon}
          </a>
          <WhatsappDugme acik />
        </div>
        <figure className={styles.ornek}>
          <blockquote>
            <p>Merhaba, cumartesi annemin doğum günü.</p>
            <p>Pembe tonlarda bir buket istiyorum, saat 15.00 gibi adresine gelsin.</p>
            <p>Kartına “İyi ki doğdun anne” yazar mısınız?</p>
          </blockquote>
          <figcaption>Örnek sipariş mesajı</figcaption>
        </figure>
      </div>
      <ol>
        {adimlar.map(({ baslik, metin }) => (
          <li key={baslik}>
            <h3>{baslik}</h3>
            <p>{metin}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
