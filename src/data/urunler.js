// Fotoğraflı ürünler. Fotoğraflar public/fotograflar/ klasöründedir (3:4 dik).
//
// foto:     dosya adı (.jpg yazmadan)
// tur:      sayfalarda hangi başlığın altında duracağı (aşağıdaki turler listesi)
// ad:       kartta ve WhatsApp mesajında görünen ad; her ürününki farklı olmalı
// aciklama: içindeki çiçekler
// sayfalar: ürünün göründüğü menü sayfaları (menu.js'deki slug değerleri)
//
// Kartlar sayfalarda bu listedeki sırayla dizilir.

// Sayfalardaki başlıklar, görünüş sırasıyla. slug varsa başlıktan o sayfaya bağlantı verilir.
const turler = [
  { id: "gul", ad: "Gül buketleri", slug: "gul-buketleri" },
  { id: "papatya", ad: "Papatya ve kasımpatı", slug: "papatya-buketleri" },
  { id: "lilyum", ad: "Lilyumlu buketler" },
  { id: "karisik", ad: "Karışık buketler", slug: "karisik-buketler" },
  { id: "isteme", ad: "İsteme buketleri", slug: "soz-ve-kiz-isteme" },
  { id: "orkide", ad: "Orkideler", slug: "orkideler" },
  { id: "salon", ad: "Salon bitkileri", slug: "salon-bitkileri" },
  { id: "celenk", ad: "Çelenkler", slug: "celenkler" },
  { id: "kaput", ad: "Kaput süslemeleri" },
  { id: "yan", ad: "Ayna, kapı ve arka süslemeler" },
  { id: "kokina", ad: "Kokinalar", slug: "yilbasi" },
];

