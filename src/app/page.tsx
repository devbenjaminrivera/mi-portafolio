import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";
import HeroNotebook from "@/components/HeroNotebook";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import StructuredData from "@/components/StructuredData";

// El título y la descripción vienen de layout.tsx
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "KimTech", locale: "es_CL" },
  twitter: { card: "summary_large_image" },
};

const MARQUEE_ITEMS = [
  "Landing pages",
  "Sitios corporativos",
  "Tiendas online",
  "Software a medida",
  "Precio fijo por escrito",
  "Hosting y dominio por 1 año",
  "30 días de soporte",
  "Boleta o factura electrónica",
  "E-commerce",
  "Software a medida",
];

// La franja se desplaza media pista y vuelve a empezar, así que cada mitad debe
// ser más ancha que la pantalla. Una vuelta de la lista mide ~1360px: con 3
// alcanza hasta monitores 4K.
const MARQUEE_HALF = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

export default function HomePage() {
  return (
    <>
      <StructuredData />

      {/* Portada + franja llenan la primera pantalla */}
      <div className="home-fold">
        {/* ── PORTADA ───────────────────────────────────────────────────── */}
        <section id="inicio" className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-status">Disponible para nuevos proyectos</p>
              <h1>Desarrollo web a medida para tu empresa</h1>
              <p className="hero-text">
                Landing pages y sitios corporativos desde $119.990&nbsp;+&nbsp;IVA, con hosting y dominio incluidos por 1 año.
              </p>
              <div className="hero-actions">
                <ButtonLink href="#contacto" variant="solid" size="lg">
                  Conversemos sobre tu proyecto
                </ButtonLink>
                <ButtonLink href="#servicios" variant="outline" size="lg">
                  Ver servicios y precios
                </ButtonLink>
              </div>
            </div>
            <HeroNotebook />
          </div>
        </section>

        {/* ── FRANJA ────────────────────────────────────────────────────── */}
        <div className="marquee">
          <div className="marquee-track">
            {[...MARQUEE_HALF, ...MARQUEE_HALF].map((item, i) => (
              <span key={i} aria-hidden={i >= MARQUEE_ITEMS.length || undefined}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      <ProcessSection />
      <ServicesSection />
      <AboutSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
