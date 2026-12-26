/** Dominios que se sugieren cuando alguien escribe uno muy parecido */
const COMMON = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com", "icloud.com", "live.com", "hotmail.es", "outlook.es", "yahoo.es"];

/** Dominios reales que se parecen a los anteriores: no son errores */
const VALID = new Set([...COMMON, "mail.com", "email.com", "ymail.com", "hotmail.cl", "outlook.cl", "yahoo.cl", "live.cl", "me.com"]);

/** Cantidad de letras cambiadas, agregadas, omitidas o invertidas entre dos textos */
function distance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

/** "ana@gmial.com" → "ana@gmail.com". Devuelve null si no parece un error. */
export function suggestEmail(email: string): string | null {
  const at = email.trim().lastIndexOf("@");
  if (at < 1) return null;
  const user = email.trim().slice(0, at);
  const domain = email.trim().slice(at + 1).toLowerCase();
  if (!domain || VALID.has(domain)) return null;

  const [best] = COMMON.map((option) => ({ option, changes: distance(domain, option) })).sort((a, b) => a.changes - b.changes);
  return best.changes <= (best.option.length > 8 ? 2 : 1) ? `${user}@${best.option}` : null;
}
