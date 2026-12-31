import Image from "next/image";
import Link from "next/link";
import Buket from "./Buket";
import styles from "./MainSection.module.css";

// Tezgâhın üzeri: solda logodaki vazo, sağda büyük fotoğraf
export default function Sahne() {
  return (
    <div className={styles.sahneAlan}>
      <div className={styles.sahne}>
        <Link className={styles.kare} href="/gul-buketleri">
          <Image
            src="/fotograflar/kirmizi-gul-buketi.jpg"
            alt="Gül buketleri"
            fill
            sizes="(max-width: 960px) 65vw, 540px"
            preload
          />
        </Link>
        <Buket />
      </div>
    </div>
  );
}
