import { faqItems } from "@/lib/faq";
import styles from "./FAQ.module.scss";

export function FAQ() {
  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.inner}>
        <h2 id="faq-heading" className={styles.title}>
          Частые вопросы
        </h2>
        <p className={styles.intro}>
          Коротко отвечаем на то, что чаще всего спрашивают в первом разговоре.
        </p>
        <div className={styles.list}>
          {faqItems.map((item) => (
            <details key={item.question} className={styles.details}>
              <summary className={styles.summary}>{item.question}</summary>
              <p className={styles.answer}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
