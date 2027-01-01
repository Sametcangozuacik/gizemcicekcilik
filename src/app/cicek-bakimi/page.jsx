import Link from "next/link";
import { sayfaMetasi } from "@/data/seo";
import sayfaStili from "../[slug]/page.module.css";
import styles from "./page.module.css";

export const metadata = sayfaMetasi({
  yol: "/cicek-bakimi",
  baslik: "Çiçek Bakımı: Buket, Orkide, Salon Bitkisi",
  aciklama: "Buket ve vazodaki çiçekler nasıl daha uzun yaşar, orkide nasıl sulanır? Kısa bakım rehberi.",
});

const bolumler = [
  {
    id: "kesme",
    baslik: "Buket ve vazo çiçekleri",
    adimlar: [
      ["Sapları kesin", "Vazoya koymadan önce sapların ucundan keskin bir makas ya da bıçakla 1–2 santim alın."],
      ["Suda yaprak bırakmayın", "Suyun içinde kalan yapraklar çürür ve suyu bozar. Su seviyesinin altındakileri koparın."],
      ["Suyu değiştirin", "İki üç günde bir vazoyu yıkayın, suyu tazeleyin ve sapları yeniden kesin."],
      ["Serin yere koyun", "Kaloriferden, doğrudan güneşten ve meyve tabağından uzak tutun. Olgun meyve çiçeği çabuk soldurur."],
    ],
  },
  {
    id: "orkide",
    baslik: "Orkide",
    adimlar: [
      ["Kurudukça sulayın", "Saksı içindeki karışım kurumaya yüz tutunca sulayın. Çoğu evde haftada bir yeterli olur."],
      ["Suda bekletmeyin", "Fazla su süzülsün, dış saksının dibinde su kalmasın. Köklerin çürümesinin en sık nedeni budur."],
      ["Aydınlık yere koyun", "Bol ışık alan ama doğrudan öğle güneşi görmeyen bir pencere kenarı uygundur."],
      ["Çiçekler dökülünce atmayın", "Bitki dinlenmeye geçer. Yaprakları sağlıklıysa bakıma devam edin, yeniden çiçek açabilir."],
    ],
  },
  {
    id: "salon",
    baslik: "Salon bitkileri",
    adimlar: [
      ["Toprağa bakıp sulayın", "Parmağınızı toprağa 2–3 santim batırın, kuruysa sulayın. Yuka daha seyrek su ister."],
      ["Aydınlık köşe seçin", "Pencereye yakın ama öğle güneşinin yakmadığı bir yer yuka, benjamin ve şeflera için uygundur."],
      ["Yerini sık değiştirmeyin", "Özellikle benjamin yer değişikliğinde ve cereyanda yaprak döker."],
      ["Yaprakların tozunu alın", "Ayda bir nemli bezle silin. Temiz yaprak ışığı daha iyi kullanır."],
    ],
  },
];

export default function BakimSayfasi() {
  return (
    <div className={sayfaStili.sayfa}>
      <h1>Çiçek bakımı</h1>
      <p>Birkaç küçük alışkanlık, çiçeğinizin ömrünü belirgin biçimde uzatır.</p>

      <div className={styles.bolumler}>
        {bolumler.map(({ id, baslik, adimlar }) => (
          <section key={id} id={id} aria-labelledby={`${id}-baslik`}>
            <h2 id={`${id}-baslik`}>{baslik}</h2>
            <dl>
              {adimlar.map(([ad, metin]) => (
                <div key={ad}>
                  <dt>{ad}</dt>
                  <dd>{metin}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <p>
        Çiçeğinizle ilgili bir sorun mu var? <Link href="/iletisim">Bize sorun</Link>
      </p>
    </div>
  );
}
