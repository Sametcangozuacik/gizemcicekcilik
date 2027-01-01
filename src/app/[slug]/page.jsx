import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cesitler from "@/components/Cesitler/Cesitler";
import KategoriKartlari from "@/components/KategoriKartlari/KategoriKartlari";
import Sorular from "@/components/Sorular/Sorular";
import UrunGruplari from "@/components/UrunGruplari/UrunGruplari";
import WhatsappDugme from "@/components/WhatsappDugme/WhatsappDugme";
import YapisalVeri from "@/components/YapisalVeri";
import { icerikBul } from "@/data/icerik";
import { kategoriSorulari } from "@/data/kategoriSorulari";
import { isletme } from "@/data/isletme";
import { baslikBul, sayfaBul, sayfalar } from "@/data/menu";
import { kategoriMetasi, yolVerisi } from "@/data/seo";
import { sayfaGruplari } from "@/data/urunler";
import styles from "./page.module.css";

const bakimBasliklari = {
  kesme: "Çiçekler vazoda nasıl daha uzun yaşar?",
  orkide: "Orkide nasıl bakılır?",
  salon: "Salon bitkileri nasıl bakılır?",
};

export function generateStaticParams() {
  // İletişim'in kendi sayfası var: src/app/iletisim/page.jsx
  return sayfalar.filter(({ slug }) => slug !== "iletisim").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return sayfaBul(slug) ? kategoriMetasi(slug) : {};
}

// Adres (params) Suspense içinde okunur: bağlantıya basınca sayfa beklemeden açılır.
export default function MenuSayfasi({ params }) {
  return (
    <Suspense fallback={<div className={styles.bekleme} />}>
      <SayfaIcerigi params={params} />
    </Suspense>
  );
}

async function SayfaIcerigi({ params }) {
  const sayfa = sayfaBul((await params).slug);
  if (!sayfa) notFound();

  const { giris, belirtin, bakim, benzer, cesitler } = icerikBul(sayfa.slug);
  const sss = kategoriSorulari[sayfa.slug];
  const gruplar = sayfaGruplari(sayfa.slug);

  return (
    <div className={`${styles.sayfa} ${styles.genis}`}>
      <YapisalVeri veri={yolVerisi(sayfa.slug)} />
      {gruplar.length > 0 && (
        <>
          <h1>{baslikBul(sayfa)}</h1>
          <p className={styles.urunGirisi}>{giris ?? sayfa.aciklama}</p>
          <UrunGruplari gruplar={gruplar} slug={sayfa.slug} />
        </>
      )}

      <div className={styles.duzen}>
        <div>
          {gruplar.length > 0 ? (
            <>
              <h2>Aklınızda başka bir çiçek mi var?</h2>
              <p>Beğendiğiniz bir örneğin fotoğrafını gönderin ya da nasıl bir şey istediğinizi yazın.</p>
            </>
          ) : (
            <>
              <h1>{baslikBul(sayfa)}</h1>
              <p>{giris ?? sayfa.aciklama}</p>
            </>
          )}
          <WhatsappDugme mesaj={`Merhaba, çiçek siparişi vermek istiyorum.\nÇiçek: ${baslikBul(sayfa)}`} />
          <p>
            Konuşarak anlatmak isterseniz <a href={isletme.telefonLink}>{isletme.telefon}</a>
          </p>
          <p>
            Dükkânımız Konya Çumra’da, Alparslan Türkeş Caddesi’nde.{" "}
            <Link href="/iletisim">Adres ve saatler</Link>
          </p>
          {bakim && (
            <p>
              <Link href={`/cicek-bakimi#${bakim}`}>
                {bakimBasliklari[bakim]}
              </Link>
            </p>
          )}
        </div>
        {belirtin && (
          <div className={styles.belirtin}>
            <h2>Siparişte bunları yazın</h2>
            <ul>
              {belirtin.map((madde) => (
                <li key={madde}>{madde}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {cesitler && <Cesitler cesitler={cesitler} />}

      {sss && (
        <Sorular baslik={sss.baslik} sorular={sss.sorular.map(([soru, cevap]) => ({ soru, cevap }))} />
      )}

      {benzer.length > 0 && (
        <nav className={styles.benzer} aria-labelledby="benzer-baslik">
          <h2 id="benzer-baslik">Bunlara da bakabilirsiniz</h2>
          <KategoriKartlari sluglar={benzer} />
        </nav>
      )}
    </div>
  );
}
