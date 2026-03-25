import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.scss";

const HERO_INTRO =
  "Ритуальная служба «Вечная память родным и близким» создана, чтобы окружить заботой и вниманием тех, кто столкнулся с утратой. Мы понимаем, как важно провожать человека достойно, и берем на себя все хлопоты по организации похорон. Наша работа строится на уважении, сдержанности и стремлении сохранить светлую память о ваших близких.";

const EMERGENCY_STEPS = [
  "Вызовите полицию и скорую помощь для констатации смерти",
  `Позвоните нам ${siteConfig.phoneDisplay}`,
  "Мы приедем и поможем с дальнейшими действиями",
];

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            Ритуальная служба · {siteConfig.city}
          </p>
          <h1 id="hero-title" className={styles.title}>
            Вечная память родным и близким
          </h1>
          <p className={styles.lead}>{HERO_INTRO}</p>
          <div className={styles.ctas}>
            <Button href={`tel:${siteConfig.phoneTel}`} variant="primary">
              Позвонить сейчас
            </Button>
            <Button href="/kontakty" variant="secondary">
              Оставить заявку
            </Button>
          </div>
          <p className={styles.stepsTitle}>Если случилось несчастье:</p>
          <ul className={styles.meta}>
            {EMERGENCY_STEPS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className={styles.note}>
            Подробная памятка — в разделе «Помощь», материал «Что делать, если
            умер человек».
          </p>
        </div>
        <div className={styles.visual} aria-hidden>
          <div className={styles.card}>
            <p className={styles.cardLabel}>Сейчас на линии</p>
            <p className={styles.cardPhone}>{siteConfig.phoneDisplay}</p>
            <p className={styles.cardHint}>Круглосуточно, без выходных</p>
          </div>
        </div>
      </div>
    </section>
  );
}
