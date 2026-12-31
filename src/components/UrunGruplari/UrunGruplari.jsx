import Link from "next/link";
import Urunler from "@/components/Urunler/Urunler";
import styles from "./UrunGruplari.module.css";

// Ürünleri türlerine göre başlıklarla ayırır. Tek tür varsa başlığa gerek yoktur.
export default function UrunGruplari({ gruplar, slug }) {
  if (gruplar.length === 1) {
    return (
      <div className={styles.tekGrup} data-adet={gruplar[0].urunler.length}>
        <Urunler urunler={gruplar[0].urunler} />
      </div>
    );
  }

  return (
    <>
      <nav className={styles.gecis} aria-label="Bu sayfadaki türler">
        {gruplar.map(({ id, ad, urunler }) => (
          <a key={id} href={`#${id}`}>
            {ad} <span>{urunler.length}</span>
          </a>
        ))}
      </nav>
      <div className={styles.gruplar}>
        {gruplar.map((grup) => (
          <section
            key={grup.id}
            id={grup.id}
            className={styles.grup}
            data-adet={Math.min(grup.urunler.length, 5)}
            aria-labelledby={`${grup.id}-baslik`}
          >
            <header>
              <h2 id={`${grup.id}-baslik`}>{grup.ad}</h2>
              {grup.slug && grup.slug !== slug && <Link href={`/${grup.slug}`}>Tümü</Link>}
            </header>
            <Urunler urunler={grup.urunler} />
          </section>
        ))}
      </div>
    </>
  );
}
