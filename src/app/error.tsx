"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="container py-32 text-center">
      <h1 className="display-1 text-accent mb-6 font-display" style={{ lineHeight: 1 }}>
        500
      </h1>
      <h2 className="headline-1 mb-6" style={{ color: "var(--color-fg-muted)", fontWeight: "var(--weight-semibold)" }}>
        Error del servidor
      </h2>
      <p className="body-lg text-muted mb-10" style={{ maxWidth: "40ch", marginInline: "auto", lineHeight: "1.6" }}>
        Algo salió mal. Intenta de nuevo y, si se repite, escríbeme.
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <Button onClick={reset} variant="solid" size="lg">Reintentar</Button>
        <Link href="/"><Button variant="ghost" size="lg">Volver al inicio</Button></Link>
      </div>
      {process.env.NODE_ENV === "development" && (
        <details className="mt-12 text-left max-w-[50ch] mx-auto">
          <summary className="t-section-label cursor-pointer mb-3 text-muted">Detalles técnicos (desarrollo)</summary>
          <pre className="p-4 rounded-lg overflow-auto t-mono text-muted" style={{ background: "var(--color-bg-elevated)" }}>
            {error.message}
            {error.digest && <>Digest: {error.digest}</>}
          </pre>
        </details>
      )}
    </main>
  );
}