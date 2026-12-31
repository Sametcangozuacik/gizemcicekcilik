import { siteAdresi } from "@/data/isletme";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteAdresi && { sitemap: `${siteAdresi}/sitemap.xml` }),
  };
}
