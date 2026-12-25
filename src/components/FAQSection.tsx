import { FAQ } from "@/data/faq";

export default function FAQSection() {
  return (
    <section id="preguntas" className="home-section">
      <div className="container">
        <h2 className="headline-1 mb-6 text-center" data-reveal>Preguntas frecuentes</h2>
        <div className="faq-list" data-reveal-list>
          {FAQ.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p className="body text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
