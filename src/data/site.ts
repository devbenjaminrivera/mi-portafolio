export const EMAIL = "benjaminrivera.dev@gmail.com";
export const GITHUB_URL = "https://github.com/devbenjaminrivera";

const WHATSAPP_NUMBER = "56954402945";

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
