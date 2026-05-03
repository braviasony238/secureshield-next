const testimonials = [
  {
    text: "SecureShield helped us identify critical risks and implement practical solutions. Their approach is clear, professional, and business-focused.",
    author: "— IT Manager, Financial Company",
  },
  {
    text: "The security awareness training significantly improved our team’s ability to detect phishing and threats. Highly recommended.",
    author: "— Operations Director",
  },
  {
    text: "Their compliance guidance helped us prepare for audits with confidence. Excellent support and clear communication.",
    author: "— Compliance Officer",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section fade-in">
      <h2>What Clients Say</h2>

      <p className="testimonials-intro">
        Feedback from organizations we helped improve their cybersecurity posture.
      </p>

      <div className="testimonials">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="testimonial-text">"{item.text}"</p>
            <h4>{item.author}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}