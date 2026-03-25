"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav } from "@/lib/nav";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import styles from "./SiteHeader.module.scss";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} href="/" onClick={() => setOpen(false)}>
          <span className={styles.logoMark} aria-hidden />
          <span className={styles.logoText}>{siteConfig.name}</span>
        </Link>

        <nav
          className={styles.nav}
          aria-label="Основное меню"
          data-open={open ? "true" : "false"}
        >
          <ul className={styles.navList}>
            {mainNav.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    className={styles.navLink}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    data-active={active ? "true" : "false"}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a className={styles.phone} href={`tel:${siteConfig.phoneTel}`}>
            <span className={styles.phoneLabel}>Круглосуточно</span>
            <span className={styles.phoneNumber}>
              {siteConfig.phoneDisplay}
            </span>
          </a>
          <Button
            href="/kontakty"
            variant="primary"
            className={styles.ctaDesktop}
          >
            Заявка
          </Button>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="site-nav"
            id="menu-button"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="visuallyHidden">
              {open ? "Закрыть меню" : "Открыть меню"}
            </span>
            <span className={styles.burgerBar} />
            <span className={styles.burgerBar} />
            <span className={styles.burgerBar} />
          </button>
        </div>
      </div>
      <div
        id="site-nav"
        className={styles.mobileSheet}
        data-open={open ? "true" : "false"}
        hidden={!open}
      >
        <ul className={styles.mobileList}>
          <li>
            <Link href="/" onClick={() => setOpen(false)}>
              Главная
            </Link>
          </li>
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Button
          href={`tel:${siteConfig.phoneTel}`}
          variant="primary"
          className={styles.mobileCall}
        >
          Позвонить {siteConfig.phoneDisplay}
        </Button>
      </div>
    </header>
  );
}
