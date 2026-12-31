import styles from "./Degerlendirme.module.css";

const YAPRAKLAR = [0, 72, 144, 216, 288];

// Yıldız yerine çiçek. doluluk: 0 ile 1 arası.
export default function Cicek({ sira, doluluk }) {
  const id = `cicek-dolgu-${sira}`;

  return (
    <svg className={styles.cicek} style={{ "--sira": sira }} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop offset={doluluk} stopColor="var(--gul-kurusu)" />
          <stop offset={doluluk} stopColor="var(--fildisi)" />
        </linearGradient>
        <clipPath id={`${id}-sinir`}>
          {YAPRAKLAR.map((aci) => (
            <ellipse key={aci} cx="24" cy="13" rx="8" ry="10" transform={`rotate(${aci} 24 24)`} />
          ))}
        </clipPath>
      </defs>
      <rect width="48" height="48" fill={`url(#${id})`} clipPath={`url(#${id}-sinir)`} />
      <g fill="none" stroke="var(--murdum)" strokeWidth="1.4">
        {YAPRAKLAR.map((aci) => (
          <ellipse key={aci} cx="24" cy="13" rx="8" ry="10" transform={`rotate(${aci} 24 24)`} />
        ))}
      </g>
      <circle cx="24" cy="24" r="4.5" fill="var(--murdum)" />
    </svg>
  );
}
