import ContactForm from "@/components/ContactForm";
import { EMAIL, whatsappUrl } from "@/data/site";

export default function ContactSection() {
  return (
    <section id="contacto" className="home-section contact-section">
      <div className="container contact-grid" data-reveal-list>
        <div className="contact-intro">
          <h2 className="headline-1">Cuéntame qué necesitas</h2>
          <p className="body text-muted mt-3" style={{ maxWidth: "42ch" }}>
            Te respondo en 24 a 48 horas con las dudas que tenga o con una propuesta.
          </p>
          <ul className="contact-list">
            <li>
              <span className="body-sm text-muted">WhatsApp</span>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">+56 9 5440 2945</a>
            </li>
            <li>
              <span className="body-sm text-muted">Correo</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
