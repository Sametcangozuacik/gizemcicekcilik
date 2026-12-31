import Link from "next/link";
import { menu } from "@/data/menu";
import YaklasanGun from "./YaklasanGun";
import styles from "./Kategoriler.module.css";

const altMenusu = (id) => menu.find((oge) => oge.id === id).altMenu;
const gunler = altMenusu("ozel-gun");
const cesitler = menu.flatMap((oge) => {
  if (oge.id === "ozel-gun" || oge.slug === "iletisim") return [];
  // Açılır menüler tek satır: ilk sayfa grubun tamamını gösterir
  return oge.altMenu ? { ...oge.altMenu[0], ad: oge.ad } : oge;
});

function Liste({ ogeler }) {
  return (
    <ul>
      {ogeler.map(({ slug, ad, aciklama }) => (
        <li key={slug}>
          <Link href={`/${slug}`}>
            <strong>{ad}</strong>
            <span>{aciklama}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Kategoriler() {
  return (
    <section className={styles.kategoriler} aria-labelledby="kategoriler-baslik">
      <div className={styles.gunler}>
        <h2 id="kategoriler-baslik">Çiçek ne için?</h2>
        <YaklasanGun />
        <Liste ogeler={gunler} />
      </div>
      <div className={styles.cesitler}>
        <h2>Ne istediğinizi biliyorsanız</h2>
        <Liste ogeler={cesitler} />
      </div>
    </section>
  );
}
