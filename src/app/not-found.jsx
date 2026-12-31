import Link from "next/link";
import styles from "./[slug]/page.module.css";

export const metadata = { title: "Sayfa bulunamadı" };

export default function Bulunamadi() {
  return (
    <div className={styles.sayfa}>
      <h1>Bu sayfa bulunamadı</h1>
      <p>
        Adres değişmiş olabilir. <Link href="/">Ana sayfaya dönün</Link> ya da menüden bir bölüm seçin.
      </p>
    </div>
  );
}
