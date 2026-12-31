import { sorular } from "@/data/sorular";
import styles from "./Sorular.module.css";

export default function Sorular() {
  return (
    <section className={styles.sorular} aria-labelledby="sorular-baslik">
      <h2 id="sorular-baslik">Sık sorulanlar</h2>
      {sorular.map(({ soru, cevap }) => (
        <details key={soru}>
          <summary>{soru}</summary>
          <p>{cevap}</p>
        </details>
      ))}
    </section>
  );
}
