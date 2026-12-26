import { NextResponse, type NextRequest } from "next/server";
import { MAINTENANCE } from "@/lib/maintenance";

/** En mantenimiento, todas las rutas muestran la página de aviso. */
export function proxy(request: NextRequest) {
  if (!MAINTENANCE) return NextResponse.next();

  // 503: los buscadores entienden que es temporal
  return NextResponse.rewrite(new URL("/mantenimiento", request.url), {
    status: 503,
    headers: { "Retry-After": "86400" },
  });
}

export const config = {
  // Se excluyen los archivos que usa la propia página de aviso
  matcher: ["/((?!_next/|favicon|icon.png|logo-burdeo.png|images/hero-notebook.png).*)"],
};
