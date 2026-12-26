import type { Metadata } from "next";
import Image from "next/image";
import HeroNotebook from "@/components/HeroNotebook";
import { EMAIL, whatsappUrl } from "@/data/site";
import styles from "./mantenimiento.module.css";

export const metadata: Metadata = {
  title: "Sitio en mantenimiento",
  description: "Estamos actualizando el sitio de KimTech. Volvemos pronto.",
  robots: { index: false, follow: false },
};

const ITEMS = ["Sitio en mantenimiento", "Sitio en mantenimiento", "Sitio en mantenimiento", "Sitio en mantenimiento"];
// Cada mitad de la franja debe ser más ancha que la pantalla
const HALF = Array.from({ length: 5 }, () => ITEMS).flat();

export default function MaintenancePage() {
  return (
    <main className={styles.screen}>
      <header className={styles.header}>
        <div className="container">
          <Image src="/logo-burdeo.png" alt="KimTech" width={728} height={151} loading="eager" className={styles.logo} />
        </div>
      </header>

      <section className={`hero ${styles.hero}`}>
        <div className={`container hero-grid ${styles.grid}`}>
          <div className="hero-copy">
            <p className="hero-status">Sitio en mantenimiento</p>
            <h1>Estamos mejorando nuestra página</h1>
            <p className="hero-text">
              Volvemos pronto. Mientras tanto, puedes escribirnos y conversamos sobre tu proyecto.
            </p>
            <div className="hero-actions">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-lg">
                Escribir por WhatsApp
              </a>
              <a href={`mailto:${EMAIL}`} className="btn btn-outline btn-lg">
                Enviar un correo
              </a>
            </div>
          </div>
          <div className={styles.notebook}>
            <HeroNotebook />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track" style={{ animationDuration: "120s" }}>
          {[...HALF, ...HALF].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>
    </main>
  );
}
