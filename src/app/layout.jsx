import { Alegreya_Sans, Yeseva_One } from "next/font/google";
import Footer from "@/components/Footer/Footer";
import HatSeridi from "@/components/HatSeridi/HatSeridi";
import Header from "@/components/Header/Header";
import MobilBar from "@/components/MobilBar/MobilBar";
import YuzenDugme from "@/components/YuzenDugme/YuzenDugme";
import { isletme, siteAdresi } from "@/data/isletme";
import "./globals.css";

const baslikFont = Yeseva_One({
  variable: "--font-baslik",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

const metinFont = Alegreya_Sans({
  variable: "--font-metin",
  weight: ["400", "500", "700"],
  subsets: ["latin", "latin-ext"],
});

// Google'ın işletmeyi tanıması için yapılandırılmış veri
const isletmeVerisi = {
  "@context": "https://schema.org",
  "@type": "Florist",
  name: isletme.ad,
  telephone: "+905414099950",
  foundingDate: "2017",
  hasMap: isletme.yolTarifi,
  ...(siteAdresi && { url: siteAdresi, logo: `${siteAdresi}/logo.svg` }),
  address: {
    "@type": "PostalAddress",
    streetAddress: isletme.adres.slice(0, 2).join(", "),
    addressLocality: "Çumra",
    addressRegion: "Konya",
    postalCode: "42500",
    addressCountry: "TR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
};

export const metadata = {
  ...(siteAdresi && { metadataBase: new URL(siteAdresi) }),
  openGraph: { siteName: isletme.ad, locale: "tr_TR", type: "website" },
  title: {
    default: "Gizem Çiçekçilik",
    template: "%s | Gizem Çiçekçilik",
  },
  description:
    "Gizem Çiçekçilik: buketler, kutulu çiçekler, orkideler, çelenkler ve özel gün çiçekleri. Çumra, Konya.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${baslikFont.variable} ${metinFont.variable}`}>
      <body>
        <a className="icerigeGec" href="#icerik">
          İçeriğe geç
        </a>
        <HatSeridi />
        <Header />
        <main id="icerik">{children}</main>
        <Footer />
        <YuzenDugme />
        <MobilBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(isletmeVerisi).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
