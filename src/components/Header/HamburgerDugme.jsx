import styles from "./Header.module.css";

export default function HamburgerDugme({ ref, acik, onClick }) {
  return (
    <button
      ref={ref}
      type="button"
      className={styles.hamburger}
      aria-label={acik ? "Menüyü kapat" : "Menüyü aç"}
      aria-expanded={acik}
      aria-controls="mobil-menu"
      onClick={onClick}
    >
      <span />
      <span />
      <span />
    </button>
  );
}
