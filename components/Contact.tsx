"use client";

import { useState } from "react";

type FormStatus = "idle" | "success" | "error";

export default function Contact() {
  const [started, setStarted] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");

  function handleInput() {
    setStarted(true);
    setFormStatus("idle");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        company: formData.get("company"),
        message: formData.get("message"),
      }),
    });

    if (response.ok) {
      setFormStatus("success");
      setStarted(false);
      form.reset();
    } else {
      setFormStatus("error");
    }
  }

  return (
    <section id="contact" className="contact-section fade-in">
      <h2>Request a Consultation</h2>

      <p className="contact-intro">
        Have a cybersecurity question or need help with risk, compliance, or
        security assessments? Send a message and we will respond within 24 hours.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          minLength={3}
          maxLength={60}
          onChange={handleInput}
        />

        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          maxLength={100}
          onChange={handleInput}
        />

        <label htmlFor="company">Company (Optional)</label>
        <input
          type="text"
          id="company"
          name="company"
          maxLength={80}
          onChange={handleInput}
        />

        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={1000}
          onChange={handleInput}
        />

        <small className="field-hint">Maximum 1000 characters.</small>

        {formStatus === "success" && (
          <p className="success-message">✅ Message sent successfully!</p>
        )}

        {formStatus === "error" && (
          <p className="error-message">❌ Something went wrong. Try again.</p>
        )}

        <button type="submit" disabled={!started}>
          Submit Request
        </button>

        <p className="form-trust">
          Start filling the form to enable submission. Your information is kept
          confidential.
        </p>
      </form>

      <p className="privacy-notice">
        By submitting this form, you agree that SecureShield Consulting may use
        your information to respond to your inquiry. We do not sell or share your
        personal information.
      </p>
    </section>
  );
}