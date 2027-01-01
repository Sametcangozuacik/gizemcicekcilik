import { isletme } from "@/data/isletme";
import InstagramIkon from "./InstagramIkon";
import styles from "./InstagramLink.module.css";

export default function InstagramLink({ children }) {
  return (
    <a className={styles.link} href={isletme.instagram.link} target="_blank" rel="noopener noreferrer">
      <InstagramIkon />
      <span>{children ?? `Instagram: @${isletme.instagram.ad}`}</span>
    </a>
  );
}
