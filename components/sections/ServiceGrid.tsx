import Link from "next/link";
import { services } from "@/lib/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import styles from "./ServiceGrid.module.scss";

type Props = {
  compact?: boolean;
  heading?: string;
  intro?: string;
};

export function ServiceGrid({
  compact = false,
  heading = "Услуги",
  intro = "Полный комплекс или отдельные позиции — подскажем оптимальный состав под вашу ситуацию.",
}: Props) {
  const list = compact ? services.slice(0, 4) : services;

  return (
    <section className={styles.section} aria-labelledby="services-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 id="services-heading" className={styles.title}>
            {heading}
          </h2>
          <p className={styles.intro}>{intro}</p>
        </div>
        <ul className={styles.grid}>
          {list.map((s) => (
            <li key={s.id} className={styles.card}>
              <div className={styles.iconWrap}>
                <ServiceIcon name={s.icon} className={styles.icon} />
              </div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardText}>{s.description}</p>
            </li>
          ))}
        </ul>
        {compact && (
          <div className={styles.footer}>
            <Link className={styles.link} href="/uslugi">
              Все услуги
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
