import Link from "next/link";
import { mainNav } from "@/lib/nav";
import { siteConfig } from "@/lib/site";
import styles from "./SiteFooter.module.scss";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.name}>{siteConfig.name}</p>
          <p className={styles.tagline}>
            Ритуальная служба в {siteConfig.city} и области: достойное прощание,
            прозрачные цены и сопровождение семьи на каждом этапе.
          </p>
        </div>
        <div>
          <p className={styles.colTitle}>Разделы</p>
          <ul className={styles.links}>
            <li>
              <Link href="/">Главная</Link>
            </li>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={styles.colTitle}>Контакты</p>
          <p className={styles.address}>{siteConfig.addressLocal}</p>
          <div className={styles.phones}>
            {siteConfig.phones.map((p) => (
              <a key={p.tel} className={styles.phone} href={`tel:${p.tel}`}>
                {p.display}
              </a>
            ))}
            <span className={styles.phoneNote}>круглосуточно</span>
          </div>
          <a className={styles.email} href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </div>
      <div className={styles.bottom}>
        <p className={styles.legal}>
          © {year} {siteConfig.legalName}. Реквизиты и лицензии уточняйте у
          администрации перед заключением договора.
        </p>
      </div>
    </footer>
  );
}
