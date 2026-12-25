import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Páginas que ahora son secciones del inicio
  async redirects() {
    return ["servicios", "sobre-mi", "contacto"].map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
