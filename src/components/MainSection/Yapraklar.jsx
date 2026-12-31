import styles from "./MainSection.module.css";

// Sayfa açılınca bir kez dökülen taç yaprakları.
// x: yatay yer (%), boy: genişlik (px), sure ve gecikme: saniye, kay: yana savrulma (px)
const yapraklar = [
  { x: 8, boy: 20, sure: 8, gecikme: 0.6, kay: 90 },
  { x: 22, boy: 14, sure: 9.5, gecikme: 2.4, kay: -60 },
  { x: 36, boy: 24, sure: 7.5, gecikme: 1.5, kay: 70 },
  { x: 49, boy: 16, sure: 9, gecikme: 3.6, kay: 110 },
  { x: 58, boy: 22, sure: 8.5, gecikme: 0.9, kay: -80 },
  { x: 70, boy: 15, sure: 7, gecikme: 2.9, kay: 60 },
  { x: 81, boy: 26, sure: 9, gecikme: 1.9, kay: -100 },
  { x: 93, boy: 18, sure: 8, gecikme: 4.2, kay: -70 },
];

export default function Yapraklar() {
  return (
    <div className={styles.yapraklar} aria-hidden="true">
      {yapraklar.map(({ x, boy, sure, gecikme, kay }) => (
        <span
          key={x}
          style={{ left: `${x}%`, width: boy, "--sure": `${sure}s`, "--gecikme": `${gecikme}s`, "--kay": `${kay}px` }}
        />
      ))}
    </div>
  );
}
