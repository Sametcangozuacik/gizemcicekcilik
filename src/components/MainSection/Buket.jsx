"use client";

import { useRef } from "react";
import Image from "next/image";
import styles from "./MainSection.module.css";

// Aynı çizim iki katman: vazo sabit durur, çiçekler kurdelenin üstünden sallanır.
export default function Buket() {
  const cicekler = useRef(null);

  function salla() {
    const el = cicekler.current;
    if (!el || el.getAnimations().length > 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.animate(
      [0, 2.4, -1.7, 1, -0.5, 0].map((derece) => ({
        transform: `skewX(${derece}deg)`,
        easing: "ease-in-out",
      })),
      { duration: 2800 },
    );
  }

  return (
    <div
      className={styles.buket}
      role="img"
      aria-label="Kurdeleli cam vazoda çiçek buketi çizimi"
      onPointerEnter={salla}
      onPointerDown={salla}
    >
      <Image className={styles.vazo} src="/buket.svg" alt="" width={660} height={832} loading="eager" />
      <Image
        ref={cicekler}
        className={styles.cicekler}
        src="/buket.svg"
        alt=""
        width={660}
        height={832}
        loading="eager"
      />
    </div>
  );
}
