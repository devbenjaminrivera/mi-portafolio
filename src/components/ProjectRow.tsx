import Image from "next/image";

interface ProjectRowProps {
  title: string;
  description: string;
  tech: string[];
  highlights?: string[];
  kpi?: string;
  status?: string;
  statusType?: "active" | "complete" | "wip";
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  imageBg?: string;
  imageStyle?: "logo" | "cover";
}

const STATUS_LABELS: Record<string, string> = {
  active:   "Activo",
  complete: "Completado",
  wip:      "En Desarrollo",
};

const STATUS_SYMBOLS: Record<string, string> = {
  active:   "●",
  complete: "○",
  wip:      "◐",
};

const STATUS_COLORS: Record<string, string> = {
  active:   "var(--color-success)",
  complete: "var(--color-fg-muted)",
  wip:      "var(--color-warning)",
};

export default function ProjectRow({
  title,
  description,
  tech,
  highlights = [],
  kpi,
  statusType = "complete",
  githubUrl,
  liveUrl,
  imageUrl,
  imageBg = "var(--color-bg-hover)",
  imageStyle = "cover",
}: ProjectRowProps) {
  const statusColor = STATUS_COLORS[statusType];

  return (
    <article className="project-row" aria-label={`Proyecto: ${title}`}>

      {/* Hover image reveal — hidden on mobile via CSS */}
      <div
        className="project-image-reveal"
        aria-hidden="true"
        style={imageStyle === "logo" ? { background: "transparent" } : undefined}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`Vista previa del proyecto ${title}`}
            fill
            style={{
              objectFit: imageStyle === "logo" ? "contain" : "cover",
              padding: imageStyle === "logo" ? "0.5rem" : "0",
            }}
            sizes="(max-width: 768px) 100vw, 33vw"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: imageBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "var(--step-3)",
                fontWeight: "var(--weight-black)",
                color: "rgba(255,255,255,0.07)",
                letterSpacing: "-0.04em",
              }}
            >
              {title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* Left — info */}
      <div style={{ minWidth: 0 }}>
        <p className="t-section-label mb-3 transition-fast" style={{ color: statusColor }}>
          {STATUS_SYMBOLS[statusType]} {STATUS_LABELS[statusType]}
        </p>

        <h3 className="title-1 mb-2 transition-fast" style={{ fontFamily: "var(--font-display), var(--font-inter), sans-serif" }}>
          {title}
        </h3>

        <p className="body text-muted mb-4 transition-fast" style={{ maxWidth: "68ch" }}>
          {description}
        </p>

        {/* Feature badges / highlights */}
        {highlights.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {highlights.map((badge, i) => (
              <span
                key={i}
                className="caption px-3 py-1 rounded-full transition-fast"
                style={{
                  color: "var(--color-accent)",
                  background: "var(--color-accent-subtle)",
                  border: "var(--rule-accent)",
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* KPI */}
        {kpi && (
          <p className="t-mono text-accent mb-3" style={{ fontWeight: "var(--weight-semibold)" }}>
            → {kpi}
          </p>
        )}

        <p className="t-section-label transition-fast">
          {tech.join(" · ")}
        </p>
      </div>

      {/* Right — action buttons */}
      <div className="project-actions">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn-solid"
            aria-label={`Ver ${title} en vivo`}
          >
            <span aria-hidden="true">↗</span>
            Página en vivo
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn-ghost"
            aria-label={`Ver código de ${title} en GitHub`}
          >
            <span aria-hidden="true">⌥</span>
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}