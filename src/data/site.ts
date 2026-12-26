/** Dirección oficial: kimtech.cl redirige a www */
export const SITE_URL = "https://www.kimtech.cl";

export const EMAIL = "benjaminrivera.dev@gmail.com";

const WHATSAPP_NUMBER = "56954402945";
export const PHONE = `+${WHATSAPP_NUMBER}`;

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
