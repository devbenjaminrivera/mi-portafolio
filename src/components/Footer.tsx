import { EMAIL, GITHUB_URL, whatsappUrl } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  const badgeStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.25rem",
    padding: "0.15rem 0.4rem",
    background: "rgba(184,181,174,0.08)",
    borderRadius: "0.25rem",
    border: "1px solid rgba(184,181,174,0.15)",
    fontSize: "var(--step--2)",
    color: "var(--color-fg-muted)",
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer-inner">
        {/* Left — name + tagline */}
        <div>
          <span className="font-display" style={{
            fontWeight: "var(--weight-black)",
            fontSize: "var(--step-0)",
            letterSpacing: "-0.03em",
          }}>
            KimTech
          </span>
          <span className="t-section-label block mt-1">
            Desarrollo Web Full-Stack · Concepción - Chillán, Chile
          </span>
        </div>

        {/* Center — links */}
        <nav aria-label="Links de footer">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            <li>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="t-section-label footer-link">GitHub</a>
            </li>
            <li>
              <a href="https://linkedin.com/in/benjaminrivera" target="_blank" rel="noopener noreferrer" className="t-section-label footer-link">LinkedIn</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="t-section-label footer-link">Email</a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="t-section-label footer-link">WhatsApp</a>
            </li>
            <li>
              <a href="/cv-benjamin-rivera.pdf" download="CV_Benjamin_Rivera.pdf" className="t-section-label footer-link">CV</a>
            </li>
            <li>
              <a href="/terminos" className="t-section-label footer-link">Términos</a>
            </li>
            <li>
              <a href="/privacidad" className="t-section-label footer-link">Privacidad</a>
            </li>
          </ul>
        </nav>

        {/* Right — copyright + payment badges */}
        <div className="flex flex-wrap w-full items-center justify-between gap-2">
          <span className="t-section-label">© {year} Concepción, Chile.</span>
          <div className="flex gap-2" style={{ fontSize: "var(--step--2)" }}>
            <span style={badgeStyle}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
              Webpay
            </span>
            <span style={badgeStyle}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
              Transferencia
            </span>
            <span style={badgeStyle}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
              Stripe
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}