export const urunler = [
  {
    foto: "kirmizi-gul-buketi",
    tur: "gul",
    ad: "Kırmızı gül buketi",
    aciklama: "Kırmızı güller ve beyaz cipso",
    sayfalar: ["buketler", "gul-buketleri", "yil-donumu", "sevgililer-gunu"],
  },
  {
    foto: "pembe-gul-buketi",
    tur: "gul",
    ad: "Pembe gül buketi",
    aciklama: "Pembe güller ve beyaz cipso",
    sayfalar: ["buketler", "gul-buketleri", "dogum-gunu", "yil-donumu", "sevgililer-gunu", "kadinlar-gunu", "anneler-gunu"],
  },
  {
    foto: "kirmizi-beyaz-gul-buketi",
    tur: "gul",
    ad: "Kırmızı beyaz gül buketi",
    aciklama: "Kırmızı ve beyaz güller, cipso, okaliptüs",
    sayfalar: ["buketler", "gul-buketleri", "yil-donumu", "sevgililer-gunu"],
  },
  {
    foto: "beyaz-gul-buketi",
    tur: "gul",
    ad: "Beyaz gül buketi",
    aciklama: "Beyaz güller ve altın rengi cipso",
    sayfalar: ["buketler", "gul-buketleri", "yil-donumu"],
  },
  {
    foto: "papatya-turuncu-gul-buketi",
    tur: "papatya",
    ad: "Papatyalı turuncu gül buketi",
    aciklama: "Beyaz papatyalar, turuncu ve lila güller",
    sayfalar: ["buketler", "papatya-buketleri", "dogum-gunu", "ogretmenler-gunu"],
  },
  {
    foto: "gerbera-buketi",
    tur: "papatya",
    ad: "Krem gerbera buketi",
    aciklama: "Gerbera, kasımpatı ve mor lisyantus",
    sayfalar: ["buketler", "papatya-buketleri", "gecmis-olsun", "kadinlar-gunu", "ogretmenler-gunu"],
  },
  {
    foto: "kasimpati-buketi",
    tur: "papatya",
    ad: "Beyaz mor kasımpatı buketi",
    aciklama: "Kasımpatılar ve kırmızı glayöl",
    sayfalar: ["buketler", "papatya-buketleri", "karisik-buketler", "gecmis-olsun", "kadinlar-gunu"],
  },
  {
    foto: "beyaz-lilyum-buketi",
    tur: "lilyum",
    ad: "Beyaz lilyum buketi",
    aciklama: "Beyaz lilyum ve lisyantus",
    sayfalar: ["buketler", "yil-donumu", "anneler-gunu"],
  },
  {
    foto: "mor-lilyumlu-buket",
    tur: "lilyum",
    ad: "Mor lilyumlu buket",
    aciklama: "Lilyum, güller ve lila kasımpatı",
    sayfalar: ["buketler", "karisik-buketler", "anneler-gunu"],
  },
  {
    foto: "beyaz-lilyumlu-karisik-buket",
    tur: "lilyum",
    ad: "Beyaz lilyumlu karışık buket",
    aciklama: "Beyaz lilyum, sarı ve lila kasımpatı",
    sayfalar: ["buketler", "karisik-buketler", "anneler-gunu", "ogretmenler-gunu"],
  },
  {
    foto: "mavi-ambalajli-lilyum-buketi",
    tur: "lilyum",
    ad: "Mavi ambalajlı lilyum buketi",
    aciklama: "Beyaz lilyum, kırmızı gül, mavi ve pembe kasımpatı",
    sayfalar: ["buketler", "karisik-buketler", "dogum-gunu", "yil-donumu", "anneler-gunu"],
  },
  {
    foto: "karanfilli-karisik-buket",
    tur: "karisik",
    ad: "Karanfilli karışık buket",
    aciklama: "Karanfil, gül ve renkli kasımpatı",
    sayfalar: ["buketler", "karisik-buketler", "dogum-gunu", "ogretmenler-gunu"],
  },
  {
    foto: "lila-ambalajli-renkli-buket",
    tur: "karisik",
    ad: "Lila ambalajlı renkli buket",
    aciklama: "Güller, mavi, pembe ve sarı kasımpatı",
    sayfalar: ["buketler", "karisik-buketler", "dogum-gunu", "kadinlar-gunu"],
  },
  {
    foto: "beyaz-ambalajli-renkli-buket",
    tur: "karisik",
    ad: "Beyaz ambalajlı renkli buket",
    aciklama: "Kırmızı güller, mavi ve mor kasımpatı",
    sayfalar: ["buketler", "karisik-buketler", "dogum-gunu"],
  },
  {
    foto: "kirmizi-ambalajli-renkli-buket",
    tur: "karisik",
    ad: "Kırmızı ambalajlı renkli buket",
    aciklama: "Beyaz ve turuncu güller, renkli kasımpatı",
    sayfalar: ["buketler", "karisik-buketler", "dogum-gunu"],
  },
  {
    foto: "siyah-ambalajli-renkli-buket",
    tur: "karisik",
    ad: "Siyah ambalajlı renkli buket",
    aciklama: "Turuncu gül, mor ve hardal kasımpatı",
    sayfalar: ["buketler", "karisik-buketler", "dogum-gunu"],
  },
  {
    foto: "beyaz-isteme-buketi",
    tur: "isteme",
    ad: "Beyaz isteme buketi",
    aciklama: "Üzerinde altın yazılı şerit",
    sayfalar: ["soz-ve-kiz-isteme"],
  },
  {
    foto: "sari-orkide",
    tur: "orkide",
    ad: "Sarı orkide",
    aciklama: "Çift dallı, dibinde sarı ve beyaz çiçeklerle",
    sayfalar: ["saksi-cicekleri", "orkideler", "anneler-gunu"],
  },
  {
    foto: "yuka",
    tur: "salon",
    ad: "Yuka",
    aciklama: "Uzun yapraklı, kolay bakılan salon bitkisi",
    sayfalar: ["saksi-cicekleri", "salon-bitkileri"],
  },
  {
    foto: "benjamin",
    tur: "salon",
    ad: "Benjamin",
    aciklama: "Küçük parlak yapraklı, boylu salon bitkisi",
    sayfalar: ["saksi-cicekleri", "salon-bitkileri"],
  },
  {
    foto: "seflera",
    tur: "salon",
    ad: "Şeflera",
    aciklama: "Şemsiye yapraklı, destek çubuklu ve boylu",
    sayfalar: ["saksi-cicekleri", "salon-bitkileri"],
  },
  {
    foto: "kirmizi-beyaz-celenk",
    tur: "celenk",
    ad: "Kırmızı beyaz çelenk",
    aciklama: "Yazılı şerit ve kırmızı kurdeleyle",
    sayfalar: ["celenkler", "acilis-celenkleri", "dugun-celenkleri"],
  },
  {
    foto: "beyaz-cicekli-kaput",
    tur: "kaput",
    ad: "Beyaz çiçekli kaput süslemesi",
    aciklama: "Beyaz lilyum, gül ve yeşillik",
    sayfalar: ["gelin-arabasi"],
  },
  {
    foto: "kalpli-gelin-arabasi",
    tur: "kaput",
    ad: "Kalpli kaput süslemesi",
    aciklama: "Kırmızı çiçekten kalp ve kırmızı tül",
    sayfalar: ["gelin-arabasi"],
  },
  {
    foto: "pembe-tullu-gelin-arabasi",
    tur: "kaput",
    ad: "Pembe tüllü araba süslemesi",
    aciklama: "Kaput çiçeği, pembe ve beyaz tüller",
    sayfalar: ["gelin-arabasi"],
  },
  {
    foto: "kirmizi-gullu-gelin-arabasi",
    tur: "yan",
    ad: "Kırmızı güllü yan süsleme",
    aciklama: "Aynada ve kapı kollarında gül, boncuk ve rafya",
    sayfalar: ["gelin-arabasi"],
  },
  {
    foto: "harfli-gelin-arabasi",
    tur: "yan",
    ad: "Harfli arka süsleme",
    aciklama: "Arka camda çiçekten baş harfler, kırmızı ve beyaz tül",
    sayfalar: ["gelin-arabasi"],
  },
  {
    foto: "beyaz-gullu-gelin-arabasi",
    tur: "yan",
    ad: "Beyaz güllü yan süsleme",
    aciklama: "Aynada ve kapı kollarında gül, kurdele ve rafya",
    sayfalar: ["gelin-arabasi"],
  },
  {
    foto: "beyaz-tuylu-kokina",
    tur: "kokina",
    ad: "Beyaz tüylü kokina",
    aciklama: "Kokina, pamuk, kozalak ve kuru portakal",
    sayfalar: ["yilbasi"],
  },
  {
    foto: "kirmizi-ambalajli-kokina",
    tur: "kokina",
    ad: "Kırmızı ambalajlı kokina",
    aciklama: "Kokina, kuru portakal ve yılbaşı süsleri",
    sayfalar: ["yilbasi"],
  },
  {
    foto: "pelus-ambalajli-kokina",
    tur: "kokina",
    ad: "Ayıcıklı kokina",
    aciklama: "Peluş ambalajda, tarçın ve kuru portakalla",
    sayfalar: ["yilbasi"],
  },
];

