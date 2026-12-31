// Ana sayfadaki "yaklaşan gün" satırı bu tarihlerden hesaplanır.

// Anneler Günü: mayısın ikinci pazarı
function mayisinIkinciPazari(yil) {
  const ilkGun = new Date(Date.UTC(yil, 4, 1)).getUTCDay();
  return 1 + ((7 - ilkGun) % 7) + 7;
}

const gunler = [
  { slug: "sevgililer-gunu", ad: "Sevgililer Günü", tarih: (yil) => Date.UTC(yil, 1, 14) },
  { slug: "kadinlar-gunu", ad: "Kadınlar Günü", tarih: (yil) => Date.UTC(yil, 2, 8) },
  { slug: "anneler-gunu", ad: "Anneler Günü", tarih: (yil) => Date.UTC(yil, 4, mayisinIkinciPazari(yil)) },
  { slug: "ogretmenler-gunu", ad: "Öğretmenler Günü", tarih: (yil) => Date.UTC(yil, 10, 24) },
  { slug: "yilbasi", ad: "Yılbaşı", tarih: (yil) => Date.UTC(yil, 11, 31) },
];

const GUN = 24 * 60 * 60 * 1000;

// bugun: "2026-12-31" biçiminde. En çok `sinir` gün sonraki ilk özel günü döndürür.
export function yaklasanGun(bugun, sinir = 30) {
  const simdi = Date.parse(bugun);
  const yil = Number(bugun.slice(0, 4));

  return [yil, yil + 1]
    .flatMap((y) => gunler.map(({ slug, ad, tarih }) => ({ slug, ad, zaman: tarih(y) })))
    .map((gun) => ({ ...gun, kalan: Math.round((gun.zaman - simdi) / GUN) }))
    .filter(({ kalan }) => kalan >= 0 && kalan <= sinir)
    .sort((a, b) => a.kalan - b.kalan)[0];
}
