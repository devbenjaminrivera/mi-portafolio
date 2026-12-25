import Link from "next/link";
import { PROJECTS } from "@/data/projects";

export default function ProjectsPreview() {
  return (
    <section className="home-section container">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <h2 className="headline-1">Proyectos</h2>
        <Link href="/proyectos" className="text-link">
          Ver todos los proyectos <span aria-hidden="true">→</span>
        </Link>
      </div>

      <ul className="project-preview-list">
        {PROJECTS.slice(0, 3).map((project) => (
          <li key={project.title}>
            <h3 className="title-2 font-display">{project.title}</h3>
            <p className="body-sm text-muted mt-2">{project.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