// Ana sayfada gösterilen ürünler (foto değerleri)
const vitrin = ["kirmizi-gul-buketi", "papatya-turuncu-gul-buketi", "beyaz-tuylu-kokina", "beyaz-cicekli-kaput"];

export const vitrinUrunleri = vitrin.map((foto) => urunler.find((urun) => urun.foto === foto));

// Kategori kartlarında görünen fotoğraflar. Yazılmayan sayfada ilk ürünün fotoğrafı,
// hiç ürün yoksa logodaki buket çizimi kullanılır.
const kapaklar = {
  buketler: "lila-ambalajli-renkli-buket",
  "gul-buketleri": "pembe-gul-buketi",
  "papatya-buketleri": "gerbera-buketi",
  "karisik-buketler": "karanfilli-karisik-buket",
  "gelin-arabasi": "kalpli-gelin-arabasi",
  yilbasi: "kirmizi-ambalajli-kokina",
  "dogum-gunu": "beyaz-ambalajli-renkli-buket",
  "yil-donumu": "beyaz-gul-buketi",
  "sevgililer-gunu": "kirmizi-beyaz-gul-buketi",
  "kadinlar-gunu": "kasimpati-buketi",
  "anneler-gunu": "mor-lilyumlu-buket",
  "ogretmenler-gunu": "papatya-turuncu-gul-buketi",
};

const sayfaUrunleri = (slug) => urunler.filter(({ sayfalar }) => sayfalar.includes(slug));

export const sayfaFotograflari = (slug) => sayfaUrunleri(slug).map(({ foto }) => foto);
export const urunSayisi = (slug) => sayfaUrunleri(slug).length;
export const kapakFoto = (slug) => kapaklar[slug] ?? sayfaUrunleri(slug)[0]?.foto;

// Sayfanın ürünlerini türlerine göre ayırır; boş türler gelmez
export function sayfaGruplari(slug) {
  const sayfadakiler = sayfaUrunleri(slug);
  return turler
    .map((tur) => ({ ...tur, urunler: sayfadakiler.filter((urun) => urun.tur === tur.id) }))
    .filter(({ urunler }) => urunler.length > 0);
}
