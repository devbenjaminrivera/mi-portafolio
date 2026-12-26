"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendContact } from "@/app/actions";
import { SERVICES } from "@/data/services";
import { whatsappUrl } from "@/data/site";
import { LIMITS, type ContactField, type ContactState } from "@/lib/contact";
import { suggestEmail } from "@/lib/email-typo";

const INITIAL_STATE: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, INITIAL_STATE);
  // Resultado ya visto: al pedir "Enviar otro mensaje" vuelve el formulario
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const sent = state.status === "sent" && state !== dismissed;

  // Lleva el foco al resultado, para quienes usan teclado o lector de pantalla
  useEffect(() => {
    if (state.status === "sent") sentRef.current?.focus();
    if (state.errors) formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Se envía a mano porque React vacía el formulario al terminar un "action",
    // y si hubo un error la persona perdería lo que escribió
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  }

  function applySuggestion() {
    const input = formRef.current!.elements.namedItem("email") as HTMLInputElement;
    input.value = suggestion!;
    setSuggestion(null);
    input.focus();
  }

  function openWhatsApp() {
    const data = new FormData(formRef.current!);
    const name = String(data.get("name")).trim();
    const text = [
      name ? `Hola, soy ${name}.` : "Hola, vi tu sitio.",
      `Me interesa: ${data.get("service")}`,
      String(data.get("message")).trim(),
    ];
    window.open(whatsappUrl(text.filter(Boolean).join("\n")), "_blank", "noopener,noreferrer");
  }

  if (sent) {
    return (
      <div ref={sentRef} className="contact-form contact-sent" role="status" tabIndex={-1}>
        <span className="contact-sent-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </span>
        <h3 className="title-1">Mensaje enviado</h3>
        <p className="body text-muted">Gracias por escribirme. Te respondo a tu correo en 24 a 48 horas.</p>
        <button type="button" className="text-link" onClick={() => setDismissed(state)}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const error = (field: ContactField) => (pending ? undefined : state.errors?.[field]);
  const fieldProps = (field: ContactField) => ({
    name: field,
    maxLength: LIMITS[field],
    "aria-invalid": error(field) ? true : undefined,
    "aria-describedby": error(field) ? `contact-${field}-error` : undefined,
  });
  const fieldError = (field: ContactField) =>
    error(field) && <span id={`contact-${field}-error`} className="field-error">{error(field)}</span>;

  return (
    <form ref={formRef} action={formAction} onSubmit={handleSubmit} className="contact-form">
      <label>
        Nombre
        <input {...fieldProps("name")} type="text" autoComplete="name" required />
        {fieldError("name")}
      </label>

      <div className="field-row">
        <div>
          <label>
            Correo
            <input
              {...fieldProps("email")}
              type="email"
              autoComplete="email"
              required
              onBlur={(event) => setSuggestion(suggestEmail(event.target.value))}
              onChange={() => setSuggestion(null)}
            />
            {fieldError("email")}
          </label>
          <div aria-live="polite">
            {suggestion && (
              <button type="button" className="field-suggestion" onClick={applySuggestion}>
                ¿Quisiste decir <b>{suggestion}</b>?
              </button>
            )}
          </div>
        </div>
        <label>
          <span>Teléfono <small>(opcional)</small></span>
          <input {...fieldProps("phone")} type="tel" autoComplete="tel" />
          {fieldError("phone")}
        </label>
      </div>

      <label>
        ¿Qué necesitas?
        <select name="service" defaultValue="Aún no lo sé">
          <option>Aún no lo sé</option>
          {SERVICES.map((service) => (
            <optgroup key={service.title} label={service.title}>
              {service.options.map((option) => (
                <option key={option.name}>{option.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <label>
        Cuéntame sobre tu proyecto
        <textarea
          {...fieldProps("message")}
          rows={4}
          minLength={10}
          required
          placeholder="A qué te dedicas, qué te gustaría lograr y para cuándo"
        />
        {fieldError("message")}
      </label>

      {/* Trampa para bots: oculta para las personas */}
      <div className="contact-trap" aria-hidden="true">
        <label>
          No llenar
          <input name="kt_extra" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="form-error" role="alert">{!pending && state.status === "error" && state.message}</p>

      <div className="contact-actions">
        <button type="submit" className="btn btn-solid btn-lg" disabled={pending}>
          {pending ? "Enviando…" : "Enviar mensaje"}
        </button>
        <button type="button" className="btn btn-outline btn-lg" onClick={openWhatsApp}>
          Enviar por WhatsApp
        </button>
      </div>
      <p className="body-sm text-muted">Solo uso tus datos para responderte.</p>
    </form>
  );
}
