const STEPS = [
  {
    label: "Por escrito",
    title: "Acordamos alcance y precio",
    desc: "Defino contigo qué incluye tu sitio y cuánto cuesta. Si después quieres agregar algo, te informo el costo antes de hacerlo.",
  },
  {
    label: "40%",
    title: "Comienzo tu proyecto",
    desc: "Con el primer pago parte el desarrollo. Hablas siempre conmigo, que diseño y programo tu sitio.",
  },
  {
    label: "40%",
    title: "Revisas una versión funcionando",
    desc: "Pruebas el sitio en tu teléfono y computador, y ajusto lo que haga falta.",
  },
  {
    label: "20%",
    title: "Publico y te acompaño",
    desc: "Tu sitio queda en línea. Incluye 30 días de soporte desde la entrega.",
  },
];

export default function ProcessSection() {
  return (
    <section id="proceso" className="home-section process">
      <div className="container">
        <div className="process-head" data-reveal-list>
          <h2 className="headline-1">Sabes qué recibes, cuánto cuesta y cuándo se paga</h2>
          <p className="body">
            Trabajo con precio fijo y pagos por etapa. Puedes pagar con
            transferencia, Webpay o Stripe.
          </p>
        </div>

        <ol className="process-steps" data-reveal-list data-reveal-line>
          {STEPS.map((step) => (
            <li key={step.title}>
              <strong>{step.label}</strong>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
