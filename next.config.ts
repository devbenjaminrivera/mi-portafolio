import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Páginas que ahora son secciones del inicio
  async redirects() {
    const sections = ["servicios", "sobre-mi", "contacto"].map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: true,
    }));
    return [...sections, { source: "/proyectos", destination: "/", permanent: true }];
  },
};

export default nextConfig;
