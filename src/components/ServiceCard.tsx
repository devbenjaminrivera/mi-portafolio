"use client";

import { useId, useState, type ReactNode } from "react";
import type { Service } from "@/data/services";
import { whatsappUrl } from "@/data/site";

const ICONS: Record<Service["icon"], ReactNode> = {
  window: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 9h20M5.5 6.5h.01M8.5 6.5h.01M7 13h10M7 16h6" />
    </>
  ),
  globe: (
    <>
      <circle cx="11" cy="11" r="9" />
      <path d="M2 11h18M11 2a13 13 0 0 0 0 18 13 13 0 0 0 0-18M3.8 6.2h14.4M3.8 15.8h9" />
      <path className="plan-cursor" d="m12.5 12.5 9.5 3.6-4.1 1.8-1.8 4.1z" />
    </>
  ),
  cart: (
    <>
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2 3h3l2.7 12.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21.5 8H6.1" />
    </>
  ),
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.8 4l-3.6 16" />,
};

const formatPrice = (value: number) => `$${value.toLocaleString("es-CL")}`;

/** Tarjeta de un servicio: al elegir una opción cambian el precio y lo que se cotiza. */
export default function ServiceCard({ service }: { service: Service }) {
  const groupName = useId();
  const [selected, setSelected] = useState(service.options[0]);

  return (
    <li className="plan-card">
      <span className="plan-icon" data-reveal-pop>
        <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[service.icon]}</svg>
      </span>
      <h3 className="plan-title">{service.title}</h3>
      <p className="plan-description">{service.description}</p>

      {service.options.length > 1 && (
        <fieldset className="plan-options">
          <legend className="sr-only">Elige una opción de {service.title.toLowerCase()}</legend>
          {service.options.map((option) => (
            <label key={option.name} className="plan-option">
              <input
                type="radio"
                name={groupName}
                value={option.name}
                checked={option === selected}
                onChange={() => setSelected(option)}
              />
              <span>
                {option.label}
                <small>{option.detail}</small>
              </span>
              {option.priceFrom && <b>{formatPrice(option.priceFrom)}</b>}
            </label>
          ))}
        </fieldset>
      )}

      {service.includes && (
        <ul className="plan-includes">
          {service.includes.map((item) => (
            <li key={item}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              {item}
            </li>
          ))}
        </ul>
      )}

      <p className="plan-price" aria-live="polite" aria-atomic="true">
        {selected.priceFrom ? (
          <>
            <small>Desde</small> <strong>{formatPrice(selected.priceFrom)}</strong> <small>+ IVA</small>
          </>
        ) : (
          <span>Precio según tu proyecto</span>
        )}
      </p>
      <a
        href={whatsappUrl(`Hola, quiero cotizar: ${selected.name}`)}
        target="_blank"
        rel="noopener noreferrer"
        className="plan-button"
        aria-label={`Cotizar ${selected.name} por WhatsApp`}
      >
        Cotizar
      </a>
    </li>
  );
}
