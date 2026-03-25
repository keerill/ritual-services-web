"use client";

import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import styles from "./MobileStickyBar.module.scss";

export function MobileStickyBar() {
  return (
    <div className={styles.bar}>
      <Button
        href={`tel:${siteConfig.phoneTel}`}
        variant="primary"
        className={styles.call}
      >
        Позвонить
      </Button>
      <Button href="/kontakty" variant="secondary" className={styles.write}>
        Заявка
      </Button>
    </div>
  );
}
