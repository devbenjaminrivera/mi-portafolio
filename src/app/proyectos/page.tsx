import type { Metadata } from "next";
import ProjectRow from "@/components/ProjectRow";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Casos de estudio: plataformas de torneos, herramientas universitarias, automatización móvil. Desarrollo web full-stack con Next.js, Laravel y Supabase.",
};

export default function ProyectosPage() {
  return (
    <main className="container py-12">
      {/* ── PAGE HEADER ─────────────────────────────────────────────── */}
      <div className="pb-6 rule-b">
        <span className="t-section-label block mb-3">Trabajo seleccionado</span>
        <h1 className="headline-1 font-display">Proyectos</h1>
      </div>

      {/* ── PROJECT LIST ────────────────────────────────────────────── */}
      <div role="list" aria-label="Lista de proyectos">
        {PROJECTS.map((project) => (
          <div key={project.title} role="listitem">
            <ProjectRow {...project} />
          </div>
        ))}
      </div>
    </main>
  );
}