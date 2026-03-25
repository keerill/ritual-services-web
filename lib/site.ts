/** Реквизиты и телефоны — из макета figma-site; email при необходимости замените. */
export const siteConfig = {
  name: "Вечная память родным и близким",
  legalName: "Ритуальная служба «Вечная память родным и близким»",
  description:
    "Ритуальная служба «Вечная память родным и близким» в Волгограде и области: организация похорон под ключ, кремация, транспорт, памятники, документы. Круглосуточно, честные цены, лицензия.",
  phoneTel: "+79272541928",
  phoneDisplay: "+7 (927) 254-19-28",
  phones: [
    { tel: "+79272541928", display: "+7 (927) 254-19-28" },
    { tel: "+79272541918", display: "+7 (927) 254-19-18" },
    { tel: "+79044357776", display: "+7 (904) 435-77-76" },
  ] as const,
  email: "info@vechnaya-pamyat-vlg.example",
  city: "Волгоград",
  streetAddress: "просп. Металлургов, 50А",
  postalCode: "400000",
  addressLocal: "г. Волгоград, просп. Металлургов, 50А",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  foundingDate: "2005",
  priceRange: "$$",
  geo: {
    latitude: 48.708,
    longitude: 44.513,
  },
} as const;
