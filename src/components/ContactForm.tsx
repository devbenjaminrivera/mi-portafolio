"use client";

import type { FormEvent } from "react";
import { SERVICE_GROUPS } from "@/data/services";
import { whatsappUrl } from "@/data/site";

export default function ContactForm() {
  // Por ahora el mensaje se abre en WhatsApp. Al elegir un servicio de correo,
  // solo hay que reemplazar el envío dentro de esta función.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = [
      `Hola, soy ${data.get("name")}.`,
      `Me interesa: ${data.get("service")}`,
      "",
      data.get("message"),
    ].join("\n");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <label>
        Nombre
        <input name="name" type="text" autoComplete="name" required maxLength={80} />
      </label>

      <label>
        ¿Qué necesitas?
        <select name="service" defaultValue="Aún no lo sé">
          <option>Aún no lo sé</option>
          {SERVICE_GROUPS.map((group) => (
            <optgroup key={group.title} label={group.title}>
              {group.plans.map((plan) => (
                <option key={plan.name}>{plan.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <label>
        Cuéntame sobre tu proyecto
        <textarea name="message" rows={4} required maxLength={1000} />
      </label>

      <button type="submit" className="btn btn-solid btn-lg w-full">
        Enviar por WhatsApp
      </button>
      <p className="body-sm text-muted">Se abrirá WhatsApp con tu mensaje listo para enviar.</p>
    </form>
  );
}
