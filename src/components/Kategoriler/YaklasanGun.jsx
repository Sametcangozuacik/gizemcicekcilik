"use client";

import Link from "next/link";
import { yaklasanGun } from "@/data/ozelTarihler";
import useBugun from "@/hooks/useBugun";
import styles from "./Kategoriler.module.css";

export default function YaklasanGun() {
  const bugun = useBugun();
  const gun = bugun && yaklasanGun(bugun);
  if (!gun) return null;

  return (
    <p className={styles.yaklasan}>
      <Link href={`/${gun.slug}`}>{gun.ad}</Link> {gun.kalan === 0 ? "bugün." : `için ${gun.kalan} gün kaldı.`}
    </p>
  );
}
