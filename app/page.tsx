import { ContactCTA } from "@/components/sections/ContactCTA";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { PackagesPreview } from "@/components/sections/PackagesPreview";
import { Reviews } from "@/components/sections/Reviews";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { TrustBar } from "@/components/sections/TrustBar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServiceGrid
        compact
        heading="Наши услуги"
        intro="Мы оказываем полный комплекс ритуальных услуг, беря на себя организационные и юридические вопросы в трудный для семьи час. От первого звонка до поминок сопровождаем вас и помогаем провести церемонию достойно."
      />
      <Reviews />
      <PackagesPreview />
      <FAQ />
      <ContactCTA />
    </>
  );
}
