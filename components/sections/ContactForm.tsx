"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import styles from "./ContactForm.module.scss";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    if (!name || !phone) {
      setErrorMessage("Укажите имя и телефон.");
      setState("error");
      return;
    }

    setErrorMessage(null);
    setState("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        if (data.error === "not_configured") {
          setErrorMessage(
            "Онлайн-заявка временно недоступна. Позвоните, пожалуйста, по телефону — мы на связи круглосуточно.",
          );
        } else {
          setErrorMessage(
            "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.",
          );
        }
        setState("error");
        return;
      }

      form.reset();
      setState("success");
    } catch {
      setErrorMessage(
        "Проблема с сетью. Проверьте подключение или позвоните нам.",
      );
      setState("error");
    }
  }

  const disabled = state === "loading" || state === "success";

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
          disabled={disabled}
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
          disabled={disabled}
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
          disabled={disabled}
          placeholder="Кратко опишите ситуацию — перезвоним и уточним детали."
        />
      </div>
      <p className={styles.hint}>
        Нажимая «Отправить», вы соглашаетесь с обработкой персональных данных
        для обратной связи. Политику конфиденциальности предоставим по запросу.
      </p>
      {errorMessage && state === "error" && (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      )}
      <Button type="submit" variant="primary" disabled={disabled}>
        {state === "loading"
          ? "Отправка…"
          : state === "success"
            ? "Заявка отправлена"
            : "Отправить"}
      </Button>
      {state === "success" && (
        <p className={styles.success} role="status">
          Спасибо. Мы свяжемся с вами по указанному номеру. Срочно звоните на{" "}
          <a href={`tel:${siteConfig.phoneTel}`}>{siteConfig.phoneDisplay}</a>.
        </p>
      )}
    </form>
  );
}
