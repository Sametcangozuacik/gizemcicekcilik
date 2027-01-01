import { Alegreya_Sans, Yeseva_One } from "next/font/google";
import Footer from "@/components/Footer/Footer";
import HatSeridi from "@/components/HatSeridi/HatSeridi";
import Header from "@/components/Header/Header";
import MobilBar from "@/components/MobilBar/MobilBar";
import YapisalVeri from "@/components/YapisalVeri";
import YuzenDugme from "@/components/YuzenDugme/YuzenDugme";
import { isletme, siteAdresi } from "@/data/isletme";
import { anahtarKelimeler, sayfaMetasi } from "@/data/seo";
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
  sameAs: [isletme.instagram.link],
  areaServed: { "@type": "City", name: "Çumra" },
  ...(siteAdresi && {
    "@id": `${siteAdresi}/#isletme`,
    url: siteAdresi,
    logo: `${siteAdresi}/icon.png`,
    image: ["dukkan", "kirmizi-gul-buketi", "papatya-turuncu-gul-buketi", "beyaz-cicekli-kaput"].map(
      (foto) => `${siteAdresi}/fotograflar/${foto}.jpg`,
    ),
  }),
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

const genel = sayfaMetasi({
  yol: "/",
  baslik: "Gizem Çiçekçilik | Çumra Çiçekçi, Konya",
  aciklama: `Gizem Çiçekçilik, Konya Çumra’da çiçekçi. Buket, gül, orkide, çelenk, kız isteme çiçeği ve gelin arabası süsleme. WhatsApp sipariş hattı: ${isletme.telefon}.`,
});
// Asıl adres sayfaya özeldir; burada verilirse bütün sayfalar ana sayfayı gösterir (bkz. page.jsx)
delete genel.alternates;

export const metadata = {
  ...genel,
  ...(siteAdresi && { metadataBase: new URL(siteAdresi) }),
  applicationName: isletme.ad,
  keywords: anahtarKelimeler,
  title: { default: genel.title, template: "%s | Gizem Çiçekçilik" },
  // Google Search Console'un verdiği doğrulama kodu
  verification: { google: "eJ4wyXpr9p--8_wkAs2EtqA-9YJlsgf-KQl7vicWgcY" },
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
        <YapisalVeri veri={isletmeVerisi} />
      </body>
    </html>
  );
}
