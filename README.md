# Gizem Çiçekçilik

Next.js ile hazırlanan çiçekçi web sitesi.

```bash
npm run dev
```

Tarayıcıda http://localhost:3000 adresini açın.

- Menü öğeleri ve sayfaları: `src/data/menu.js`
- Header ve menü: `src/components/Header/`
- **Ürünler ve fotoğrafları**: `src/data/urunler.js`
- Kategori yazıları: `src/data/icerik.js`
- Sık sorulan sorular: `src/data/sorular.js`, kategori sayfalarındakiler `src/data/kategoriSorulari.js`
- WhatsApp sipariş hattı: `HatSeridi` (üst şerit), `YuzenDugme` (sağ alt), `MobilBar` (telefonda alt çubuk), `SiparisHatti` (ana sayfa bölümü)
- Ana sayfa açılış bölümü: `src/components/MainSection/`
- Telefon, adres, saatler, Google puanı: `src/data/isletme.js`
- Renkler ve ölçüler: `src/app/globals.css`
- Logo (vektör): `public/logo.svg`, orijinali: `tasarim/gizem-cicekcilik-logo.jpeg`

## Ürün eklemek

1. Dik (3:4) fotoğrafı `public/fotograflar/` klasörüne koyun (ör. `sari-orkide.jpg`).
2. `src/data/urunler.js` listesine ekleyin. `sayfalar`, ürünün görüneceği menü sayfalarıdır:

```js
{
  foto: "sari-orkide",
  tur: "orkide",
  ad: "Sarı orkide",
  aciklama: "Çift dallı, seramik saksıda",
  sayfalar: ["orkideler", "anneler-gunu"],
},
```

`tur`, ürünün sayfada hangi başlığın altında duracağıdır. Yeni bir tür (örnekteki `orkide` gibi) kullanacaksanız aynı dosyadaki `turler` listesine de ekleyin.

Kart ve WhatsApp sipariş düğmesi kendiliğinden oluşur. Ana sayfadaki dört ürün aynı dosyadaki `vitrin` listesidir.

## Yayına almadan önce

`.env` dosyasına sitenin adresini yazın. Site haritası ve paylaşım görseli bunu kullanır:

```bash
NEXT_PUBLIC_SITE_URL=https://alanadiniz.com
```

## Google'da görünmek (SEO)

- Arama başlıkları ve açıklamaları: `src/data/seo.js`
- Google Search Console doğrulama kodu: `src/app/layout.jsx` içindeki `verification` satırı (silmeyin, site doğrulaması düşer)
- Site haritası: `/sitemap.xml` (yeni sayfalar ve fotoğraflar kendiliğinden eklenir)
- Telefon, adres ve saatler Google İşletme Profili'yle birebir aynı kalmalı: `src/data/isletme.js`
