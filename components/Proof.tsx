const proofItems = [
  {
    title: "Certifications",
    text: "CISSP, Security+, and advanced cybersecurity training.",
  },
  {
    title: "Hands-On Experience",
    text: "Practical experience in risk assessment, security architecture, and compliance.",
  },
  {
    title: "Business-Focused Approach",
    text: "Aligning cybersecurity strategies with real business needs and operations.",
  },
];

export default function Proof() {
  return (
    <section id="proof" className="proof-section fade-in">
      <h2>Experience & Expertise</h2>

      <div className="proof-grid">
        {proofItems.map((item) => (
          <div className="proof-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}