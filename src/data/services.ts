export interface ServiceOption {
  /** Nombre completo: se usa en el formulario y en el mensaje de WhatsApp */
  name: string;
  label: string;
  detail: string;
  /** Valor "desde" en CLP. Con boleta de honorarios no lleva IVA. Sin valor: se cotiza según el proyecto */
  priceFrom?: number;
}

export interface Service {
  title: string;
  description: string;
  icon: "window" | "globe" | "cart" | "code";
  /** Con más de una opción, la tarjeta permite elegir */
  options: ServiceOption[];
  /** Nota o lista de lo que trae el servicio */
  includes?: string[];
}

export const SERVICES: Service[] = [
  {
    title: "Landing page",
    description: "Una sola página, enfocada en que te contacten.",
    icon: "window",
    options: [
      { name: "Landing promocional", label: "Promocional", detail: "Con plantilla, para una campaña o evento", priceFrom: 119990 },
      { name: "Landing básica profesional", label: "Básica profesional", detail: "1 página para presentar tu negocio", priceFrom: 199990 },
      { name: "Landing personalizada", label: "Personalizada", detail: "1 página con diseño propio", priceFrom: 239990 },
    ],
  },
  {
    title: "Sitio corporativo",
    description: "Varias páginas para mostrar tu empresa completa.",
    icon: "globe",
    options: [
      { name: "Corporativo básico", label: "Básico", detail: "4 a 6 páginas", priceFrom: 449990 },
      { name: "Corporativo profesional", label: "Profesional", detail: "6 a 8 páginas", priceFrom: 649990 },
    ],
  },
  {
    title: "Tienda online",
    description: "Un e-commerce completo para vender por internet.",
    icon: "cart",
    options: [{ name: "Tienda online", label: "Tienda online", detail: "E-commerce completo" }],
    includes: ["Catálogo de productos y stock", "Carrito de compras", "Pasarela de pagos", "Panel para gestionar pedidos"],
  },
  {
    title: "Software a medida",
    description: "Herramientas hechas para cómo trabaja tu empresa.",
    icon: "code",
    options: [
      { name: "Sistema de gestión", label: "Sistema de gestión", detail: "Clientes, ventas, inventario o reservas" },
      { name: "Panel de datos y reportes", label: "Panel y reportes", detail: "Tus datos ordenados en un solo lugar" },
      { name: "Integraciones y automatización", label: "Integraciones", detail: "Conecta tus sistemas y automatiza tareas" },
    ],
  },
];
