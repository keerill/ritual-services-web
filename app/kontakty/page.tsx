import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/site";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Контакты",
  description: `Свяжитесь с ${siteConfig.name}: телефоны ${siteConfig.phoneDisplay} и другие, адрес в ${siteConfig.city}, форма обратной связи.`,
  openGraph: {
    title: `Контакты · ${siteConfig.name}`,
    description: `Ритуальные услуги в ${siteConfig.city}. Круглосуточные телефоны.`,
  },
};

export default function ContactsPage() {
  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <h1 className={styles.title}>Контакты</h1>
        <p className={styles.lead}>
          Звоните в любое время — линия круглосуточная. Форма ниже для не
          срочных вопросов; ответим в дневное время как можно быстрее.
        </p>
      </header>
      <div className={styles.grid}>
        <section className={styles.card} aria-labelledby="contact-block">
          <h2 id="contact-block" className={styles.h2}>
            Связь
          </h2>
          <div className={styles.phoneBlock}>
            <span className={styles.muted}>Телефоны</span>
            <ul className={styles.phoneList}>
              {siteConfig.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </li>
              ))}
            </ul>
            <span className={styles.phoneHint}>круглосуточно</span>
          </div>
          <p className={styles.line}>
            <span className={styles.muted}>Email</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
          <p className={styles.line}>
            <span className={styles.muted}>Адрес</span>
            {siteConfig.addressLocal}
          </p>
          <p className={styles.note}>
            Карту и схему проезда можно добавить после уточнения точки приёма.
          </p>
        </section>
        <section className={styles.formSection} aria-labelledby="form-heading">
          <h2 id="form-heading" className={styles.h2}>
            Форма заявки
          </h2>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
