"use client";

import { useEffect, useRef, useState } from "react";
import NavLink from "./NavLink";
import styles from "./Header.module.css";

export default function AltMenu({ oge }) {
  const [acik, setAcik] = useState(false);
  const kutu = useRef(null);
  const dugme = useRef(null);

  useEffect(() => {
    if (!acik) return;
    const disariTiklama = (e) => {
      if (!kutu.current?.contains(e.target)) setAcik(false);
    };
    const tus = (e) => {
      if (e.key !== "Escape") return;
      setAcik(false);
      dugme.current?.focus();
    };
    document.addEventListener("pointerdown", disariTiklama);
    document.addEventListener("keydown", tus);
    return () => {
      document.removeEventListener("pointerdown", disariTiklama);
      document.removeEventListener("keydown", tus);
    };
  }, [acik]);

  return (
    <li
      ref={kutu}
      className={styles.altMenuKutu}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setAcik(false);
      }}
    >
      <button
        ref={dugme}
        type="button"
        className={styles.link}
        aria-expanded={acik}
        aria-controls={`${oge.id}-menu`}
        onClick={() => setAcik(!acik)}
      >
        {oge.ad}
        <svg className={styles.ok} viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <ul id={`${oge.id}-menu`} className={styles.altMenu} data-acik={acik} inert={!acik}>
        {oge.altMenu.map((alt, sira) => (
          <li key={alt.slug} style={{ "--sira": sira }}>
            <NavLink href={`/${alt.slug}`} onClick={() => setAcik(false)}>
              {alt.ad}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
}
