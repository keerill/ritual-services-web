import { packages } from "@/lib/packages";
import styles from "./PackagesComparison.module.scss";

export function PackagesComparison() {
  return (
    <section className={styles.section} aria-labelledby="compare-heading">
      <div className={styles.inner}>
        <h2 id="compare-heading" className={styles.title}>
          Сравнение пакетов
        </h2>
        <p className={styles.intro}>
          Ниже — полный перечень позиций по каждому уровню. На консультации
          согласуем детали и возможные замены.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className="visuallyHidden">
              Сравнение ритуальных пакетов Эконом, Стандарт и VIP
            </caption>
            <thead>
              <tr>
                <th scope="col" className={styles.thFeature}>
                  Что входит
                </th>
                {packages.map((p) => (
                  <th
                    key={p.id}
                    scope="col"
                    className={styles.thTier}
                    data-highlight={p.highlighted ? "true" : "false"}
                  >
                    <span className={styles.thName}>{p.name}</span>
                    <span className={styles.thPrice}>{p.priceFrom}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {getAllFeatureRows().map((row) => (
                <tr key={row.label}>
                  <th scope="row" className={styles.rowLabel}>
                    {row.label}
                  </th>
                  {packages.map((p) => (
                    <td key={p.id} className={styles.cell}>
                      {row.values[p.id]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Строим строки: объединяем уникальные фичи из всех пакетов */
function getAllFeatureRows(): {
  label: string;
  values: Record<string, string>;
}[] {
  const labels = new Map<string, Record<string, string>>();

  for (const p of packages) {
    for (const line of p.features) {
      if (!labels.has(line)) {
        labels.set(line, {});
      }
      labels.get(line)![p.id] = "Включено";
    }
  }

  return Array.from(labels.entries()).map(([label, values]) => ({
    label,
    values: Object.fromEntries(
      packages.map((p) => [p.id, values[p.id] ?? "—"]),
    ) as Record<string, string>,
  }));
}
