const services = [
  {
    image: "/images/risk.jpg",
    title: "Cybersecurity Risk Assessment",
    text: "Identify risks and weaknesses in your organization.",
    alt: "Cybersecurity risk assessment analysis",
  },
  {
    image: "/images/vulnerability.jpg",
    title: "Vulnerability Assessment",
    text: "Find and fix security vulnerabilities before attackers do.",
    alt: "Vulnerability scanning and analysis",
  },
  {
    image: "/images/training.jpg",
    title: "Security Awareness Training",
    text: "Train your employees to recognize and prevent cyber threats.",
    alt: "Employee cybersecurity awareness training",
  },
  {
    image: "/images/compliance.jpg",
    title: "Compliance Consulting",
    text: "Ensuring your organization's adherence to laws and standards.",
    alt: "Cybersecurity compliance and regulations",
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section fade-in">
      <h2>Our Services</h2>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.title}>
            <img src={service.image} alt={service.alt} />
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}