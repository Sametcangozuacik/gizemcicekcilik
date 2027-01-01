import Image from "next/image";
import Link from "next/link";
import IletisimBilgileri from "@/components/IletisimBilgileri/IletisimBilgileri";
import styles from "./Dukkan.module.css";

export default function Dukkan() {
  return (
    <section className={styles.dukkan} aria-labelledby="dukkan-baslik">
      <Image
        className={styles.foto}
        src="/fotograflar/dukkan.jpg"
        alt="Gizem Çiçekçilik’in Çumra’daki dükkânı: tabela, kapıda çelenk ve saksı çiçekleri"
        width={1080}
        height={1440}
        sizes="(max-width: 860px) 92vw, 40vw"
      />
      <div className={styles.metin}>
        <h2 id="dukkan-baslik">Konya Çumra’da çiçekçiniz</h2>
        <p>
          Gizem Çiçekçilik, Konya’nın Çumra ilçesinde, İzzetbey Mahallesi Alparslan Türkeş
          Caddesi’nde. Uğrayıp çiçeğinizi kendiniz seçebilir ya da WhatsApp’tan yazıp hazır alabilirsiniz.
        </p>
        <p>
          Başka bir şehirdeyseniz de Çumra’daki yakınınız için telefonla çiçek siparişi verebilirsiniz. Adresi ve
          günü yazın, teslim saatini birlikte netleştirelim.
        </p>
        <p>
          <Link href="/cumra-cicek-siparisi">Çumra’ya çiçek gönderme</Link>
        </p>
        <IletisimBilgileri />
      </div>
    </section>
  );
}
