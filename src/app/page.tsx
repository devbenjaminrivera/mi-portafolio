import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import ProjectsPreview from "@/components/ProjectsPreview";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "KimTech — Desarrollo Web a Medida",
  description: "Landing pages y sitios corporativos para empresas, desde $119.990 + IVA, con hosting y dominio por 1 año. Concepción y Chillán, Chile.",
};

const MARQUEE_ITEMS = [
  "Landing pages",
  "Sitios corporativos",
  "Precio fijo por escrito",
  "Hosting y dominio por 1 año",
  "30 días de soporte",
  "Boleta o factura electrónica",
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        className="hero-section"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          minHeight: "min(35rem, calc(100svh - var(--nav-h)))",
          paddingBlock: "var(--space-10)",
          borderBottom: "var(--rule)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background image - full bleed */}
        <div
          className="hero-bg"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            backgroundImage: "url('/images/background.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "right center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Content container - aligned to left */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: "var(--container-max)",
            marginInline: "auto",
            paddingInline: "var(--container-padding)",
            textAlign: "left",
          }}
        >
          {/* Status badge - top left */}
          <div className="animate-in mb-5 inline-flex items-center gap-2 px-3 py-1 rounded-full" style={{
            background: "rgba(92, 10, 40, 0.15)",
            border: "1px solid rgba(92, 10, 40, 0.3)",
            fontSize: "var(--step--1)",
            fontWeight: "var(--weight-semibold)",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}>
            <span className="availability-dot" style={{ width: "0.4rem", height: "0.4rem", boxShadow: "0 0 8px var(--color-accent)" }} />
            <span>Disponible para nuevos proyectos</span>
          </div>

          {/* Main value proposition */}
          <div className="animate-in delay-1" style={{ maxWidth: "36rem" }}>
            <h1 className="display-2 mb-4" style={{ textWrap: "balance", lineHeight: "var(--leading-tight)" }}>
              DESARROLLO WEB A MEDIDA
              <br />
              <span className="text-accent" style={{ fontSize: "0.9em" }}>
                PARA TU EMPRESA
              </span>
            </h1>

            <p className="body-lg text-muted mb-6" style={{ maxWidth: "42ch", lineHeight: "1.4" }}>
              Landing pages y sitios corporativos desde $119.990&nbsp;+&nbsp;IVA, con hosting y dominio incluidos por 1 año.
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="#contacto" variant="solid" size="lg">
                Conversemos sobre tu proyecto
                <span aria-hidden="true">→</span>
              </ButtonLink>
              <ButtonLink href="#servicios" variant="ghost" size="lg">
                Ver servicios y precios
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE / CAPABILITIES ───────────────────────────────────── */}
      <div className="full-bleed animate-in delay-4" style={{
        padding: "var(--space-5) 0",
        borderTop: "var(--rule)",
        borderBottom: "var(--rule)",
        background: "rgba(26, 26, 26, 0.4)",
        overflow: "hidden",
      }}>
        <div
          className="marquee-track"
          style={{
            gap: "var(--space-12)",
            animationDuration: "32s",
            fontSize: "var(--step--1)",
            fontWeight: "var(--weight-bold)",
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            fontFamily: "var(--font-display), sans-serif",
            color: "var(--color-fg)",
          }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{ whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: "var(--space-5)", cursor: "default" }}>
              <span style={{ color: "var(--color-accent)", fontSize: "var(--step--1)" }}>◆</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      <ServicesSection />
      <ProcessSection />
      <ProjectsPreview />
      <AboutSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
