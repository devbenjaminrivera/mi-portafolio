export const EMAIL = "benjaminrivera.dev@gmail.com";

const WHATSAPP_NUMBER = "56954402945";

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
