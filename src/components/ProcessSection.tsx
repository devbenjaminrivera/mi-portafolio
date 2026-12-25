const STEPS = [
  {
    title: "Acordamos alcance y precio",
    desc: "Definimos qué incluye tu sitio y cuánto cuesta, por escrito. Si después quieres agregar algo, te informamos el costo antes de hacerlo.",
  },
  {
    title: "Partimos con el 40%",
    desc: "Con el primer pago comienza el desarrollo. Hablas siempre con quien diseña y programa tu sitio.",
  },
  {
    title: "Revisas una versión funcionando",
    desc: "Pruebas el sitio en tu teléfono y computador, y ajustamos lo que haga falta. Aquí se paga otro 40%.",
  },
  {
    title: "Publicamos y te acompañamos",
    desc: "Con el 20% final, tu sitio queda en línea. Incluye 30 días de soporte desde la entrega.",
  },
];

export default function ProcessSection() {
  return (
    <section id="proceso" className="why-split-section">
      <div className="why-split-grid">
        <div className="why-split-left">
          <div className="why-split-left-sticky">
            <h2>Sabes qué recibes, cuánto cuesta y cuándo se paga.</h2>
            <p>
              Trabajamos con precio fijo y pagos por etapa. Puedes pagar con
              transferencia, Webpay o Stripe.
            </p>
          </div>
        </div>

        <ol className="why-split-right">
          {STEPS.map((step, i) => (
            <li key={step.title} className="why-pillar-item">
              <span className="pillar-num" aria-hidden="true">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
