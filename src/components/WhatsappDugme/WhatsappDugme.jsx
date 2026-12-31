import { whatsappLinki } from "@/data/isletme";
import WhatsappIkon from "./WhatsappIkon";
import styles from "./WhatsappDugme.module.css";

// acik: koyu zemin üzerinde kullanılan açık renkli hali
export default function WhatsappDugme({ mesaj, acik = false }) {
  return (
    <a
      className={`${styles.dugme} ${acik ? styles.acik : ""}`}
      href={whatsappLinki(mesaj)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsappIkon />
      WhatsApp’tan sipariş ver
    </a>
  );
}
