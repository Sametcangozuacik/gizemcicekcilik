import WhatsappIkon from "@/components/WhatsappDugme/WhatsappIkon";
import { isletme, whatsappLinki } from "@/data/isletme";
import styles from "./YuzenDugme.module.css";

// Geniş ekranda sağ altta duran sipariş hattı. Telefonda yerini MobilBar alır.
export default function YuzenDugme() {
  return (
    <a className={styles.yuzen} href={whatsappLinki()} target="_blank" rel="noopener noreferrer">
      <WhatsappIkon boyut={34} />
      <span>
        WhatsApp sipariş
        <strong>{isletme.telefon}</strong>
      </span>
    </a>
  );
}
