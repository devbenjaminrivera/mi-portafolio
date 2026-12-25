import { EMAIL, GITHUB_URL, whatsappUrl } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  const badgeStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.25rem",
    padding: "0.2rem 0.6rem",
    background: "var(--color-bg-elevated)",
    borderRadius: "0.375rem",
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
              Webpay
            </span>
            <span style={badgeStyle}>
              Transferencia
            </span>
            <span style={badgeStyle}>
              Stripe
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}