import { packages } from "@/lib/packages";
import { Button } from "@/components/ui/Button";
import styles from "./PackagesPreview.module.scss";

export function PackagesPreview() {
  return (
    <section className={styles.section} aria-labelledby="packages-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 id="packages-heading" className={styles.title}>
            Цены и пакеты
          </h2>
          <p className={styles.intro}>
            Мы понимаем, что в сложной ситуации важно видеть чёткую и честную
            картину расходов. Каждая смета составляется прозрачно: мы подробно
            рассказываем, из чего складывается сумма, и фиксируем её в договоре.
            Итоговая стоимость не меняется в процессе — без скрытых платежей.
          </p>
        </div>
        <ul className={styles.grid}>
          {packages.map((p) => (
            <li
              key={p.id}
              className={styles.card}
              data-highlight={p.highlighted ? "true" : "false"}
            >
              {p.highlighted && (
                <span className={styles.badge}>Частый выбор</span>
              )}
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.tagline}>{p.tagline}</p>
              <p className={styles.price}>{p.priceFrom}</p>
              <ul className={styles.features}>
                {p.features.slice(0, 4).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className={styles.footer}>
          <Button href="/pakety" variant="secondary">
            Сравнить пакеты полностью
          </Button>
        </div>
        <p className={styles.legal}>
          Цены ориентировочные, не являются публичной офертой. Актуальную смету
          подготовим после уточнения деталей.
        </p>
      </div>
    </section>
  );
}
