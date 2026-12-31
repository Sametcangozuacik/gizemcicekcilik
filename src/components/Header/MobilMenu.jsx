import { useState } from "react";
import NavLink from "./NavLink";
import { menu } from "@/data/menu";
import styles from "./Header.module.css";

function MobilAltMenu({ oge, kapat }) {
  const [acik, setAcik] = useState(false);

  return (
    <>
      <button
        type="button"
        className={styles.mobilLink}
        aria-expanded={acik}
        aria-controls={`mobil-${oge.id}-menu`}
        onClick={() => setAcik(!acik)}
      >
        {oge.ad}
        <svg className={styles.ok} viewBox="0 0 12 8" width="16" height="11" aria-hidden="true">
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      <div id={`mobil-${oge.id}-menu`} className={styles.mobilAlt} data-acik={acik} inert={!acik}>
        <ul>
          {oge.altMenu.map((alt) => (
            <li key={alt.slug}>
              <NavLink href={`/${alt.slug}`} onClick={kapat}>
                {alt.ad}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function MobilMenu({ acik, kapat }) {
  return (
    <div className={styles.mobil} data-acik={acik} inert={!acik}>
      <div className={styles.perde} onClick={kapat} />
      <nav id="mobil-menu" className={styles.panel} aria-label="Mobil menü">
        <ul>
          {menu.map((oge, sira) => (
            <li key={oge.ad} style={{ "--sira": sira }}>
              {oge.altMenu ? (
                <MobilAltMenu oge={oge} kapat={kapat} />
              ) : (
                <NavLink className={styles.mobilLink} href={`/${oge.slug}`} onClick={kapat}>
                  {oge.ad}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
