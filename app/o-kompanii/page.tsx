import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "О компании",
  description: `Ритуальное агентство в ${siteConfig.city}: опыт, лицензия, прозрачные цены. Адрес и телефоны.`,
  openGraph: {
    title: `О компании · ${siteConfig.name}`,
    description: `Ритуальные услуги в ${siteConfig.city} с ${siteConfig.foundingDate} года.`,
  },
};

export default function AboutPage() {
  return (
    <article className={styles.article}>
      <h1 className={styles.title}>О компании</h1>
      <p className={styles.lead}>
        Ритуальная служба «Вечная память родным и близким» работает в Волгограде
        и области, помогая семьям достойно проводить близких и решать все
        сопутствующие вопросы — от документов до организации церемонии и
        благоустройства места захоронения.
      </p>
      <p className={styles.p}>
        Мы придерживаемся прозрачного ценообразования: стоимость фиксируется в
        договоре и не меняется без вашего согласия. Наши специалисты
        сопровождают вас на каждом этапе и отвечают на вопросы в дневное и
        ночное время.
      </p>
      <h2 className={styles.h2}>Контакты</h2>
      <p className={styles.p}>
        <strong>Телефоны (круглосуточно):</strong>
      </p>
      <ul className={styles.list}>
        {siteConfig.phones.map((p) => (
          <li key={p.tel}>
            <a href={`tel:${p.tel}`}>{p.display}</a>
          </li>
        ))}
      </ul>
      <p className={styles.p}>
        <strong>Адрес:</strong> {siteConfig.addressLocal}
      </p>
      <p className={styles.p}>
        Для заявки вы также можете оставить контакты в форме на странице
        «Контакты» — перезвоним вам.
      </p>
    </article>
  );
}
