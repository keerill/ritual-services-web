import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld/JsonLd";
import { articles } from "@/lib/articles";
import { siteConfig } from "@/lib/site";
import styles from "./page.module.scss";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.datePublished,
    },
  };
}

function getArticleJsonLd(slug: string) {
  const article = articles.find((a) => a.slug === slug);
  if (!article) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/pomoshch/${article.slug}`,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const jsonLd = getArticleJsonLd(slug);

  return (
    <>
      {jsonLd && <JsonLd data={jsonLd} />}
      <article className={styles.article}>
        <nav aria-label="Хлебные крошки" className={styles.breadcrumb}>
          <Link href="/pomoshch">Помощь и статьи</Link>
          <span aria-hidden> / </span>
          <span className={styles.breadcrumbCurrent}>{article.title}</span>
        </nav>
        <header className={styles.header}>
          <p className={styles.date}>
            <time dateTime={article.datePublished}>
              {new Date(article.datePublished).toLocaleDateString("ru-RU", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </p>
          <h1 className={styles.title}>{article.title}</h1>
          <p className={styles.lead}>{article.description}</p>
        </header>
        <div className={styles.body}>
          {article.content.map((p, index) => (
            <p key={index} className={styles.p}>
              {p}
            </p>
          ))}
        </div>
        <p className={styles.back}>
          <Link href="/pomoshch">← Все материалы</Link>
        </p>
      </article>
    </>
  );
}
