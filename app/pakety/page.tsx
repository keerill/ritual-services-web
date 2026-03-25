import type { Metadata } from "next";
import { PackagesComparison } from "@/components/sections/PackagesComparison";
import { siteConfig } from "@/lib/site";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Пакеты и цены",
  description: `Прозрачные пакеты ритуальных услуг в ${siteConfig.city}: эконом, стандарт и VIP. Сравните состав и ориентировочные цены.`,
  openGraph: {
    title: `Пакеты и цены · ${siteConfig.name}`,
    description: `Сравнение пакетов ритуальных услуг в ${siteConfig.city}.`,
  },
};

export default function PackagesPage() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>Пакеты и цены</h1>
        <p className={styles.lead}>
          Ориентировочные цены помогают сравнить уровни. Итоговую смету
          согласуем после короткой консультации — с учётом пожеланий семьи и
          выбранного кладбища или крематория.
        </p>
      </header>
      <PackagesComparison />
    </div>
  );
}
