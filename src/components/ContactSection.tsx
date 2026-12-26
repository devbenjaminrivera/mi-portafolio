import ContactForm from "@/components/ContactForm";
import { EMAIL, whatsappUrl } from "@/data/site";

const STEPS = [
  "Llenas el formulario o me escribes por WhatsApp.",
  "En 24 a 48 horas te contacto para conocer tu proyecto y prepararte una propuesta.",
  "Si te acomoda, dejamos el alcance y el precio por escrito.",
];

export default function ContactSection() {
  return (
    <section id="contacto" className="home-section contact-section">
      <div className="container contact-grid" data-reveal-list>
        <div className="contact-intro">
          <h2 className="headline-1">Tu proyecto empieza con un mensaje</h2>
          <ol className="contact-steps">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <ul className="contact-list">
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.6zM9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-2-2.3-1-1 1a5 5 0 0 1-2.2-2.2l1-1-1-2.3z" />
                </svg>
                <span><small>WhatsApp</small>+56 9 5440 2945</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3.5 7 8.5 6 8.5-6" />
                </svg>
                <span><small>Correo</small>{EMAIL}</span>
              </a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
