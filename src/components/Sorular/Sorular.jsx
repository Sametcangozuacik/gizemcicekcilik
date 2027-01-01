import { sorular as genelSorular } from "@/data/sorular";
import styles from "./Sorular.module.css";

export default function Sorular({ baslik = "Sık sorulanlar", sorular = genelSorular }) {
  return (
    <section className={styles.sorular} aria-labelledby="sorular-baslik">
      <h2 id="sorular-baslik">{baslik}</h2>
      {sorular.map(({ soru, cevap }) => (
        <details key={soru}>
          <summary>{soru}</summary>
          <p>{cevap}</p>
        </details>
      ))}
    </section>
  );
}
