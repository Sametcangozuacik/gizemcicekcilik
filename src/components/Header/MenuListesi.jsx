import AltMenu from "./AltMenu";
import NavLink from "./NavLink";
import styles from "./Header.module.css";

export default function MenuListesi({ ogeler, className }) {
  return (
    <ul className={`${styles.liste} ${className}`}>
      {ogeler.map((oge) =>
        oge.altMenu ? (
          <AltMenu key={oge.ad} oge={oge} />
        ) : (
          <li key={oge.slug}>
            <NavLink className={styles.link} href={`/${oge.slug}`}>
              {oge.ad}
            </NavLink>
          </li>
        ),
      )}
    </ul>
  );
}
