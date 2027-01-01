// Arama motorlarının okuduğu, sayfada görünmeyen veri
export default function YapisalVeri({ veri }) {
  if (!veri) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(veri).replace(/</g, "\\u003c") }}
    />
  );
}
