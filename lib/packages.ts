export type PackageTier = {
  id: string;
  name: string;
  tagline: string;
  priceFrom: string;
  highlighted?: boolean;
  features: string[];
};

/** Пакеты — из figma-site (src/content/pricing.ts PRICING_TIERS). */
export const packages: PackageTier[] = [
  {
    id: "social",
    name: "Социальный",
    tagline: "Необходимый минимум",
    priceFrom: "от 45 000 ₽",
    features: [
      "Транспортировка гроба",
      "Выезд агента",
      "Гроб",
      "Подушка",
      "Табличка",
      "крест",
    ],
  },
  {
    id: "basic",
    name: "Базовый",
    tagline: "Оптимальный набор",
    priceFrom: "от 60 000 ₽",
    highlighted: true,
    features: [
      "Транспортировка гроба",
      "Выезд агента",
      "Гроб с обивкой",
      "Покрывало",
      "Подушка",
      "Тапочки",
      "Одежда",
      "Табличка",
      "крест",
    ],
  },
  {
    id: "extended",
    name: "Расширенный",
    tagline: "Расширенная комплектация",
    priceFrom: "от 70 000 ₽",
    features: [
      "Транспортировка гроба",
      "Выезд агента",
      "Гроб шестигранный",
      "Покрывало и наволочка",
      "Церковный набор",
      "Траурная лента",
      "Лампадка",
      "Гирлянда",
      "Подушка",
      "Тапочки",
      "Одежда",
      "Табличка",
      "крест",
      "фото",
    ],
  },
];
