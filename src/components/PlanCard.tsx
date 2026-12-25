import type { ReactNode } from "react";
import type { Plan } from "@/data/services";
import { whatsappUrl } from "@/data/site";

const ICONS: Record<Plan["icon"], ReactNode> = {
  megaphone: <path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6" />,
  window: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 9h20M5.5 6.5h.01M8.5 6.5h.01M7 13h10M7 16h6" />
    </>
  ),
  pencil: <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />,
  documents: (
    <path d="M15 2H8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V6zM15 2v4h4M10 10h5M10 14h5M3 7v13a2 2 0 0 0 2 2h10" />
  ),
  globe: (
    <>
      <circle cx="11" cy="11" r="9" />
      <path d="M2 11h18M11 2a13 13 0 0 0 0 18 13 13 0 0 0 0-18M3.8 6.2h14.4M3.8 15.8h9" />
      <path className="plan-cursor" d="m12.5 12.5 9.5 3.6-4.1 1.8-1.8 4.1z" />
    </>
  ),
};

export default function PlanCard({ plan }: { plan: Plan }) {
  return (
    <li className="plan-card">
      <span className="plan-icon" data-reveal-pop>
        <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[plan.icon]}</svg>
      </span>
      <h4 className="plan-title">
        {plan.title} <span>{plan.tier}</span>
      </h4>
      <p className="plan-detail">{plan.detail}</p>
      <p className="plan-description">{plan.description}</p>
      <p className="plan-price">
        <small>Desde</small> <strong>${plan.priceFrom.toLocaleString("es-CL")}</strong> <small>+ IVA</small>
      </p>
      <a
        href={whatsappUrl(`Hola, quiero cotizar: ${plan.name}`)}
        target="_blank"
        rel="noopener noreferrer"
        className="plan-button"
        aria-label={`Cotizar ${plan.name} por WhatsApp`}
      >
        Cotizar
      </a>
    </li>
  );
}
