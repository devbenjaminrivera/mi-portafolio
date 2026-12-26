import Link from "next/link";
import { whatsappUrl } from "@/data/site";

export default function AboutSection() {
  return (
    <section id="sobre-mi" className="home-section about-section">
      <div className="container about-grid" data-reveal-list>
        <h2 className="headline-1">La persona detrás de KimTech</h2>
        <div>
          <p className="body-lg">
            Soy Benjamín Rivera, desarrollador full-stack. Si trabajas con KimTech,
            trabajas conmigo de principio a fin.
          </p>
          <p className="body text-muted mt-3">
            Reviso tu idea, diseño el sitio y escribo el código. Hablas siempre con
            quien hace el trabajo, sin intermediarios, y te explico cada decisión
            sin tecnicismos.
          </p>
          <p className="body mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/proyectos" className="text-link">Ver proyectos</Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-link">
              Escríbeme por WhatsApp
            </a>
          </p>
          <p className="body-sm text-muted mt-4">
            Trabajo con React, Next.js, TypeScript, Laravel y PostgreSQL.
          </p>
        </div>
      </div>
    </section>
  );
}
