import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="container py-32 text-center">
      <h1 className="display-1 text-accent mb-6 font-display" style={{ lineHeight: 1 }}>
        404
      </h1>
      <h2 className="headline-1 mb-6" style={{ color: "var(--color-fg-muted)", fontWeight: "var(--weight-semibold)" }}>
        Página no encontrada
      </h2>
      <p className="body-lg text-muted mb-10" style={{ maxWidth: "40ch", marginInline: "auto", lineHeight: "1.6" }}>
        Lo sentimos, la página que buscas no existe o ha sido movida.
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <ButtonLink href="/" variant="solid" size="lg">Volver al inicio</ButtonLink>
        <ButtonLink href="/#contacto" variant="ghost" size="lg">Contactar</ButtonLink>
      </div>
    </main>
  );
}