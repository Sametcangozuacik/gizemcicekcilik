import WhatsappIkon from "@/components/WhatsappDugme/WhatsappIkon";
import { isletme, whatsappLinki } from "@/data/isletme";
import styles from "./MobilBar.module.css";

// Telefonda ekranın altında sabit duran arama ve WhatsApp bağlantıları
export default function MobilBar() {
  return (
    <nav className={styles.bar} aria-label="Hızlı iletişim">
      <a href={isletme.telefonLink}>Ara</a>
      <a className={styles.whatsapp} href={whatsappLinki()} target="_blank" rel="noopener noreferrer">
        <WhatsappIkon />
        WhatsApp sipariş
      </a>
    </nav>
  );
}
