const roadmapItems = [
  {
    year: "2024",
    title: "Foundation",
    text: "Defined cybersecurity services, expertise, and consulting direction.",
  },
  {
    year: "2025",
    title: "Website Build",
    text: "Developed SecureShield website, portfolio, and deployment pipeline.",
  },
  {
    year: "2026",
    title: "Public Launch",
    text: "Live website, service positioning, and client engagement flow.",
  },
  {
    year: "Next",
    title: "Events & Insights",
    text: "Cybersecurity posts, awareness events, and educational content.",
  },
  {
    year: "Future",
    title: "GRC Portal",
    text: "Risk management platform, compliance mapping, and dashboards.",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="roadmap-section fade-in">
      <h2>Roadmap</h2>

      <p className="roadmap-intro">
        Our journey and future direction in delivering cybersecurity excellence.
      </p>

      <div className="roadmap">
        {roadmapItems.map((item) => (
          <div className="roadmap-item" key={item.title}>
            <span className="roadmap-year">{item.year}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}