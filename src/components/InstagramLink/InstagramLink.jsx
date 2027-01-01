import { isletme } from "@/data/isletme";
import styles from "./InstagramLink.module.css";

export default function InstagramLink({ children }) {
  return (
    <a className={styles.link} href={isletme.instagram.link} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
        </g>
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
      <span>{children ?? `Instagram: @${isletme.instagram.ad}`}</span>
    </a>
  );
}
