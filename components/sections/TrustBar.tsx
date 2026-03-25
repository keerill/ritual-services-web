import { trustLines } from "@/lib/trust";
import styles from "./TrustBar.module.scss";

export function TrustBar() {
  return (
    <section className={styles.section} aria-label="Почему нам доверяют">
      <div className={styles.inner}>
        <ul className={styles.list}>
          {trustLines.map((text) => (
            <li key={text} className={styles.item}>
              <span className={styles.value}>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
