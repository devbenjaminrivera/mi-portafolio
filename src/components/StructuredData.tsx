import { SERVICES } from "@/data/services";
import { EMAIL, PHONE, SITE_URL } from "@/data/site";

const BUSINESS_ID = `${SITE_URL}/#negocio`;

const offers = SERVICES.map(({ title, description, options }) => {
  const prices = options.flatMap(({ priceFrom }) => priceFrom ?? []);
  return {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: title, description },
    ...(prices.length > 0 && {
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: Math.min(...prices),
        priceCurrency: "CLP",
        valueAddedTaxIncluded: false,
      },
    }),
  };
});

const DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#sitio`,
      url: `${SITE_URL}/`,
      name: "KimTech",
      alternateName: "kimtech.cl",
      inLanguage: "es-CL",
      publisher: { "@id": BUSINESS_ID },
    },
    {
      "@type": "ProfessionalService",
      "@id": BUSINESS_ID,
      name: "KimTech",
      description: "Desarrollo de landing pages, sitios corporativos, tiendas online y software a medida para empresas.",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo-burdeo.png`,
      image: `${SITE_URL}/logo-burdeo.png`,
      email: EMAIL,
      telephone: PHONE,
      address: { "@type": "PostalAddress", addressLocality: "Concepción", addressCountry: "CL" },
      areaServed: [
        { "@type": "City", name: "Concepción" },
        { "@type": "City", name: "Chillán" },
        { "@type": "Country", name: "Chile" },
      ],
      founder: { "@type": "Person", name: "Benjamín Rivera", jobTitle: "Desarrollador full-stack" },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Servicios", itemListElement: offers },
    },
  ],
};

/** Datos del negocio para los buscadores (schema.org). No se ven en la página. */
export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA).replace(/</g, "\\u003c") }}
    />
  );
}
