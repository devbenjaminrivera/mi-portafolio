"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { LIMITS, type ContactField, type ContactState } from "@/lib/contact";
import { domainAcceptsEmail } from "@/lib/email-domain";

const EMAIL_PATTERN = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;

// Freno simple contra envíos repetidos. Vive en la memoria de cada instancia del
// servidor, así que reduce el abuso pero no lo impide del todo.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

function readFields(formData: FormData) {
  const read = (field: ContactField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  return {
    name: read("name").replace(/\s+/g, " "),
    email: read("email"),
    phone: read("phone").replace(/\s+/g, " "),
    service: read("service").replace(/\s+/g, " "),
    message: read("message"),
  };
}

function validate(fields: ReturnType<typeof readFields>) {
  const errors: NonNullable<ContactState["errors"]> = {};
  if (!fields.name) errors.name = "Escribe tu nombre.";
  if (!EMAIL_PATTERN.test(fields.email)) errors.email = "Revisa tu correo, parece incompleto.";
  if (fields.phone && !/^[+\d][\d\s()-]{6,}$/.test(fields.phone)) errors.phone = "Revisa el número de teléfono.";
  if (fields.message.length < 10) errors.message = "Cuéntame un poco más, al menos una frase.";
  for (const field of Object.keys(LIMITS) as ContactField[]) {
    if (fields[field].length > LIMITS[field]) errors[field] = `Usa como máximo ${LIMITS[field]} caracteres.`;
  }
  return errors;
}

export async function sendContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  // Campo oculto: las personas no lo ven, los bots suelen llenarlo
  if (formData.get("kt_extra")) return { status: "sent" };

  const fields = readFields(formData);
  const errors = validate(fields);
  if (!errors.email && !(await domainAcceptsEmail(fields.email))) {
    errors.email = "Ese dominio no recibe correos. Revisa lo que va después de la @.";
  }
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Revisa los campos marcados.", errors };
  }

  const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465", CONTACT_TO } = process.env;
  const failed: ContactState = {
    status: "error",
    message: "No se pudo enviar el mensaje. Tus datos siguen aquí: inténtalo de nuevo o envíalo por WhatsApp.",
  };
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("Formulario de contacto: faltan SMTP_USER o SMTP_PASS (ver .env.example)");
    return failed;
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "desconocida";
  if (isRateLimited(ip)) {
    return { status: "error", message: "Ya recibí varios mensajes tuyos. Espera unos minutos o escríbeme por WhatsApp." };
  }

  const port = Number(SMTP_PORT);
  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      })
      .sendMail({
        from: { name: "Formulario KimTech", address: SMTP_USER },
        to: CONTACT_TO || SMTP_USER,
        // Al responder el correo, la respuesta le llega al cliente
        replyTo: { name: fields.name, address: fields.email },
        subject: `Nuevo contacto: ${fields.name} (${fields.service || "sin servicio"})`,
        text: [
          `Nombre: ${fields.name}`,
          `Correo: ${fields.email}`,
          `Teléfono: ${fields.phone || "No indicado"}`,
          `Le interesa: ${fields.service || "No indicado"}`,
          "",
          fields.message,
        ].join("\n"),
      });
    return { status: "sent" };
  } catch (error) {
    console.error("Formulario de contacto: falló el envío", error);
    return failed;
  }
}
