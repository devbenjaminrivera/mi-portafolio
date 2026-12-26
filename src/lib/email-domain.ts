import { Resolver } from "node:dns/promises";
import { domainToASCII } from "node:url";

/** Códigos con los que el DNS confirma que no hay registros (no son fallas de red) */
const NOT_FOUND = ["ENOTFOUND", "ENODATA"];

const isNotFound = (error: unknown) => NOT_FOUND.includes((error as NodeJS.ErrnoException)?.code ?? "");

/**
 * Indica si el dominio de un correo puede recibir mensajes. Ante una falla de
 * red responde que sí: es peor perder un cliente que recibir un correo malo.
 */
export async function domainAcceptsEmail(email: string): Promise<boolean> {
  const domain = domainToASCII(email.slice(email.lastIndexOf("@") + 1));
  if (!domain) return false;

  const resolver = new Resolver({ timeout: 2000, tries: 1 });
  try {
    const records = await resolver.resolveMx(domain);
    // Un registro vacío significa que el dominio declara que no recibe correos
    return records.some((record) => record.exchange !== "" && record.exchange !== ".");
  } catch (error) {
    if (!isNotFound(error)) return true;
  }

  // Sin registros de correo, los mensajes se entregan a la dirección del dominio
  const lookups = await Promise.allSettled([resolver.resolve4(domain), resolver.resolve6(domain)]);
  return lookups.some((lookup) => lookup.status === "fulfilled" || !isNotFound(lookup.reason));
}
