import Buket from "./Buket";
import styles from "./MainSection.module.css";

// Tezgâhın üzeri: logodaki vazo, alana sığan en büyük ölçüde
export default function Sahne() {
  return (
    <div className={styles.sahneAlan}>
      <Buket />
    </div>
  );
}
