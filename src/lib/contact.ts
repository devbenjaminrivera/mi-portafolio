/** Largo máximo de cada campo: lo usan el formulario y la validación del servidor. */
export const LIMITS = { name: 80, email: 120, phone: 25, service: 80, message: 2000 } as const;

export type ContactField = keyof typeof LIMITS;

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
};
