import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/articles";
import { siteConfig } from "@/lib/site";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Помощь и статьи",
  description: `Памятки для семей: что делать после утраты, документы, выбор формата прощания. ${siteConfig.name}, ${siteConfig.city}.`,
  openGraph: {
    title: `Помощь и статьи · ${siteConfig.name}`,
    description: `Материалы для семей в ${siteConfig.city}.`,
  },
};

export default function HelpPage() {
  const list = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.description,
  }));

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <h1 className={styles.title}>Помощь и статьи</h1>
        <p className={styles.lead}>
          Спокойные памятки без лишней теории. При необходимости
          проконсультируем по телефону — материалы не заменяют индивидуальную
          консультацию.
        </p>
      </header>
      <ul className={styles.grid}>
        {list.map((a) => (
          <li key={a.slug}>
            <article className={styles.card}>
              <h2 className={styles.cardTitle}>
                <Link href={`/pomoshch/${a.slug}`}>{a.title}</Link>
              </h2>
              <p className={styles.excerpt}>{a.excerpt}</p>
              <Link className={styles.more} href={`/pomoshch/${a.slug}`}>
                Читать
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
