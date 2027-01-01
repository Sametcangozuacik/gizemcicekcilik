import Link from "next/link";
import KategoriKartlari from "@/components/KategoriKartlari/KategoriKartlari";
import Sorular from "@/components/Sorular/Sorular";
import WhatsappDugme from "@/components/WhatsappDugme/WhatsappDugme";
import { isletme } from "@/data/isletme";
import { sayfaMetasi } from "@/data/seo";
import { yerelSorular } from "@/data/sorular";
import styles from "../[slug]/page.module.css";

export const metadata = sayfaMetasi({
  yol: "/cumra-cicek-siparisi",
  baslik: "Çumra Çiçek Siparişi: Çumra’ya Çiçek Gönder",
  aciklama: `Konya’dan ya da başka bir şehirden Çumra’ya çiçek göndermek için yazın. Siparişi Çumra’daki çiçekçi hazırlar. Telefon ve WhatsApp: ${isletme.telefon}.`,
});

const yazilacaklar = [
  "Çiçeğin türü, rengi ya da bütçeniz",
  "Çumra’daki adres ve alıcının adı",
  "Teslim günü ve saati",
  "Kart notu",
];

export default function CumraCicekSiparisi() {
  return (
    <div className={`${styles.sayfa} ${styles.genis}`}>
      <div className={styles.duzen}>
        <div>
          <h1>Çumra’ya çiçek gönderin</h1>
          <p>
            Konya merkezde ya da başka bir şehirde olun, Çumra’daki yakınınız için çiçek siparişini WhatsApp’tan
            verebilirsiniz. Çiçeğiniz kargoyla yola çıkmaz; Çumra’daki dükkânımızda hazırlanır.
          </p>
          <WhatsappDugme mesaj={"Merhaba, Çumra’ya çiçek göndermek istiyorum."} />
          <p>
            Aramak isterseniz <a href={isletme.telefonLink}>{isletme.telefon}</a>
          </p>
          <p>
            Dükkândan almak isterseniz <Link href="/iletisim">adres ve saatler</Link>
          </p>
        </div>
        <div className={styles.belirtin}>
          <h2>Siparişte bunları yazın</h2>
          <ul>
            {yazilacaklar.map((madde) => (
              <li key={madde}>{madde}</li>
            ))}
          </ul>
        </div>
      </div>

      <section className={styles.benzer} aria-labelledby="secenekler-baslik">
        <h2 id="secenekler-baslik">Çumra’da çiçek seçenekleri</h2>
        <KategoriKartlari
          sluglar={["gul-buketleri", "karisik-buketler", "dogum-gunu", "soz-ve-kiz-isteme", "gelin-arabasi", "cenaze-celenkleri"]}
        />
      </section>

      <Sorular baslik="Çumra’da çiçekçi arayanların soruları" sorular={yerelSorular} />
    </div>
  );
}
