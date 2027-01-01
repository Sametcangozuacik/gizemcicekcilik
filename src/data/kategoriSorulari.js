// Kategori sayfalarının altındaki sorular. Anahtarlar menu.js'deki slug değerleridir.
// İnsanların Google'da aradığı ifadelerden yola çıkılarak yazıldı; her sayfanınki farklı olmalı.
// Her satır: [soru, cevap]

export const kategoriSorulari = {
  buketler: {
    baslik: "Çumra’da çiçek buketi alırken",
    sorular: [
      ["Çumra’da buket çiçek nereden alınır?", "Alparslan Türkeş Caddesi’ndeki dükkânımıza uğrayabilir ya da WhatsApp’tan yazıp buketinizi hazırlatabilirsiniz."],
      ["Çumra’da buket fiyatları neye göre değişir?", "Çiçeğin türü, dal sayısı, mevsim ve ambalaj fiyatı belirler. Bütçenizi söylerseniz ona göre bir buket öneririz."],
      ["Hangi çiçek kime alınır?", "Sevgiliye ve eşe gül, arkadaşa ve öğretmene papatya, anneye lilyum ya da orkide sık seçilir. Kararsızsanız karışık buket güvenli bir tercihtir."],
    ],
  },
  "gul-buketleri": {
    baslik: "Çumra’da gül buketi hakkında",
    sorular: [
      ["Çumra’da gül buketi fiyatı nasıl belirlenir?", "En çok gül sayısı belirler. Sevgililer Günü gibi yoğun günlerde gülün fiyatı da değişir. Kaç gül istediğinizi yazın, güncel tutarı söyleyelim."],
      ["Kaç gül alınır?", "Tek gül sade bir jesttir, 7 ve 11 gül sık tercih edilir. Yıl dönümünde geçen yıl sayısı kadar gül almak da güzel bir fikirdir."],
      ["Gül renklerinin anlamı nedir?", "Kırmızı aşkı, pembe hayranlık ve teşekkürü, beyaz saflığı ve yeni başlangıçları, sarı ve turuncu ise dostluğu ve neşeyi anlatır."],
    ],
  },
  "papatya-buketleri": {
    baslik: "Papatya buketi hakkında",
    sorular: [
      ["Papatya buketi kime alınır?", "Arkadaşa, kardeşe, öğretmene ve yeni tanıştığınız birine rahatlıkla verilir. İddiasız ve neşeli bir çiçektir."],
      ["Çumra’da her mevsim papatya bulunur mu?", "Papatya ve papatya görünümlü kasımpatı çeşitleri mevsime göre değişir. Yazın, o gün dükkânda olanı söyleyelim."],
    ],
  },
  "karisik-buketler": {
    baslik: "Karışık buket hakkında",
    sorular: [
      ["Karışık bukette hangi çiçekler olur?", "Gül, kasımpatı, karanfil, lilyum ve lisyantus en sık kullandığımız çiçeklerdir. Mevsime göre içerik değişir."],
      ["Fotoğraftaki buketin aynısı hazırlanır mı?", "Renkleri ve havası korunur, ama çiçekler o gün dükkânda olana göre küçük farklar gösterebilir. Değişiklik olacaksa önceden haber veririz."],
      ["Mavi çiçekler gerçek mi?", "Evet, gerçek kasımpatılardır. Mavi renk çiçeğin doğal rengi değildir, sonradan renklendirilir."],
    ],
  },
  "kutulu-cicekler": {
    baslik: "Kutuda çiçek hakkında",
    sorular: [
      ["Kutuda gül kaç gün dayanır?", "Kutunun içindeki süngeri nemli tutarsanız çiçekler birkaç gün tazeliğini korur. Güneşten ve kaloriferden uzak tutun."],
      ["Çumra’da iş yerine kutuda çiçek gönderilir mi?", "Kutu vazo istemediği için iş yerine uygundur. Adresi, kişinin adını ve mesai saatlerini yazın."],
    ],
  },
  orkideler: {
    baslik: "Çumra’da orkide alırken",
    sorular: [
      ["Çumra’da orkide fiyatı neye göre değişir?", "Dal sayısı, çiçeğin rengi ve büyüklüğü ile saksı fiyatı belirler. Çift dallı orkideler tek dallılardan daha yüksek fiyatlıdır."],
      ["Orkide ne zaman hediye edilir?", "Yeni ev, yeni iş, açılış, Anneler Günü ve teşekkür için uygundur. Uzun süre çiçekli kaldığı için kalıcı bir hediyedir."],
      ["Sarı orkide var mı?", "Renkler döneme göre değişir. Sarı, beyaz ya da mor istediğinizi yazın, dükkânda olanların fotoğrafını gönderelim."],
    ],
  },
  "saksi-cicekleri": {
    baslik: "Çumra’da saksı çiçeği alırken",
    sorular: [
      ["Çumra’da saksı çiçeği nereden alınır?", "Dükkânımızın önünde ve içinde saksı çiçekleri, orkideler ve salon bitkileri var. Uğrayıp yerinde seçebilirsiniz."],
      ["Yeni eve hangi saksı çiçeği götürülür?", "Orkide her eve uyar ve az yer kaplar. Evde geniş bir köşe varsa yuka ya da benjamin güzel durur."],
      ["İş yeri açılışına saksı çiçeği olur mu?", "Evet. Çelenk bir gün durur, saksı çiçeği iş yerinde kalır. Saksıya kart da ekletebilirsiniz."],
    ],
  },
  "salon-bitkileri": {
    baslik: "Salon bitkileri hakkında",
    sorular: [
      ["En kolay bakılan salon bitkisi hangisi?", "Bu üçü içinde en dayanıklısı yukadır. Aydınlık bir yerde durur ve toprağı kuruduktan sonra sulanır."],
      ["Benjamin neden yaprak döker?", "Yeri değişince, cereyanda kalınca ya da düzensiz sulanınca yaprak döker. Aydınlık bir yere koyup yerini değiştirmeyin."],
      ["Evde kedi veya köpek varsa bu bitkiler uygun mu?", "Yuka, benjamin ve şeflera yenirse kedi ve köpeklere dokunabilir. Hayvanın ulaşamayacağı bir yere koyun ya da orkide tercih edin."],
    ],
  },
  celenkler: {
    baslik: "Çumra’da çelenk siparişi",
    sorular: [
      ["Çumra’da çelenk siparişi nasıl verilir?", "Törenin türünü, yerini, saatini ve şeritte yazacak ismi WhatsApp’tan yazın ya da arayın."],
      ["Çelenge ne yazılır?", "Genellikle gönderenin adı, ailesi ya da kurumu yazılır. Dilerseniz kısa bir kutlama veya taziye cümlesi eklenir."],
      ["Çelengi ne kadar önceden sipariş etmeliyim?", "Düğün ve açılış için birkaç gün önceden yazmanız iyi olur. Cenaze için doğrudan arayın."],
    ],
  },
  "acilis-celenkleri": {
    baslik: "Açılış çelengi hakkında",
    sorular: [
      ["Açılış çelengine ne yazılır?", "“Hayırlı olsun, bol kazançlar dileriz” gibi kısa bir cümle ve gönderenin adı yeterlidir."],
      ["Açılışa çelenk mi, saksı çiçeği mi gönderilir?", "Çelenk açılış gününde dikkat çeker. Orkide gibi bir saksı çiçeği ise iş yerinde uzun süre kalır. İkisi birlikte de gönderilebilir."],
    ],
  },
  "dugun-celenkleri": {
    baslik: "Düğün çelengi hakkında",
    sorular: [
      ["Çumra’daki düğün salonuna çelenk gönderilir mi?", "Salonun adını, düğünün tarihini ve başlama saatini yazın, teslimi önceden planlayalım."],
      ["Düğün çelengine ne yazılır?", "“Bir ömür boyu mutluluklar dileriz” gibi bir cümlenin altına ailenin veya kurumun adı yazılır."],
    ],
  },
  "cenaze-celenkleri": {
    baslik: "Cenaze çelengi hakkında",
    sorular: [
      ["Cenaze çelengine ne yazılır?", "“Başınız sağ olsun” veya “Acınızı paylaşıyoruz” ifadesiyle gönderenin adı ya da kurumu yazılır."],
      ["Çelenk nereye gönderilir?", "Cenaze namazının kılınacağı camiye, mezarlığa veya taziye evine gönderilebilir. Aile çelenk istemediğini belirtmişse buna uyun."],
      ["Aynı gün cenaze çelengi hazırlanır mı?", "Törenin saatine göre değişir. Yazmak yerine doğrudan arayın, yetişip yetişmeyeceğini hemen söyleyelim."],
    ],
  },
  ferforje: {
    baslik: "Ferforje çiçek hakkında",
    sorular: [
      ["Ferforje çiçek nedir?", "Ayaklı metal bir sehpanın üzerine hazırlanan yüksek çiçek aranjmanıdır. Çelenge göre daha zarif durur."],
      ["Ferforje ile çelenk arasındaki fark nedir?", "Çelenk geniş ve uzaktan okunan bir panodur, ferforje ise çiçeği öne çıkarır. Salon içinde ferforje daha az yer kaplar."],
    ],
  },
  "dogum-gunu": {
    baslik: "Çumra’da doğum günü çiçeği",
    sorular: [
      ["Doğum gününde hangi çiçek alınır?", "Renkli karışık buketler her yaşa uygundur. Kişinin sevdiği rengi biliyorsanız ona göre hazırlatın."],
      ["Çumra’ya sürpriz doğum günü çiçeği gönderebilir miyim?", "Adresi, alıcının adını ve istediğiniz saati yazın. Sürprizi bozmamak için kimi aramamız gerektiğini de belirtin."],
      ["Doğum günü kartına ne yazılır?", "“İyi ki doğdun, iyi ki varsın” gibi kısa ve içten bir cümle yeter. Kart notunuzu siparişle birlikte yazın."],
    ],
  },
  "yil-donumu": {
    baslik: "Yıl dönümü çiçeği hakkında",
    sorular: [
      ["Yıl dönümünde eşime hangi çiçeği almalıyım?", "Kırmızı gül klasiktir. Değişiklik isterseniz nikâhınızdaki çiçeği ya da onun en sevdiği rengi seçin."],
      ["Yıl dönümü çiçeğini iş yerine gönderebilir miyim?", "Çumra’daki iş yerinin adını, adresini ve mesai saatlerini yazın, uygun saati birlikte belirleyelim."],
    ],
  },
  "soz-ve-kiz-isteme": {
    baslik: "Çumra’da kız isteme çiçeği",
    sorular: [
      ["Kız isteme çiçeği hangi renk olur?", "En çok beyaz, pembe ve krem tonları seçilir. Kırmızı gül isteyenler de vardır; kesin bir kural yoktur."],
      ["Kız isteme çiçeğini kim alır?", "Gelenekte çiçeği ve çikolatayı damat tarafı götürür."],
      ["İsteme buketinde kaç gül olur?", "51 ve 101 gibi kalabalık buketler de, daha sade olanlar da tercih edilir. Bütçenizi ve beğendiğiniz örneği gönderin."],
      ["Söz ve nişan için de çiçek hazırlıyor musunuz?", "Evet. Tarihi ve istediğiniz renkleri yazın."],
    ],
  },
  "gelin-buketi": {
    baslik: "Çumra’da gelin buketi",
    sorular: [
      ["Gelin buketi ne zaman sipariş edilir?", "Düğünden birkaç hafta önce konuşmak iyi olur. Böylece istediğiniz çiçeğin o tarihte bulunup bulunmadığı belli olur."],
      ["Gelinliğe uygun buket nasıl seçilir?", "Kabarık gelinliğe yuvarlak ve dolgun, düz kesim gelinliğe daha ince ve sarkan buketler yakışır."],
      ["Gelin buketi canlı mı, yapay mı olmalı?", "Canlı buket doğal ve kokulu durur, yapay buket hatıra olarak saklanır. Hangisini istediğinizi yazın."],
    ],
  },
  "gelin-arabasi": {
    baslik: "Çumra’da gelin arabası süsleme",
    sorular: [
      ["Çumra’da gelin arabası süsleme fiyatı neye göre değişir?", "Yalnızca kaput mu, ayna ve kapılar da mı süsleneceği, kullanılan çiçek ve tül miktarı fiyatı belirler."],
      ["Çiçekler araba boyasına zarar verir mi?", "Arabanızda hassas bir kaplama ya da yeni boya varsa önceden söyleyin, süslemeyi ona göre yapalım."],
      ["Düğün günü için ne zaman yer ayırtmalıyım?", "Yaz aylarında ve hafta sonlarında yoğunluk olur. Tarihiniz belli olur olmaz yazın."],
    ],
  },
  "gecmis-olsun": {
    baslik: "Geçmiş olsun çiçeği hakkında",
    sorular: [
      ["Hastaya hangi çiçek götürülür?", "Az kokulu, küçük ve açık renkli çiçekler uygundur. Lilyum gibi yoğun kokulu çiçeklerden kaçının."],
      ["Hastaneye çiçek gönderebilir miyim?", "Önce hastanenin o servise çiçek kabul edip etmediğini sorun. Kabul edilmiyorsa çiçeği hastanın evine gönderebilirsiniz."],
    ],
  },
  "sevgililer-gunu": {
    baslik: "Çumra’da Sevgililer Günü çiçeği",
    sorular: [
      ["14 Şubat için çiçek ne zaman sipariş edilir?", "Birkaç gün önceden yazmanızı öneririz. O gün hem gül hem de teslim saatleri çabuk dolar."],
      ["Sevgililer Günü’nde kırmızı gül dışında ne alınır?", "Pembe gül, kırmızı beyaz karışık buket ve orkide güzel seçeneklerdir."],
    ],
  },
  "kadinlar-gunu": {
    baslik: "8 Mart için çiçek",
    sorular: [
      ["İş yerindeki kadınlar için toplu çiçek hazırlanır mı?", "Kişi sayısını, bütçenizi ve teslim gününü yazın. Kalabalık siparişleri erken konuşmak iyi olur."],
      ["Kadınlar Günü’nde hangi çiçek verilir?", "Tek dal gül, karanfil ya da küçük bir papatya demeti sık tercih edilir."],
    ],
  },
  "anneler-gunu": {
    baslik: "Çumra’da Anneler Günü çiçeği",
    sorular: [
      ["Anneler Günü ne zaman?", "Her yıl mayıs ayının ikinci pazar günü kutlanır."],
      ["Başka şehirden Çumra’daki anneme çiçek gönderebilir miyim?", "Evet. Adresi, günü ve kart notunuzu WhatsApp’tan yazın; çiçeği Çumra’daki dükkânımızda hazırlayalım."],
      ["Anneye hangi çiçek alınır?", "Bakmayı seviyorsa orkide, vazoda çiçek seviyorsa lilyumlu ya da güllü bir buket güzel olur."],
    ],
  },
  "ogretmenler-gunu": {
    baslik: "24 Kasım için çiçek",
    sorular: [
      ["Öğretmene hangi çiçek alınır?", "Papatya, gerbera ve kasımpatı gibi sade çiçekler uygundur."],
      ["Sınıf adına çiçek siparişi verebilir miyiz?", "Evet. Kartta yazacak sınıf ve isimleri, okulun adını ve teslim saatini yazın."],
    ],
  },
  yilbasi: {
    baslik: "Kokina hakkında",
    sorular: [
      ["Kokina nedir?", "Yeşil, dikenli dalların üzerine kırmızı meyvelerin bağlanmasıyla hazırlanan yılbaşı çiçeğidir. Uğur getirdiğine inanılır."],
      ["Kokina ne kadar dayanır?", "Su istemez, haftalarca durur. Kuruyunca rengi koyulaşır ama şeklini korur."],
      ["Çumra’da kokina ne zaman bulunur?", "Genellikle aralık ayında satılır. Yılbaşından birkaç gün önce yazarsanız seçenek daha çok olur."],
    ],
  },
};
