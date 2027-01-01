import InstagramLink from "@/components/InstagramLink/InstagramLink";
import WhatsappDugme from "@/components/WhatsappDugme/WhatsappDugme";
import { isletme } from "@/data/isletme";
import styles from "./IletisimBilgileri.module.css";

export default function IletisimBilgileri() {
  return (
    <div className={styles.bilgiler}>
      <a className={styles.telefon} href={isletme.telefonLink}>
        {isletme.telefon}
      </a>
      <div className={styles.whatsapp}>
        <WhatsappDugme />
        <InstagramLink />
      </div>
      <address className={styles.adres}>
        {isletme.adres.map((satir) => (
          <span key={satir}>{satir}</span>
        ))}
        <a href={isletme.yolTarifi} target="_blank" rel="noopener noreferrer">
          Yol tarifi al
        </a>
      </address>
      <dl className={styles.saatler}>
        {isletme.saatler.map(({ gun, saat }) => (
          <div key={gun}>
            <dt>{gun}</dt>
            <dd>{saat}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
