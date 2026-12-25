import PlanCard from "@/components/PlanCard";
import { SERVICE_GROUPS } from "@/data/services";

export default function ServicesSection() {
  return (
    <section id="servicios" className="home-section container">
      <h2 className="headline-1 text-center" data-reveal>Servicios y precios</h2>
      <p className="body text-muted mt-2 text-center" data-reveal>
        Todos los planes incluyen hosting y dominio por 1 año.
      </p>

      {SERVICE_GROUPS.map((group) => (
        <div key={group.title} className="plan-group">
          <h3 className="title-1 font-display" data-reveal>{group.title}</h3>
          <p className="body-sm text-muted" data-reveal>{group.description}</p>
          <ul className="plan-list" data-reveal-list>
            {group.plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
