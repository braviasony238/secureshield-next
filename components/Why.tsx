const reasons = [
  "Experienced cybersecurity professionals",
  "Practical, business-focused solutions",
  "Clear and actionable recommendations",
  "Support for compliance and risk management",
];

export default function Why() {
  return (
    <section id="why" className="why-section fade-in">
      <h2>Why Choose Us</h2>

      <ul className="why-list">
        {reasons.map((reason, index) => (
          <li key={index}>{reason}</li>
        ))}
      </ul>
    </section>
  );
}