import type { Metadata } from "next";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Услуги",
  description: `Полный комплекс ритуальных услуг в Волгограде и области: организация похорон, кремация, транспорт, памятники, документы и сопровождение.`,
  openGraph: {
    title: `Услуги · ${siteConfig.name}`,
    description: `Ритуальные услуги под ключ в ${siteConfig.city}.`,
  },
};

export default function ServicesPage() {
  return (
    <ServiceGrid
      compact={false}
      heading="Наши услуги"
      intro="Каждый пункт можно подключить отдельно или в составе пакета. Расскажите о ситуации — предложим оптимальный набор без навязывания лишнего."
    />
  );
}
