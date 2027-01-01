import Image from "next/image";
import WhatsappIkon from "@/components/WhatsappDugme/WhatsappIkon";
import { siteAdresi, whatsappLinki } from "@/data/isletme";
import styles from "./Urunler.module.css";

// Site adresi tanımlıysa mesaja fotoğrafın bağlantısı da eklenir
const siparisMesaji = ({ ad, foto }) =>
  [
    `Merhaba, sitenizdeki “${ad}” için sipariş vermek istiyorum.`,
    siteAdresi && `${siteAdresi}/fotograflar/${foto}.jpg`,
  ]
    .filter(Boolean)
    .join("\n");

export default function Urunler({ urunler }) {
  return (
    <ul className={styles.urunler}>
      {urunler.map((urun) => (
        <li key={urun.foto}>
          <a href={whatsappLinki(siparisMesaji(urun))} target="_blank" rel="noopener noreferrer">
            <span className={styles.foto}>
              <Image
                src={`/fotograflar/${urun.foto}.jpg`}
                alt={urun.ad}
                fill
                sizes="(max-width: 700px) 92vw, (max-width: 1480px) 33vw, 460px"
              />
            </span>
            <strong>{urun.ad}</strong>
            <span className={styles.aciklama}>{urun.aciklama}</span>
            <span className={styles.siparis}>
              <WhatsappIkon boyut={22} />
              Sipariş ver
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
