"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HamburgerDugme from "./HamburgerDugme";
import MenuListesi from "./MenuListesi";
import MobilMenu from "./MobilMenu";
import { sagMenu, solMenu } from "@/data/menu";
import styles from "./Header.module.css";

export default function Header() {
  const [mobilAcik, setMobilAcik] = useState(false);
  const mobilDugme = useRef(null);
  const kapat = () => setMobilAcik(false);

  useEffect(() => {
    if (!mobilAcik) return;
    const tus = (e) => {
      if (e.key !== "Escape") return;
      setMobilAcik(false);
      mobilDugme.current?.focus();
    };
    // Ekran genişlerse mobil menü açık kalmasın
    const genis = window.matchMedia("(min-width: 961px)");
    const genisledi = () => genis.matches && setMobilAcik(false);
    // Panel header'ın hemen altında başlasın
    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", tus);
    genis.addEventListener("change", genisledi);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", tus);
      genis.removeEventListener("change", genisledi);
    };
  }, [mobilAcik]);

  return (
    <header className={styles.header}>
      <HamburgerDugme
        ref={mobilDugme}
        acik={mobilAcik}
        onClick={() => setMobilAcik(!mobilAcik)}
      />

      <Link href="/" className={styles.logo} onClick={kapat}>
        <Image src="/logo.svg" alt="Gizem Çiçekçilik ana sayfa" width={160} height={160} preload />
      </Link>

      <nav className={styles.nav} aria-label="Ana menü">
        <MenuListesi ogeler={solMenu} className={styles.sol} />
        <MenuListesi ogeler={sagMenu} className={styles.sag} />
      </nav>

      <MobilMenu acik={mobilAcik} kapat={kapat} />
    </header>
  );
}
