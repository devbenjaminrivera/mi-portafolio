// Modo mantenimiento. Para volver a publicar el sitio: cambiar a false y subir.
const ENABLED = false;

// Solo en producción: con `npm run dev` se sigue viendo el sitio real.
export const MAINTENANCE = ENABLED && process.env.NODE_ENV === "production";
