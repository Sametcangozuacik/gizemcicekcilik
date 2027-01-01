import Image from "next/image";
import Link from "next/link";
import { baslikBul, sayfaBul } from "@/data/menu";
import { kapakFoto, urunSayisi } from "@/data/urunler";
import styles from "./KategoriKartlari.module.css";

// Fotoğraflı kategori bağlantıları
export default function KategoriKartlari({ sluglar }) {
  return (
    <ul className={styles.kartlar}>
      {sluglar.map(sayfaBul).map((sayfa) => {
        const foto = kapakFoto(sayfa.slug);
        const adet = urunSayisi(sayfa.slug);
        return (
          <li key={sayfa.slug}>
            <Link href={`/${sayfa.slug}`}>
              <span className={styles.foto}>
                <Image
                  className={foto ? undefined : styles.cizim}
                  src={foto ? `/fotograflar/${foto}.jpg` : "/buket.svg"}
                  alt={foto ? baslikBul(sayfa) : ""}
                  fill
                  sizes="(max-width: 700px) 50vw, 33vw"
                />
              </span>
              <span className={styles.ad}>
                <strong>{baslikBul(sayfa)}</strong>
                {adet > 1 && <span>{adet} çeşit</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
