export default function AboutSection() {
  return (
    <section id="sobre-mi" className="home-section about-section">
      <div className="container about-grid" data-reveal-list>
        <h2 className="headline-1">La persona detrás de KimTech</h2>
        <div>
          <p className="body-lg">
            Soy Benjamín Rivera, desarrollador full-stack y estudiante de Ingeniería
            Civil Informática en la Universidad Adventista de Chile, en Chillán.
          </p>
          <p className="body text-muted mt-3">
            Llevo casi 4 años programando y disfruto construir herramientas que
            mejoran procesos reales. Si trabajas con KimTech, trabajas conmigo:
            reviso tu idea, diseño el sitio y escribo el código.
          </p>
          <p className="body-sm text-muted mt-4">
            Trabajo con React, Next.js, TypeScript, Tailwind CSS, Laravel, Supabase y PostgreSQL.{" "}
            <a href="/cv-benjamin-rivera.pdf" download="CV_Benjamin_Rivera.pdf" className="text-link">
              Descargar CV
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
