import { reviews } from "@/lib/reviews";
import styles from "./Reviews.module.scss";

export function Reviews() {
  return (
    <section className={styles.section} aria-labelledby="reviews-title">
      <div className={styles.inner}>
        <h2 id="reviews-title" className={styles.title}>
          Отзывы
        </h2>
        <ul className={styles.grid}>
          {reviews.map((r) => (
            <li key={r.name} className={styles.card}>
              <p className={styles.name}>{r.name}</p>
              <p className={styles.text}>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
