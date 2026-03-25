"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import styles from "./ContactForm.module.scss";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="name">
          Имя
        </label>
        <input
          className={styles.input}
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Как к вам обращаться"
        />
      </div>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="phone">
          Телефон
        </label>
        <input
          className={styles.input}
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          placeholder={siteConfig.phoneDisplay}
        />
      </div>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="message">
          Сообщение
        </label>
        <textarea
          className={styles.textarea}
          id="message"
          name="message"
          rows={4}
          placeholder="Кратко опишите ситуацию — перезвоним и уточним детали."
        />
      </div>
      <p className={styles.hint}>
        Нажимая «Отправить», вы соглашаетесь с обработкой персональных данных
        для обратной связи. Политику конфиденциальности предоставим по запросу.
      </p>
      <Button type="submit" variant="primary" disabled={sent}>
        {sent ? "Заявка отправлена" : "Отправить"}
      </Button>
      {sent && (
        <p className={styles.success} role="status">
          Спасибо. Мы свяжемся с вами по указанному номеру. Срочно звоните на{" "}
          <a href={`tel:${siteConfig.phoneTel}`}>{siteConfig.phoneDisplay}</a>.
        </p>
      )}
    </form>
  );
}
