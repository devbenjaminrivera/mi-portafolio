import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/data/services";

export default function ServicesSection() {
  return (
    <section id="servicios" className="home-section services-section">
      <div className="container">
        <h2 className="headline-1 text-center" data-reveal>Servicios y precios</h2>
        <p className="body text-muted mt-2 text-center" data-reveal>
          Las landing pages y los sitios corporativos incluyen hosting y dominio por 1 año.
        </p>
        <ul className="plan-list" data-reveal-list>
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </ul>
      </div>
    </section>
  );
}
