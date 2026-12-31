import { siteAdresi } from "@/data/isletme";
import { sayfalar } from "@/data/menu";

// Yeni menü sayfaları kendiliğinden eklenir. Site adresi tanımlı değilse harita boş kalır.
export default function sitemap() {
  if (!siteAdresi) return [];
  const yollar = ["", "/cicek-bakimi", ...sayfalar.map(({ slug }) => `/${slug}`)];
  return yollar.map((yol) => ({ url: `${siteAdresi}${yol}` }));
}
