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
        <h1 className="headline-1">Proyectos</h1>
        <p className="body-lg text-muted mt-2">Plataformas y herramientas que he desarrollado.</p>
      </div>

      {/* ── PROJECT LIST ────────────────────────────────────────────── */}
      <div role="list" data-reveal-list aria-label="Lista de proyectos">
        {PROJECTS.map((project) => (
          <div key={project.title} role="listitem">
            <ProjectRow {...project} />
          </div>
        ))}
      </div>
    </main>
  );
}