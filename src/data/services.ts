export interface Plan {
  /** Nombre completo: se usa en el formulario y en el mensaje de WhatsApp */
  name: string;
  title: string;
  tier: string;
  detail: string;
  description: string;
  icon: "megaphone" | "window" | "pencil" | "documents" | "globe";
  /** Valor "desde" en CLP, sin IVA */
  priceFrom: number;
}

export const SERVICE_GROUPS: { title: string; description: string; plans: Plan[] }[] = [
  {
    title: "Landing pages",
    description: "Una sola página, enfocada en que te contacten.",
    plans: [
      {
        name: "Landing promocional",
        title: "Landing",
        tier: "Promocional",
        detail: "Con plantilla",
        description: "Para difundir una campaña, una oferta o un evento.",
        icon: "megaphone",
        priceFrom: 119990,
      },
      {
        name: "Landing básica profesional",
        title: "Landing",
        tier: "Básica profesional",
        detail: "1 página",
        description: "Para presentar tu negocio y recibir consultas.",
        icon: "window",
        priceFrom: 199990,
      },
      {
        name: "Landing personalizada",
        title: "Landing",
        tier: "Personalizada",
        detail: "1 página, diseño propio",
        description: "Pensada desde cero para tu marca.",
        icon: "pencil",
        priceFrom: 239990,
      },
    ],
  },
  {
    title: "Sitios corporativos",
    description: "Varias páginas para mostrar tu empresa completa.",
    plans: [
      {
        name: "Corporativo básico",
        title: "Sitio corporativo",
        tier: "Básico",
        detail: "4 a 6 páginas",
        description: "Tu empresa, tus servicios y cómo contactarte.",
        icon: "documents",
        priceFrom: 449990,
      },
      {
        name: "Corporativo profesional",
        title: "Sitio corporativo",
        tier: "Profesional",
        detail: "6 a 8 páginas",
        description: "Para empresas con más contenido que presentar.",
        icon: "globe",
        priceFrom: 649990,
      },
    ],
  },
];
