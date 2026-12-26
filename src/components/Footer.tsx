import Image from "next/image";
import Link from "next/link";
import { EMAIL, whatsappUrl } from "@/data/site";

const NAV_LINKS = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#proceso", label: "Cómo trabajo" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#preguntas", label: "Preguntas frecuentes" },
  { href: "/#contacto", label: "Contacto" },
];

const PAYMENTS = ["Webpay", "Transferencia", "Stripe"];

const ICON = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer-inner site-footer-grid">
        <div>
          <Image
            src="/logo-burdeo.png"
            alt="KimTech"
            width={728}
            height={151}
            className="site-footer-logo"
          />
          <p className="site-footer-about">
            Desarrollo de landing pages, sitios corporativos, tiendas online y
            software a medida para empresas.
          </p>
        </div>

        <nav aria-label="Links de footer">
          <h2 className="site-footer-title">Navegación</h2>
          <ul className="site-footer-list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="footer-link">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="site-footer-title">Contacto</h2>
          <ul className="site-footer-list site-footer-contact">
            <li>
              <svg {...ICON}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <a href={`mailto:${EMAIL}`} className="footer-link">{EMAIL}</a>
            </li>
            <li>
              <svg {...ICON}>
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="footer-link">
                +56 9 5440 2945
              </a>
            </li>
            <li>
              <svg {...ICON}>
                <path d="M12 21s-7-5.7-7-11a7 7 0 0 1 14 0c0 5.3-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>Concepción y Chillán, Chile</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer-bottom">
        <div className="site-footer-inner site-footer-bar">
          <span>© {year} KimTech. Todos los derechos reservados.</span>
          <ul className="site-footer-payments" aria-label="Medios de pago">
            {PAYMENTS.map((payment) => (
              <li key={payment}>{payment}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
