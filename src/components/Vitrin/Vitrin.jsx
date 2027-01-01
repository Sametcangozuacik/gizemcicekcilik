import Link from "next/link";
import InstagramLink from "@/components/InstagramLink/InstagramLink";
import Urunler from "@/components/Urunler/Urunler";
import { vitrinUrunleri } from "@/data/urunler";
import styles from "./Vitrin.module.css";

export default function Vitrin() {
  return (
    <section className={styles.vitrin} aria-labelledby="vitrin-baslik">
      <h2 id="vitrin-baslik">Hemen sipariş verin</h2>
      <Urunler urunler={vitrinUrunleri} />
      <p className={styles.devami}>
        <Link href="/buketler">Tüm buketler</Link>
        <InstagramLink>Daha fazlası Instagram’da</InstagramLink>
      </p>
    </section>
  );
}
