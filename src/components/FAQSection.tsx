import { FAQ } from "@/data/faq";

export default function FAQSection() {
  return (
    <section id="preguntas" className="home-section rule-x">
      <div className="container">
        <h2 className="headline-1 mb-6">Preguntas frecuentes</h2>
        <div className="grid gap-3 md:grid-cols-2 items-start">
          {FAQ.map(({ q, a }, i) => (
            <details
              key={i}
              className="transition-fast"
              style={{
                background: "var(--color-bg-elevated)",
                border: "var(--rule)",
                borderRadius: "0.75rem",
                padding: "var(--space-4) var(--space-5)",
              }}
            >
              <summary
                className="flex items-center justify-between cursor-pointer"
                style={{
                  fontSize: "var(--step-0)",
                  fontWeight: "var(--weight-semibold)",
                  color: "var(--color-fg)",
                  listStyle: "none",
                }}
              >
                {q}
                <span className="text-accent" style={{ fontSize: "var(--step-1)", lineHeight: 1, flexShrink: 0, marginLeft: "var(--space-4)" }}>
                  +
                </span>
              </summary>
              <p className="body text-muted mt-3" style={{ lineHeight: "1.7" }}>
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}