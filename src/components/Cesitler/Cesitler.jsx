import Link from "next/link";
import WhatsappIkon from "@/components/WhatsappDugme/WhatsappIkon";
import { whatsappLinki } from "@/data/isletme";
import styles from "./Cesitler.module.css";

// Henüz fotoğrafı olmayan sayfalarda çeşit ayrımı
export default function Cesitler({ cesitler }) {
  return (
    <section className={styles.bolum} aria-labelledby="cesitler-baslik">
      <h2 id="cesitler-baslik">Çeşitler</h2>
      <ul>
        {cesitler.map(({ ad, aciklama, slug }) => (
          <li key={ad}>
            <h3>{ad}</h3>
            <p>{aciklama}</p>
            {slug ? (
              <Link href={`/${slug}`}>Ayrıntılar</Link>
            ) : (
              <a
                className={styles.siparis}
                href={whatsappLinki(`Merhaba, çiçek siparişi vermek istiyorum.\nÇiçek: ${ad}`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsappIkon boyut={22} />
                Sipariş ver
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
