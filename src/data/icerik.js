// Kategori sayfalarının içeriği. Anahtarlar menu.js'deki slug değerleridir.
//
// giris:       sayfanın açıklama metni
// belirtin:    siparişte müşteriden istenen bilgiler
// bakim:       "kesme" | "orkide" | "salon" | null (bakım sayfasındaki bölüm)
// benzer:      sayfanın altında önerilen diğer sayfalar
// cesitler:    fotoğrafı olmayan sayfalarda çeşitler; slug varsa kendi sayfasına gider,
//              yoksa WhatsApp siparişi açar
//
// Fotoğraflı ürünler urunler.js dosyasındadır.

const icerikler = {
  buketler: {
    giris:
      "Buket seçerken önce kime gittiğini düşünün, çiçeği ona göre seçmek kolaylaşır. Emin değilseniz rengi ve bütçenizi yazın, gerisini birlikte seçelim.",
    belirtin: ["Sevdiği renk ya da çiçek", "Buketin büyüklüğü veya bütçeniz", "Kart notu"],
    benzer: ["gul-buketleri", "papatya-buketleri", "karisik-buketler"],
  },
  "gul-buketleri": {
    giris:
      "Kırmızı gül aşkı anlatır. Pembe teşekkür ve hayranlık için, beyaz ise söz, nişan ve yeni başlangıçlar için sık seçilir.",
    belirtin: ["Gülün rengi", "Kaç dal olacağı", "Kart notu"],
    benzer: ["kutulu-cicekler", "yil-donumu", "sevgililer-gunu"],
  },
  "papatya-buketleri": {
    giris:
      "Papatya sade ve neşelidir; arkadaşa, öğretmene, kardeşe rahatça gider. Daha canlı renkler isterseniz gerbera seçebilirsiniz.",
    belirtin: ["Papatya mı, gerbera mı", "Beyaz mı, renkli mi", "Kart notu"],
    benzer: ["karisik-buketler", "dogum-gunu", "ogretmenler-gunu"],
  },
  "karisik-buketler": {
    giris:
      "Karışık buketin çiçekleri mevsime göre değişir. Renk tonunu söylemeniz yeterli; o gün taze olan çiçeklerle ona göre bağlanır.",
    belirtin: ["İstediğiniz renk tonu", "İstemediğiniz bir çiçek varsa adı", "Buketin büyüklüğü veya bütçeniz"],
    benzer: ["gul-buketleri", "dogum-gunu", "anneler-gunu"],
  },
  "kutulu-cicekler": {
    giris:
      "Kutudaki çiçek vazo istemez, masaya olduğu gibi konur. Bu yüzden iş yerine ve kalabalık kutlamalara göndermek için rahattır.",
    belirtin: ["Çiçeğin rengi", "Kutunun büyüklüğü veya bütçeniz", "Kart notu"],
    cesitler: [
      { ad: "Kutuda güller", aciklama: "Rengini ve adedini siz seçin." },
      { ad: "Kutuda aranjman", aciklama: "Farklı çiçekler aynı kutuda bir arada." },
    ],
    benzer: ["gul-buketleri", "orkideler", "yil-donumu"],
  },
  orkideler: {
    giris:
      "Orkide kesme çiçekten çok daha uzun yaşar; doğru bakımla yeniden çiçek açar. Eve, ofise ve kalıcı bir hediye vermek istediğiniz herkese uygundur.",
    belirtin: ["Tek dallı mı, çift dallı mı", "Çiçeğin rengi", "Kart notu"],
    bakim: "orkide",
    cesitler: [
      { ad: "Tek dallı orkide", aciklama: "Sade durur, küçük masaya ve ofise sığar." },
      { ad: "Çift dallı orkide", aciklama: "Daha dolgun ve gösterişli bir hediye." },
    ],
    benzer: ["kutulu-cicekler", "gecmis-olsun", "anneler-gunu"],
  },
  "saksi-cicekleri": {
    giris:
      "Saksı çiçeği kesme çiçek gibi solmaz, yıllarca yaşar. Yeni eve, iş yeri açılışına ve ofise kalıcı bir hediye arıyorsanız doğru yerdesiniz.",
    belirtin: ["Bitkinin türü ya da boyu", "Duracağı yer ne kadar ışık alıyor", "Hediyeyse kart notu"],
    bakim: "salon",
    benzer: ["orkideler", "salon-bitkileri", "acilis-celenkleri"],
  },
  "salon-bitkileri": {
    giris:
      "Yuka, benjamin ve şeflera boylu ve gösterişli bitkilerdir; boş bir köşeyi tek başına doldurur. Seçerken yerin ne kadar ışık aldığını düşünün.",
    belirtin: ["Bitkinin türü ve boyu", "Duracağı yer ne kadar ışık alıyor", "Teslimat adresi, kat ve asansör durumu"],
    bakim: "salon",
    benzer: ["orkideler", "saksi-cicekleri", "acilis-celenkleri"],
  },
  celenkler: {
    giris:
      "Çelengin üzerindeki yazı, kimden geldiğini gösterir. Şerit yazısını, törenin yerini ve saatini yazmanız siparişe başlamak için yeterli.",
    belirtin: ["Çelenkte yazacak isim veya kurum", "Törenin yeri", "Törenin tarihi ve saati"],
    bakim: null,
    cesitler: [
      { ad: "Açılış çelenkleri", aciklama: "Yeni iş yerini kutlamak için.", slug: "acilis-celenkleri" },
      { ad: "Düğün ve nikâh çelenkleri", aciklama: "Salonda törenden önce hazır olur.", slug: "dugun-celenkleri" },
      { ad: "Cenaze çelenkleri", aciklama: "Cenaze ve taziye için.", slug: "cenaze-celenkleri" },
      { ad: "Ferforje", aciklama: "Metal ayak üzerinde yükselen aranjman.", slug: "ferforje" },
    ],
    benzer: ["gelin-arabasi", "orkideler", "buketler"],
  },
  "acilis-celenkleri": {
    giris:
      "Açılış çelengi iş yerinin önünde durur ve uzaktan okunur. Yazıyı kısa tutun: kurum ya da aile adı ve bir kutlama cümlesi yeter.",
    belirtin: ["Çelenkte yazacak isim veya kurum", "İş yerinin adı ve adresi", "Açılışın tarihi ve saati"],
    bakim: null,
    benzer: ["ferforje", "orkideler", "celenkler"],
  },
  "dugun-celenkleri": {
    giris:
      "Düğün ve nikâh çelengi törenden önce salonda olmalı. Salonun adını ve törenin başlama saatini mutlaka yazın.",
    belirtin: ["Çelenkte yazacak isim veya kurum", "Salonun adı ve çiftin isimleri", "Törenin tarihi ve saati"],
    bakim: null,
    benzer: ["ferforje", "gelin-buketi", "gelin-arabasi"],
  },
  "cenaze-celenkleri": {
    giris:
      "Törenin yerini, saatini ve çelenkte yazacak ismi iletmeniz yeterli. Aceleniz varsa yazmak yerine doğrudan arayın.",
    belirtin: ["Çelenkte yazacak isim veya kurum", "Cami, mezarlık veya taziye adresi", "Törenin tarihi ve saati"],
    bakim: null,
    benzer: ["ferforje", "celenkler"],
  },
  ferforje: {
    giris:
      "Ferforje, metal ayak üzerinde yükselen bir aranjmandır. Açılışta, düğün salonunda ve törenlerde çelenk yerine seçilebilir.",
    belirtin: ["Hangi tören için olduğu", "Çiçeklerin rengi", "Üzerinde yazacak isim veya kurum"],
    bakim: null,
    benzer: ["acilis-celenkleri", "dugun-celenkleri", "cenaze-celenkleri"],
  },
  "dogum-gunu": {
    giris:
      "Doğum gününde en güvenli yol, kişinin sevdiği rengi seçmektir. Sürpriz yapacaksanız teslimatta kimin karşılayacağını da yazın.",
    belirtin: ["Sevdiği renk ya da çiçek", "Teslimat saati", "Kart notu"],
    benzer: ["karisik-buketler", "papatya-buketleri", "kutulu-cicekler"],
  },
  "yil-donumu": {
    giris:
      "Kırmızı gül yıl dönümünün klasiğidir. Kaçıncı yılınızsa o sayıda gül istemek, küçük ama fark edilen bir ayrıntıdır.",
    belirtin: ["Kaçıncı yıl olduğu", "Çiçeğin türü ve rengi", "Kart notu"],
    benzer: ["gul-buketleri", "kutulu-cicekler", "orkideler"],
  },
  "soz-ve-kiz-isteme": {
    giris:
      "Kız isteme çiçeği genellikle beyaz ve pembe tonlarda, gösterişli hazırlanır. Yanında çikolata götürecekseniz renkleri uyumlu olsun diye bunu da yazın.",
    belirtin: ["İstediğiniz renkler", "Çiçeği alacağınız gün ve saat", "Beğendiğiniz bir örnek varsa fotoğrafı"],
    benzer: ["gelin-buketi", "gul-buketleri", "dugun-celenkleri"],
  },
  "gelin-buketi": {
    giris:
      "Gelin buketi gelinlikle birlikte düşünülür. Gelinliğin fotoğrafını ve beğendiğiniz buket örneklerini WhatsApp’tan göndermeniz işi çok kolaylaştırır.",
    belirtin: ["Gelinliğin rengi ve modeli", "Beğendiğiniz buket örnekleri", "Düğün günü ve teslim saati"],
    benzer: ["gelin-arabasi", "dugun-celenkleri", "soz-ve-kiz-isteme"],
  },
  "gelin-arabasi": {
    giris:
      "Süslemenin gelin buketiyle aynı çiçeklerden olması fotoğraflarda bütünlük sağlar. Düğün tarihiniz belli olunca günü ayırtmak için yazın.",
    belirtin: ["Arabanın markası ve rengi", "Düğün günü ve arabanın hazır olacağı saat", "İstediğiniz çiçek ve renkler"],
    bakim: null,
    benzer: ["gelin-buketi", "dugun-celenkleri", "soz-ve-kiz-isteme"],
  },
  "gecmis-olsun": {
    giris:
      "Hastaya giderken az kokulu ve küçük bir çiçek seçin. Bazı hastane servisleri çiçek kabul etmez; göndermeden önce servise sorun.",
    belirtin: ["Eve mi, hastaneye mi gideceği", "Hastaneyse servis ve oda numarası", "Kart notu"],
    benzer: ["papatya-buketleri", "orkideler", "karisik-buketler"],
  },
  "sevgililer-gunu": {
    giris:
      "14 Şubat çiçekçilerin en yoğun günlerindendir. Birkaç gün önceden yazarsanız istediğiniz çiçeği ve saati ayırmak kolaylaşır.",
    belirtin: ["Çiçeğin türü ve rengi", "Teslimat saati", "Kart notu"],
    benzer: ["gul-buketleri", "kutulu-cicekler", "yil-donumu"],
  },
  "kadinlar-gunu": {
    giris:
      "8 Mart için tek bir çiçek de olur, bütün ekibe dağıtılacak küçük buketler de. İş yeri için sipariş veriyorsanız kaç kişi olduğunu yazın.",
    belirtin: ["Kaç adet istediğiniz", "Çiçeğin türü ve rengi", "Teslimat adresi ve saati"],
    benzer: ["papatya-buketleri", "gul-buketleri", "karisik-buketler"],
  },
  "anneler-gunu": {
    giris:
      "Anneler Günü mayısın ikinci pazarıdır. Annenizin bildiğiniz bir çiçeği varsa onu seçin; yoksa orkide uzun süre evinde kalır.",
    belirtin: ["Annenizin sevdiği çiçek veya renk", "Teslimat adresi", "Kart notu"],
    benzer: ["orkideler", "karisik-buketler", "gul-buketleri"],
  },
  "ogretmenler-gunu": {
    giris:
      "Sınıfça alınacak tek bir buket, hem taşıması hem saklaması kolay bir hediyedir. Karta öğrencilerin ismini de yazdırabilirsiniz.",
    belirtin: ["Tek buket mi, birkaç küçük buket mi", "Okula mı gideceği, dükkândan mı alınacağı", "Kartta yazacak isimler"],
    benzer: ["papatya-buketleri", "karisik-buketler", "orkideler"],
  },
  yilbasi: {
    giris:
      "Kokina yılbaşının çiçeğidir: dikenli yeşil dallar üzerinde kırmızı toplar. Kuruduğunda da şeklini koruduğu için uzun süre saklanır.",
    belirtin: ["Kokina mı, başka bir çiçek mi", "Kaç adet istediğiniz", "Kart notu"],
    bakim: null,
    benzer: ["karisik-buketler", "orkideler", "kutulu-cicekler"],
  },
};

const varsayilan = { bakim: "kesme", benzer: [] };

export const icerikBul = (slug) => ({ ...varsayilan, ...icerikler[slug] });
