import Image from "next/image";
import Link from "next/link";
import InstagramLink from "@/components/InstagramLink/InstagramLink";
import WhatsappDugme from "@/components/WhatsappDugme/WhatsappDugme";
import { isletme } from "@/data/isletme";
import { menu } from "@/data/menu";
import styles from "./Footer.module.css";

const ozelGunler = menu.find((oge) => oge.id === "ozel-gun");
const cicekler = menu
  .filter((oge) => oge !== ozelGunler && oge.slug !== "iletisim")
  .map((oge) => ({ ad: oge.ad, slug: oge.slug ?? oge.altMenu[0].slug }))
  .concat(
    { ad: "Orkideler", slug: "orkideler" },
    { ad: "Çumra çiçek siparişi", slug: "cumra-cicek-siparisi" },
    { ad: "Çiçek bakımı", slug: "cicek-bakimi" },
  );

function LinkListesi({ baslik, linkler, className }) {
  return (
    <nav aria-label={`Alt menü: ${baslik}`} className={className}>
      <h3>{baslik}</h3>
      <ul>
        {linkler.map(({ ad, slug }) => (
          <li key={slug}>
            <Link href={`/${slug}`}>{ad}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Link href="/" className={styles.logo}>
        <Image src="/logo.svg" alt="Gizem Çiçekçilik ana sayfa" width={160} height={160} />
      </Link>

      <div className={styles.siparis}>
        <h2>Nasıl bir çiçek istediğinizi yazın, birlikte seçelim.</h2>
        <WhatsappDugme acik />
        <p>
          Aramak isterseniz{" "}
          <a className={styles.telefon} href={isletme.telefonLink}>
            {isletme.telefon}
          </a>
        </p>
        <InstagramLink />
      </div>

      <div className={styles.sutunlar}>
        <div>
          <h3>Dükkânımız</h3>
          <address>
            {isletme.adres.map((satir) => (
              <span key={satir}>{satir}</span>
            ))}
            <a href={isletme.yolTarifi} target="_blank" rel="noopener noreferrer">
              Yol tarifi al
            </a>
          </address>
        </div>
        <div>
          <h3>Çalışma saatleri</h3>
          <dl>
            {isletme.saatler.map(({ gun, saat }) => (
              <div key={gun}>
                <dt>{gun}</dt>
                <dd>{saat}</dd>
              </div>
            ))}
          </dl>
        </div>
        <LinkListesi baslik="Çiçekler" linkler={cicekler} />
        <LinkListesi baslik="Özel günler" linkler={ozelGunler.altMenu} className={styles.ozelGunler} />
      </div>

      <p className={styles.alt}>© <Link href="/">{isletme.ad}</Link>, Çumra</p>
    </footer>
  );
}
