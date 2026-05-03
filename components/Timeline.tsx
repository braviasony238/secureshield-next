const steps = [
  {
    number: "01",
    title: "Discovery",
    text: "Understand your business, systems, risks, and security goals.",
  },
  {
    number: "02",
    title: "Assessment",
    text: "Review vulnerabilities, controls, compliance gaps, and security weaknesses.",
  },
  {
    number: "03",
    title: "Recommendations",
    text: "Provide clear, practical, and prioritized remediation guidance.",
  },
  {
    number: "04",
    title: "Improvement",
    text: "Support ongoing security maturity, awareness, and compliance readiness.",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="timeline-section fade-in">
      <h2>Our Security Process</h2>

      <p className="timeline-intro">
        A structured approach to identify risks, prioritize actions, and improve your cybersecurity posture.
      </p>

      <div className="timeline">
        {steps.map((step) => (
          <div className="timeline-item" key={step.number}>
            <span className="timeline-number">{step.number}</span>

            <div className="timeline-content">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}