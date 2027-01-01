import { siteAdresi } from "@/data/isletme";
import { sayfalar } from "@/data/menu";
import { sayfaFotograflari } from "@/data/urunler";

// Yeni menü sayfaları ve ürün fotoğrafları kendiliğinden eklenir.
// Site adresi tanımlı değilse harita boş kalır.
export default function sitemap() {
  if (!siteAdresi) return [];
  return ["", "cumra-cicek-siparisi", "cicek-bakimi", ...sayfalar.map(({ slug }) => slug)].map((slug) => ({
    url: `${siteAdresi}/${slug}`,
    images: sayfaFotograflari(slug).map((foto) => `${siteAdresi}/fotograflar/${foto}.jpg`),
  }));
}
