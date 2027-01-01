import InstagramIkon from "@/components/InstagramLink/InstagramIkon";
import WhatsappIkon from "@/components/WhatsappDugme/WhatsappIkon";
import { isletme, whatsappLinki } from "@/data/isletme";
import styles from "./YuzenDugme.module.css";

// Sağ altta duran Instagram ve sipariş hattı, üst üste.
// Telefonda WhatsApp düğmesinin yerini MobilBar alır, Instagram çubuğun üstünde kalır.
export default function YuzenDugme() {
  return (
    <div className={styles.kutu}>
      <a
        className={styles.instagram}
        href={isletme.instagram.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram: @${isletme.instagram.ad}`}
      >
        <InstagramIkon boyut={30} />
      </a>
      <a className={styles.yuzen} href={whatsappLinki()} target="_blank" rel="noopener noreferrer">
        <WhatsappIkon boyut={34} />
        <span>
          WhatsApp sipariş
          <strong>{isletme.telefon}</strong>
        </span>
      </a>
    </div>
  );
}
