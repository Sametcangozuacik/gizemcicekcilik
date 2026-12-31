import WhatsappIkon from "@/components/WhatsappDugme/WhatsappIkon";
import { isletme, whatsappLinki } from "@/data/isletme";
import styles from "./HatSeridi.module.css";

// Her sayfanın en üstündeki sipariş hattı
export default function HatSeridi() {
  return (
    <a className={styles.serit} href={whatsappLinki()} target="_blank" rel="noopener noreferrer">
      <WhatsappIkon className={styles.ikon} />
      <span>
        WhatsApp <span className={styles.uzun}>sipariş hattı</span>
      </span>
      <strong>{isletme.telefon}</strong>
    </a>
  );
}
