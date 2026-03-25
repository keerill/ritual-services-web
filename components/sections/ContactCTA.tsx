import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import styles from "./ContactCTA.module.scss";

export function ContactCTA() {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className={styles.inner}>
        <div className={styles.card}>
          <h2 id="cta-heading" className={styles.title}>
            Свяжитесь с нами
          </h2>
          <p className={styles.text}>
            Позвоните в любое время — линия круглосуточная. Подскажем первые
            шаги и при необходимости выедем на место. Заявку в форме
            обрабатываем в дневное время как можно быстрее; ночью звонок
            надёжнее для срочных вопросов.
          </p>
          <div className={styles.actions}>
            <Button href={`tel:${siteConfig.phoneTel}`} variant="primary">
              {siteConfig.phoneDisplay}
            </Button>
            <Button href="/kontakty" variant="secondary">
              Форма связи
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
